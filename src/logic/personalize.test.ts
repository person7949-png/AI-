import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadProgress,
  countSurveyAnswered,
  filterAndSortTools,
  formatProfileSummary,
  getConcernAdvice,
  getDeviceGuidanceMode,
  getFirstUnansweredQuestion,
  isSurveyComplete,
  parseSurveyJson,
} from './personalize';
import type {PartialSurveyAnswer, SurveyAnswer, ToolItem} from './types';

test('countSurveyAnswered and getFirstUnansweredQuestion detect incomplete surveys', () => {
  const empty: PartialSurveyAnswer = {interests: []};
  assert.equal(countSurveyAnswered(empty), 0);
  assert.equal(getFirstUnansweredQuestion(empty), 1);
  assert.equal(isSurveyComplete(empty), false);

  const partial: PartialSurveyAnswer = {
    interests: ['chat'],
    device: 'mobile',
    experience: 'none',
    purpose: 'study',
    style: 'step',
    concern: 'privacy',
  };
  assert.equal(countSurveyAnswered(partial), 6);
  assert.equal(getFirstUnansweredQuestion(partial), 6);
  assert.equal(isSurveyComplete(partial), false);
});

test('parseSurveyJson validates valid and invalid JSON payloads', () => {
  const validRaw = JSON.stringify({
    interests: ['chat', 'image'],
    device: 'mobile',
    experience: 'none',
    purpose: 'study',
    style: 'step',
    paid: 'free',
    concern: 'privacy',
  });
  const parsed = parseSurveyJson(validRaw);
  assert.ok(parsed);
  assert.deepEqual(parsed.interests, ['chat', 'image']);
  assert.equal(parsed.device, 'mobile');

  assert.equal(parseSurveyJson(null), null);
  assert.equal(parseSurveyJson('{bad json'), null);
  assert.equal(parseSurveyJson(JSON.stringify({interests: [], device: 'mobile'})), null);
});

test('filterAndSortTools hides paid tools when paid is free and prioritizes selected interests', () => {
  const mockTools: ToolItem[] = [
    {
      id: 'chatgpt',
      name: 'ChatGPT',
      iconText: 'Chat',
      categories: ['chat', 'code'],
      isFree: true,
      priceLabel: 'ฟรี / มีแพ็กเกจเสริม',
      summary: 's',
      canDo: 'c',
      platforms: 'Web / App',
      mobileSteps: ['1'],
      pcSteps: ['1'],
      promptExample: 'p',
      pros: 'p',
      caution: 'c',
      url: 'https://example.com',
    },
    {
      id: 'midjourney',
      name: 'Midjourney',
      iconText: 'MJ',
      categories: ['image'],
      isFree: false,
      priceLabel: 'เสียเงินเท่านั้น',
      summary: 's',
      canDo: 'c',
      platforms: 'Web',
      mobileSteps: ['1'],
      pcSteps: ['1'],
      promptExample: 'p',
      pros: 'p',
      caution: 'c',
      url: 'https://example.com',
    },
    {
      id: 'suno',
      name: 'Suno',
      iconText: 'Suno',
      categories: ['video'],
      isFree: true,
      priceLabel: 'ฟรีจำกัดสิทธิ์ต่อวัน',
      summary: 's',
      canDo: 'c',
      platforms: 'Web',
      mobileSteps: ['1'],
      pcSteps: ['1'],
      promptExample: 'p',
      pros: 'p',
      caution: 'c',
      url: 'https://example.com',
    },
  ];

  const freeChatSurvey: SurveyAnswer = {
    interests: ['chat', 'image'],
    device: 'mobile',
    experience: 'none',
    purpose: 'study',
    style: 'step',
    paid: 'free',
    concern: 'privacy',
  };

  const freeResult = filterAndSortTools(mockTools, freeChatSurvey);
  assert.equal(freeResult.hiddenPaidCount, 1);
  assert.deepEqual(
    freeResult.recommended.map((t) => t.id),
    ['chatgpt']
  );
  assert.deepEqual(
    freeResult.others.map((t) => t.id),
    ['suno']
  );

  const paidImageSurvey: SurveyAnswer = {
    ...freeChatSurvey,
    paid: 'paid',
  };
  const paidResult = filterAndSortTools(mockTools, paidImageSurvey);
  assert.equal(paidResult.hiddenPaidCount, 0);
  assert.deepEqual(
    paidResult.recommended.map((t) => t.id),
    ['chatgpt', 'midjourney']
  );
});

test('formatProfileSummary, device mode, concern advice, and read progress work accurately', () => {
  const survey: SurveyAnswer = {
    interests: ['chat', 'code'],
    device: 'pc',
    experience: 'regular',
    purpose: 'work',
    style: 'detail',
    paid: 'paid',
    concern: 'hallucination',
  };

  const summary = formatProfileSummary(survey);
  assert.match(summary.interestsText, /แชตบอท/);
  assert.match(summary.interestsText, /เขียนโปรแกรม/);
  assert.equal(getDeviceGuidanceMode(survey.device), 'pc');

  const advice = getConcernAdvice(survey.concern);
  assert.match(advice.title, /ข้อมูลผิดพลาด/);
  assert.ok(advice.tips.length >= 3);

  const progress = calculateReadProgress([1, 2, 2, 14, 99], 14);
  assert.equal(progress.count, 3);
  assert.equal(progress.total, 14);
  assert.equal(progress.percent, 21);
});
