import '../styles/main.css';
import {
  mountFloatingBear,
  renderBearSvg,
  renderSiteFooter,
  renderSiteHeader,
} from '../components/bearMascot';
import {SURVEY_QUESTIONS} from '../data/surveyData';
import {
  SURVEY_STORAGE_KEY,
  countSurveyAnswered,
  getFirstUnansweredQuestion,
  isSurveyComplete,
  parseSurveyJson,
} from '../logic/personalize';
import type {
  ConcernKey,
  DeviceKey,
  ExperienceKey,
  InterestKey,
  PaidKey,
  PartialSurveyAnswer,
  PurposeKey,
  StyleKey,
} from '../logic/types';

const app = document.getElementById('app')!;

const existing = parseSurveyJson(localStorage.getItem(SURVEY_STORAGE_KEY));
const draft: PartialSurveyAnswer = existing
  ? {
      interests: [...existing.interests],
      device: existing.device,
      experience: existing.experience,
      purpose: existing.purpose,
      style: existing.style,
      paid: existing.paid,
      concern: existing.concern,
    }
  : {interests: []};

app.innerHTML = `
  ${renderSiteHeader(1)}

  <main class="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">
    <!-- Hero Intro Section -->
    <section class="bear-card p-6 sm:p-8 mb-8">
      <div class="flex flex-col md:flex-row items-center gap-6 md:gap-8">
        <div class="shrink-0 bg-[#FFF5E6] border border-[#E8D5C4] rounded-[20px] p-4 animate-bear-float">
          ${renderBearSvg('wave', 132, 'น้องหมีโกโก้โบกมือทักทาย')}
        </div>
        <div class="flex-1 text-center md:text-left">
          <p class="text-sm font-medium text-[#8B5E3C] mb-1">ขั้นที่ 1 จาก 3 · แบบสอบถามความสนใจ</p>
          <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#3E2723] leading-tight mb-3">
            น้องหมีชวนรู้จัก AI
          </h1>
          <p class="text-[#5A3A22] text-base sm:text-lg leading-relaxed mb-4">
            ตอบคำถามสั้นๆ 7 ข้อ (ไม่มีคำตอบถูกหรือผิด) แล้วน้องหมีโกโก้จะคัดเลือกเนื้อหาและเครื่องมือ AI ที่เหมาะกับความสนใจและอุปกรณ์ของคุณให้โดยเฉพาะ!
          </p>
          <div class="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-3 text-sm text-[#6D4C41]">
            <span>ใช้เวลาประมาณ 1 นาที</span>
            <span class="hidden sm:inline" aria-hidden="true">·</span>
            <span>เนื้อหาปรับตามอุปกรณ์ของคุณ</span>
            <span class="hidden sm:inline" aria-hidden="true">·</span>
            <span>ปิดท้ายด้วยแบบทดสอบ 15 ข้อ</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky Progress Bar -->
    <section aria-label="ความคืบหน้าแบบสอบถาม" class="bear-card p-4 sm:p-5 mb-6">
      <div class="flex items-center justify-between gap-4 mb-2">
        <span class="font-display font-bold text-[#3E2723] text-base sm:text-lg">
          ความคืบหน้าการตอบแบบสอบถาม
        </span>
        <span id="survey-progress-label" class="font-bold text-[#8B5E3C] tabular-nums text-base sm:text-lg">
          ตอบแล้ว 0/7 ข้อ
        </span>
      </div>
      <div class="w-full h-3.5 bg-[#FAF0E4] rounded-full overflow-hidden border border-[#E8D5C4]">
        <div
          id="survey-progress-bar"
          class="h-full bg-[#8B5E3C] rounded-full transition-all duration-300"
          style="width: 0%"
        ></div>
      </div>
    </section>

    <!-- Validation Alert -->
    <div
      id="survey-alert"
      role="alert"
      class="hidden mb-6 p-4 rounded-[20px] bg-[#FDECEC] border-2 border-[#D9534F] text-[#7A1E1B] font-medium"
    ></div>

    <!-- Survey Form -->
    <form id="survey-form" novalidate class="space-y-6">
      ${SURVEY_QUESTIONS.map((q) => {
        const inputType = q.type;
        const optionsHtml = q.options
          .map((opt) => {
            const isChecked =
              q.key === 'interests'
                ? draft.interests.includes(opt.value as InterestKey)
                : draft[q.key] === opt.value;

            return `
              <label class="option-card ${isChecked ? 'is-selected' : ''}">
                <input
                  type="${inputType}"
                  name="q-${q.key}"
                  value="${opt.value}"
                  ${isChecked ? 'checked' : ''}
                />
                <span class="text-[#3E2723] font-medium text-base sm:text-lg">${opt.label}</span>
              </label>
            `;
          })
          .join('');

        return `
          <fieldset id="question-${q.number}" class="bear-card p-5 sm:p-7 scroll-mt-24 transition-shadow">
            <legend class="sr-only">ข้อที่ ${q.number}: ${q.question}</legend>
            <div class="flex items-start gap-3 mb-2">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#8B5E3C] text-white font-display font-bold text-base shrink-0 tabular-nums">
                ${q.number}
              </span>
              <div>
                <h2 class="font-display text-xl sm:text-2xl font-bold text-[#3E2723] leading-snug">
                  ${q.question}
                </h2>
                <p class="text-sm text-[#6D4C41] mt-1">${q.helper}</p>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              ${optionsHtml}
            </div>
          </fieldset>
        `;
      }).join('')}

      <div class="bear-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p class="font-display font-bold text-lg text-[#3E2723]">ตอบครบทั้ง 7 ข้อแล้วใช่ไหม?</p>
          <p class="text-sm text-[#6D4C41]">กดปุ่มส่งคำตอบเพื่อเข้าสู่บทเรียนที่จัดเตรียมไว้เพื่อคุณโดยเฉพาะ</p>
        </div>
        <div class="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            id="survey-reset-btn"
            class="bear-btn bear-btn-secondary text-base"
          >
            ล้างคำตอบ
          </button>
          <button
            type="submit"
            id="survey-submit-btn"
            class="bear-btn bear-btn-primary text-lg px-7 py-3"
          >
            ส่งคำตอบและเริ่มเรียน →
          </button>
        </div>
      </div>
    </form>
  </main>

  ${renderSiteFooter()}
  <div id="floating-bear-root"></div>
`;

const bearRoot = document.getElementById('floating-bear-root')!;
const floatingBear = mountFloatingBear(
  bearRoot,
  'wave',
  'สวัสดี! มาเริ่มรู้จัก AI กับน้องหมีกันนะ ตอบ 7 ข้อข้างบนเลยจ้า'
);

const form = document.getElementById('survey-form') as HTMLFormElement;
const progressLabel = document.getElementById('survey-progress-label')!;
const progressBar = document.getElementById('survey-progress-bar')!;
const alertBox = document.getElementById('survey-alert')!;
const resetBtn = document.getElementById('survey-reset-btn') as HTMLButtonElement;

let celebratedHalfway = false;
let celebratedComplete = false;

function syncProgressUi(isInitial = false) {
  const answered = countSurveyAnswered(draft);
  const pct = Math.round((answered / 7) * 100);
  progressLabel.textContent = `ตอบแล้ว ${answered}/7 ข้อ`;
  progressBar.style.width = `${pct}%`;

  if (isInitial) return;

  if (answered >= 4 && answered < 7 && !celebratedHalfway) {
    celebratedHalfway = true;
    floatingBear.setMessage('อีกนิดเดียว สู้ๆ นะ! ตอบเกินครึ่งทางแล้ว', 'cheer', true);
  } else if (answered === 7 && !celebratedComplete) {
    celebratedComplete = true;
    floatingBear.setMessage('ครบ 7 ข้อแล้ว! กดปุ่ม "ส่งคำตอบและเริ่มเรียน" ได้เลย', 'thumb', true);
  }
}

syncProgressUi(true);

form.addEventListener('change', (e) => {
  const target = e.target as HTMLInputElement;
  if (!target || !target.name) return;

  alertBox.classList.add('hidden');
  const key = target.name.replace('q-', '');

  if (key === 'interests') {
    const checkedBoxes = Array.from(
      form.querySelectorAll<HTMLInputElement>('input[name="q-interests"]:checked')
    );
    draft.interests = checkedBoxes.map((cb) => cb.value as InterestKey);
  } else if (key === 'device') {
    draft.device = target.value as DeviceKey;
  } else if (key === 'experience') {
    draft.experience = target.value as ExperienceKey;
  } else if (key === 'purpose') {
    draft.purpose = target.value as PurposeKey;
  } else if (key === 'style') {
    draft.style = target.value as StyleKey;
  } else if (key === 'paid') {
    draft.paid = target.value as PaidKey;
  } else if (key === 'concern') {
    draft.concern = target.value as ConcernKey;
  }

  // Update visual selected class on option cards in that fieldset
  const fieldset = target.closest('fieldset');
  if (fieldset) {
    fieldset.classList.remove('ring-2', 'ring-[#D9534F]');
    const labels = fieldset.querySelectorAll<HTMLLabelElement>('label.option-card');
    labels.forEach((lbl) => {
      const inp = lbl.querySelector('input');
      lbl.classList.toggle('is-selected', Boolean(inp?.checked));
    });
  }

  syncProgressUi();
});

resetBtn.addEventListener('click', () => {
  draft.interests = [];
  draft.device = undefined;
  draft.experience = undefined;
  draft.purpose = undefined;
  draft.style = undefined;
  draft.paid = undefined;
  draft.concern = undefined;
  celebratedHalfway = false;
  celebratedComplete = false;
  localStorage.removeItem(SURVEY_STORAGE_KEY);

  form.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
    inp.checked = false;
  });
  form.querySelectorAll<HTMLLabelElement>('label.option-card').forEach((lbl) => {
    lbl.classList.remove('is-selected');
  });
  alertBox.classList.add('hidden');
  syncProgressUi();
  floatingBear.setMessage('ล้างคำตอบให้แล้ว เริ่มเลือกใหม่ตามใจชอบได้เลยนะ!', 'wave', false);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const missingNum = getFirstUnansweredQuestion(draft);

  if (missingNum !== null || !isSurveyComplete(draft)) {
    const qNum = missingNum ?? 1;
    alertBox.textContent = `กรุณาตอบคำถามให้ครบทั้ง 7 ข้อก่อนส่ง (ยังไม่ได้ตอบข้อที่ ${qNum})`;
    alertBox.classList.remove('hidden');

    const targetFieldset = document.getElementById(`question-${qNum}`);
    if (targetFieldset) {
      targetFieldset.classList.add('ring-2', 'ring-[#D9534F]');
      targetFieldset.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
    floatingBear.setMessage(`เอ๊ะ! ยังไม่ได้ตอบข้อที่ ${qNum} น้า เลือกให้ครบก่อนนะ`, 'think', true);
    return;
  }

  localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(draft));
  floatingBear.setMessage('เยี่ยมมาก! น้องหมีเตรียมเนื้อหาให้แล้ว กำลังพาไปหน้าบทเรียน...', 'thumb', true);

  setTimeout(() => {
    window.location.href = 'content.html';
  }, 350);
});
