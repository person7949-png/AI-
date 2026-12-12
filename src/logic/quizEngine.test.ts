import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findFirstUnansweredQuizIndex,
  getQuizTier,
  gradeQuiz,
  shuffleQuestions,
} from './quizEngine';
import type {QuizQuestion} from './types';

const sampleQuestions: QuizQuestion[] = Array.from({length: 15}, (_, idx) => ({
  id: idx + 1,
  q: `Question ${idx + 1}`,
  choices: ['A', 'B', 'C', 'D'],
  answer: 1,
  explain: `Explanation ${idx + 1}`,
}));

test('getQuizTier returns the exact three bear tiers for 13-15, 9-12, and 0-8', () => {
  assert.equal(getQuizTier(15).title, 'หมีอัจฉริยะ 🏆');
  assert.equal(getQuizTier(13).title, 'หมีอัจฉริยะ 🏆');
  assert.equal(getQuizTier(12).title, 'หมีขยัน ⭐');
  assert.equal(getQuizTier(9).title, 'หมีขยัน ⭐');
  assert.equal(getQuizTier(8).title, 'ลองอ่านอีกนิดนะ 🐻');
  assert.equal(getQuizTier(0).title, 'ลองอ่านอีกนิดนะ 🐻');
});

test('findFirstUnansweredQuizIndex blocks incomplete submission and finds missing item', () => {
  const answers: Record<number, number> = {};
  for (let i = 1; i <= 15; i++) {
    if (i !== 7) answers[i] = 1;
  }
  assert.equal(findFirstUnansweredQuizIndex(sampleQuestions, answers), 6);

  answers[7] = 0;
  assert.equal(findFirstUnansweredQuizIndex(sampleQuestions, answers), null);
});

test('gradeQuiz computes score and marks each question correct or wrong', () => {
  const answers: Record<number, number> = {};
  for (let i = 1; i <= 15; i++) {
    answers[i] = i <= 13 ? 1 : 0;
  }
  const result = gradeQuiz(sampleQuestions, answers);
  assert.equal(result.score, 13);
  assert.equal(result.total, 15);
  assert.equal(result.tier.title, 'หมีอัจฉริยะ 🏆');
  assert.equal(result.details[0].isCorrect, true);
  assert.equal(result.details[14].isCorrect, false);
});

test('shuffleQuestions preserves all 15 questions without losing items', () => {
  let seed = 0.7;
  const deterministicRng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const shuffled = shuffleQuestions(sampleQuestions, deterministicRng);
  assert.equal(shuffled.length, 15);
  const originalIds = sampleQuestions.map((q) => q.id).sort((a, b) => a - b);
  const shuffledIds = shuffled.map((q) => q.id).sort((a, b) => a - b);
  assert.deepEqual(shuffledIds, originalIds);
});
