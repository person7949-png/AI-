import '../styles/main.css';
import {
  mountFloatingBear,
  renderBearSvg,
  renderSiteFooter,
  renderSiteHeader,
} from '../components/bearMascot';
import {QUIZ_QUESTIONS} from '../data/quizData';
import {QUIZ_SCORE_STORAGE_KEY} from '../logic/personalize';
import {
  buildScoreRecord,
  findFirstUnansweredQuizIndex,
  gradeQuiz,
  shuffleQuestions,
} from '../logic/quizEngine';
import type {QuizQuestion, QuizScoreRecord} from '../logic/types';

const app = document.getElementById('app')!;

let currentQuestions: QuizQuestion[] = [...QUIZ_QUESTIONS];
let selectedAnswers: Record<number, number> = {};
let isSubmitted = false;

function readPreviousScore(): QuizScoreRecord | null {
  try {
    const raw = localStorage.getItem(QUIZ_SCORE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuizScoreRecord;
  } catch {
    return null;
  }
}

app.innerHTML = `
  ${renderSiteHeader(3)}

  <main class="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">
    <!-- Quiz Intro -->
    <section class="bear-card p-6 sm:p-8 mb-6">
      <div class="flex flex-col md:flex-row items-center gap-6">
        <div class="shrink-0 bg-[#FFF5E6] border border-[#E8D5C4] rounded-[20px] p-3">
          ${renderBearSvg('think', 112, 'น้องหมีโกโก้ชวนทำแบบทดสอบ')}
        </div>
        <div class="flex-1 text-center md:text-left">
          <p class="text-sm font-medium text-[#8B5E3C] mb-1">ขั้นที่ 3 จาก 3 · แบบทดสอบวัดความรู้</p>
          <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#3E2723] mb-2">
            แบบทดสอบความรู้พื้นฐาน AI (15 ข้อ)
          </h1>
          <p class="text-[#5A3A22] text-base sm:text-lg mb-3">
            เลือกคำตอบที่ถูกต้องที่สุดเพียงข้อเดียว อ้างอิงจากบทเรียนทั้ง 14 บท เมื่อตอบครบ 15 ข้อแล้วกดส่งเพื่อดูคะแนนและเฉลยละเอียดได้เลย!
          </p>
          <div id="previous-score-banner" class="text-sm text-[#6D4C41]"></div>
        </div>
      </div>
    </section>

    <!-- Quiz Progress Bar -->
    <section aria-label="ความคืบหน้าแบบทดสอบ" class="bear-card p-4 sm:p-5 mb-6">
      <div class="flex items-center justify-between gap-4 mb-2">
        <span class="font-display font-bold text-[#3E2723] text-base sm:text-lg">ความคืบหน้าการทำข้อสอบ</span>
        <span id="quiz-progress-label" class="font-bold text-[#8B5E3C] tabular-nums text-base sm:text-lg">
          ตอบแล้ว 0/15 ข้อ
        </span>
      </div>
      <div class="w-full h-3.5 bg-[#FAF0E4] rounded-full overflow-hidden border border-[#E8D5C4]">
        <div id="quiz-progress-bar" class="h-full bg-[#8B5E3C] rounded-full transition-all duration-300" style="width: 0%"></div>
      </div>
    </section>

    <!-- Result Summary Panel (Hidden until submitted) -->
    <section id="quiz-result-panel" class="hidden bear-card p-6 sm:p-8 mb-8 bg-[#FDF8F2]"></section>

    <!-- Alert -->
    <div
      id="quiz-alert"
      role="alert"
      class="hidden mb-6 p-4 rounded-[20px] bg-[#FDECEC] border-2 border-[#D9534F] text-[#7A1E1B] font-medium"
    ></div>

    <!-- Quiz Form -->
    <form id="quiz-form" novalidate class="space-y-6">
      <div id="quiz-questions-container" class="space-y-6"></div>

      <div id="quiz-submit-bar" class="bear-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p class="font-display font-bold text-lg text-[#3E2723]">ตรวจทานคำตอบเรียบร้อยแล้วใช่ไหม?</p>
          <p class="text-sm text-[#6D4C41]">กดส่งคำตอบเพื่อดูคะแนน เฉลยละเอียด และระดับหมีของคุณ</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <a href="content.html" class="bear-btn bear-btn-secondary text-base">
            ← กลับไปอ่านเนื้อหา
          </a>
          <button type="submit" id="quiz-submit-btn" class="bear-btn bear-btn-primary text-lg px-7 py-3">
            ส่งคำตอบและตรวจคะแนน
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
  'think',
  'ใจเย็นๆ อ่านคำถามและตัวเลือกให้ครบทั้ง 4 ข้อนะ น้องหมีเอาใจช่วย!'
);

const prevBanner = document.getElementById('previous-score-banner')!;
const progressLabel = document.getElementById('quiz-progress-label')!;
const progressBar = document.getElementById('quiz-progress-bar')!;
const resultPanel = document.getElementById('quiz-result-panel')!;
const alertBox = document.getElementById('quiz-alert')!;
const questionsContainer = document.getElementById('quiz-questions-container')!;
const quizForm = document.getElementById('quiz-form') as HTMLFormElement;
const submitBar = document.getElementById('quiz-submit-bar')!;

function renderPreviousScore() {
  const prev = readPreviousScore();
  if (prev) {
    prevBanner.innerHTML = `คะแนนครั้งล่าสุดของคุณ: <strong class="text-[#8B5E3C] tabular-nums">${prev.score}/${prev.total}</strong> (${prev.tierTitle})`;
  } else {
    prevBanner.textContent = 'เกณฑ์ระดับคะแนน: 13–15 หมีอัจฉริยะ · 9–12 หมีขยัน · 0–8 ลองอ่านอีกนิดนะ';
  }
}

function updateQuizProgress() {
  const answeredCount = currentQuestions.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const pct = Math.round((answeredCount / currentQuestions.length) * 100);
  progressLabel.textContent = `ตอบแล้ว ${answeredCount}/${currentQuestions.length} ข้อ`;
  progressBar.style.width = `${pct}%`;
}

function renderQuestions() {
  questionsContainer.innerHTML = currentQuestions
    .map((q, index) => {
      const displayNo = index + 1;
      const chosen = selectedAnswers[q.id];

      const choicesHtml = q.choices
        .map((choiceText, choiceIdx) => {
          const isChecked = chosen === choiceIdx;
          return `
            <label class="option-card ${isChecked ? 'is-selected' : ''}">
              <input
                type="radio"
                name="quiz-q-${q.id}"
                value="${choiceIdx}"
                ${isChecked ? 'checked' : ''}
              />
              <span class="text-[#3E2723] text-base sm:text-lg">${choiceText}</span>
            </label>
          `;
        })
        .join('');

      return `
        <fieldset id="quiz-card-${displayNo}" data-question-id="${q.id}" class="bear-card p-5 sm:p-7 scroll-mt-24">
          <legend class="sr-only">ข้อที่ ${displayNo}: ${q.q}</legend>
          <div class="flex items-start gap-3 mb-4">
            <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#8B5E3C] text-white font-display font-bold text-base shrink-0 tabular-nums">
              ${displayNo}
            </span>
            <h2 class="font-display text-lg sm:text-xl font-bold text-[#3E2723] leading-snug pt-0.5">
              ${q.q}
            </h2>
          </div>
          <div class="grid grid-cols-1 gap-2.5">
            ${choicesHtml}
          </div>
          <div id="quiz-explain-${q.id}" class="hidden mt-4 p-4 rounded-[16px] text-base"></div>
        </fieldset>
      `;
    })
    .join('');

  updateQuizProgress();
}

renderPreviousScore();
renderQuestions();

questionsContainer.addEventListener('change', (e) => {
  if (isSubmitted) return;
  const target = e.target as HTMLInputElement;
  if (!target || !target.name.startsWith('quiz-q-')) return;

  const qId = Number(target.name.replace('quiz-q-', ''));
  selectedAnswers[qId] = Number(target.value);

  const fieldset = target.closest('fieldset');
  if (fieldset) {
    fieldset.classList.remove('ring-2', 'ring-[#D9534F]');
    fieldset.querySelectorAll('label.option-card').forEach((lbl) => {
      const inp = lbl.querySelector('input');
      lbl.classList.toggle('is-selected', Boolean(inp?.checked));
    });
  }

  alertBox.classList.add('hidden');
  updateQuizProgress();
});

function restartQuiz(shuffle: boolean) {
  selectedAnswers = {};
  isSubmitted = false;
  if (shuffle) {
    currentQuestions = shuffleQuestions(QUIZ_QUESTIONS);
  }
  resultPanel.classList.add('hidden');
  resultPanel.innerHTML = '';
  submitBar.classList.remove('hidden');
  alertBox.classList.add('hidden');
  renderPreviousScore();
  renderQuestions();
  window.scrollTo({top: 0, behavior: 'smooth'});
  floatingBear.setMessage('เริ่มรอบใหม่แล้ว! รอบนี้สลับข้อให้ด้วยนะ สู้ๆ จ้า', 'cheer', true);
}

quizForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (isSubmitted) return;

  const missingIndex = findFirstUnansweredQuizIndex(currentQuestions, selectedAnswers);
  if (missingIndex !== null) {
    const missingNo = missingIndex + 1;
    alertBox.textContent = `กรุณาตอบแบบทดสอบให้ครบทั้ง ${currentQuestions.length} ข้อก่อนส่ง (ยังไม่ได้ตอบข้อที่ ${missingNo})`;
    alertBox.classList.remove('hidden');

    const card = document.getElementById(`quiz-card-${missingNo}`);
    if (card) {
      card.classList.add('ring-2', 'ring-[#D9534F]');
      card.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
    floatingBear.setMessage(`ยังไม่ได้ตอบข้อที่ ${missingNo} นะจ๊ะ เลือกคำตอบให้ครบก่อนส่งนะ`, 'think', true);
    return;
  }

  isSubmitted = true;
  const result = gradeQuiz(currentQuestions, selectedAnswers);
  const record = buildScoreRecord(result);
  localStorage.setItem(QUIZ_SCORE_STORAGE_KEY, JSON.stringify(record));

  // Highlight each question card & reveal explanation
  result.details.forEach((detail, idx) => {
    const card = document.getElementById(`quiz-card-${idx + 1}`);
    const explainEl = document.getElementById(`quiz-explain-${detail.question.id}`);
    if (!card || !explainEl) return;

    // Disable inputs after submission
    card.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
      inp.disabled = true;
    });

    // Style options
    const labels = card.querySelectorAll<HTMLLabelElement>('label.option-card');
    labels.forEach((lbl, choiceIdx) => {
      lbl.classList.remove('is-selected');
      if (choiceIdx === detail.question.answer) {
        lbl.classList.add('!border-[#4C8C4C]', '!bg-[#EDF7ED]');
      } else if (choiceIdx === detail.selectedIndex && !detail.isCorrect) {
        lbl.classList.add('!border-[#C9403C]', '!bg-[#FDECEC]');
      }
    });

    explainEl.classList.remove('hidden');
    if (detail.isCorrect) {
      card.classList.add('ring-2', 'ring-[#6BAF6B]');
      explainEl.className =
        'mt-4 p-4 rounded-[16px] text-base bg-[#EDF7ED] border border-[#6BAF6B] text-[#225422]';
      explainEl.innerHTML = `
        <p class="font-bold mb-1">✓ ตอบถูกต้อง!</p>
        <p class="m-0">${detail.question.explain}</p>
      `;
    } else {
      card.classList.add('ring-2', 'ring-[#D9534F]');
      explainEl.className =
        'mt-4 p-4 rounded-[16px] text-base bg-[#FDECEC] border border-[#D9534F] text-[#7A1E1B]';
      explainEl.innerHTML = `
        <p class="font-bold mb-1">✕ ตอบผิด — คำตอบที่ถูกคือ: ${detail.question.choices[detail.question.answer]}</p>
        <p class="m-0">${detail.question.explain}</p>
      `;
    }
  });

  // Render Scoreboard
  resultPanel.innerHTML = `
    <div class="flex flex-col md:flex-row items-center gap-6">
      <div class="shrink-0 bg-white border border-[#E8D5C4] rounded-[20px] p-4 animate-bear-jump">
        ${renderBearSvg(result.tier.pose, 132, result.tier.title)}
      </div>
      <div class="flex-1 text-center md:text-left">
        <p class="text-sm font-medium text-[#8B5E3C] mb-1">${result.tier.badge}</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#3E2723] mb-2">
          ${result.tier.title}
        </h2>
        <p class="text-2xl font-bold text-[#8B5E3C] tabular-nums mb-3">
          คะแนนของคุณ: ${result.score} / ${result.total} คะแนน
        </p>
        <p class="text-[#5A3A22] text-base sm:text-lg mb-5">${result.tier.message}</p>
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <button type="button" id="quiz-retry-btn" class="bear-btn bear-btn-primary text-base">
            ทำใหม่ (สลับลำดับข้อ)
          </button>
          <a href="content.html" class="bear-btn bear-btn-secondary text-base">
            กลับไปอ่านเนื้อหา
          </a>
        </div>
      </div>
    </div>
  `;
  resultPanel.classList.remove('hidden');
  submitBar.classList.add('hidden');
  renderPreviousScore();

  document.getElementById('quiz-retry-btn')?.addEventListener('click', () => {
    restartQuiz(true);
  });

  resultPanel.scrollIntoView({behavior: 'smooth', block: 'center'});
  floatingBear.setMessage(
    result.score >= 13
      ? `สุดยอด! ได้ตั้ง ${result.score}/15 คะแนน คว้าตำแหน่งหมีอัจฉริยะไปเลย!`
      : result.score >= 9
      ? `เก่งมาก! ได้ ${result.score}/15 คะแนน ดูเฉลยด้านล่างเพื่อเก็บเพิ่มให้เต็มเลยนะ`
      : `ได้ ${result.score}/15 คะแนน ไม่เป็นไรนะ ลองอ่านเฉลยแล้วกลับไปทบทวนอีกนิด น้องหมีเป็นกำลังใจให้!`,
    result.tier.pose,
    true
  );
});
