import '../styles/main.css';
import {
  mountFloatingBear,
  renderBearSvg,
  renderSiteFooter,
  renderSiteHeader,
} from '../components/bearMascot';
import {
  CHAPTERS_META,
  CHAPTER_10_ETHICS,
  CHAPTER_11_FUTURE,
  CHAPTER_12_GLOSSARY,
  CHAPTER_13_FAQ,
  CHAPTER_1_DATA,
  CHAPTER_2_TIMELINE,
  CHAPTER_3_DATA,
  CHAPTER_4_DATA,
  CHAPTER_5_STEPS,
  CHAPTER_6_DOMAINS,
  CHAPTER_7_PROS,
  CHAPTER_8_CONS,
  CHAPTER_9_COMPARISON,
  pickTextByStyle,
} from '../data/chaptersData';
import {AI_TOOLS} from '../data/toolsData';
import {
  READ_CHAPTERS_STORAGE_KEY,
  SURVEY_STORAGE_KEY,
  calculateReadProgress,
  filterAndSortTools,
  formatProfileSummary,
  getConcernAdvice,
  getDeviceGuidanceMode,
  getStyleIntroNote,
  parseSurveyJson,
} from '../logic/personalize';
import type {SurveyAnswer, ToolItem} from '../logic/types';

const parsedSurvey = parseSurveyJson(localStorage.getItem(SURVEY_STORAGE_KEY));

if (!parsedSurvey) {
  window.location.replace('index.html');
} else {
  initContentPage(parsedSurvey);
}

function initContentPage(survey: SurveyAnswer) {
const profile = formatProfileSummary(survey);
const deviceMode = getDeviceGuidanceMode(survey.device);
const concernAdvice = getConcernAdvice(survey.concern);
const styleNote = getStyleIntroNote(survey.style);
const {recommended: recommendedTools, others: otherTools, hiddenPaidCount} = filterAndSortTools(
  AI_TOOLS,
  survey
);

function loadReadChapters(): number[] {
  try {
    const raw = localStorage.getItem(READ_CHAPTERS_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

let readChapterIds: number[] = loadReadChapters();

function renderStyledLines(lines: string[], style: SurveyAnswer['style']): string {
  if (style === 'short') {
    return `<ul class="paw-list text-[#3E2723]">${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`;
  }
  if (style === 'step') {
    return `<div class="space-y-2.5">${lines
      .map(
        (l, idx) =>
          `<div class="p-3.5 rounded-[14px] bg-[#FDF8F2] border border-[#E8D5C4] text-[#3E2723]"><span class="font-bold text-[#8B5E3C] mr-1.5">สเต็ป ${idx + 1}:</span>${l.replace(/^\d+\.\s*/, '')}</div>`
      )
      .join('')}</div>`;
  }
  return `<div class="space-y-3 text-[#3E2723]">${lines.map((l) => `<p class="m-0">${l}</p>`).join('')}</div>`;
}

function renderListByStyle(items: {title: string; desc: string}[]): string {
  if (survey.style === 'short') {
    return `
      <ul class="paw-list">
        ${items.map((it) => `<li><strong>${it.title}</strong> — ${it.desc}</li>`).join('')}
      </ul>
    `;
  }
  if (survey.style === 'step') {
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        ${items
          .map(
            (it) => `
          <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
            <p class="font-display font-bold text-[#3E2723] mb-1">${it.title}</p>
            <p class="text-sm sm:text-base text-[#5A3A22] m-0">${it.desc}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }
  return `
    <div class="space-y-3.5">
      ${items
        .map(
          (it) => `
        <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
          <h3 class="font-display font-bold text-lg text-[#3E2723] mb-1">${it.title}</h3>
          <p class="text-[#5A3A22] m-0">${it.desc}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderToolCard(tool: ToolItem, isRecommended: boolean): string {
  const showMobileFirst = deviceMode === 'mobile' || deviceMode === 'both';
  const defaultTab = showMobileFirst ? 'mobile' : 'pc';
  const freeTag = tool.isFree
    ? `<span class="inline-block px-2.5 py-0.5 rounded-md bg-[#EDF7ED] border border-[#6BAF6B] text-[#225422] text-xs font-bold">ฟรี</span>`
    : `<span class="inline-block px-2.5 py-0.5 rounded-md bg-[#FAF0E4] border border-[#C89F7A] text-[#6D472B] text-xs font-bold">แพ็กเกจเสียเงิน</span>`;

  const pcShortcutTip =
    deviceMode === 'pc'
      ? `<p class="text-xs text-[#6D4C41] mt-2 m-0">เคล็ดลับบนคอม: บันทึกเป็น Bookmark (Ctrl+D / Cmd+D) เพื่อเปิดใช้งานได้ในคลิกเดียว</p>`
      : '';

  return `
    <article class="bear-card p-5 sm:p-6 flex flex-col justify-between gap-4" data-tool-id="${tool.id}">
      <div>
        <div class="flex items-start justify-between gap-3 mb-2">
          <div>
            <p class="text-xs font-medium text-[#8B5E3C] mb-0.5">
              ${isRecommended ? 'คัดสรรตรงความสนใจของคุณ · ' : ''}${tool.iconText}
            </p>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-[#3E2723]">${tool.name}</h3>
          </div>
          ${freeTag}
        </div>

        <p class="text-[#5A3A22] text-base mb-3">${tool.summary}</p>

        <div class="space-y-1.5 text-sm sm:text-base text-[#3E2723] mb-4">
          <p class="m-0"><strong>ทำอะไรได้บ้าง:</strong> ${tool.canDo}</p>
          <p class="m-0"><strong>ราคา:</strong> ${tool.priceLabel}</p>
          <p class="m-0"><strong>รองรับ:</strong> ${tool.platforms}</p>
        </div>

        <!-- Device-specific Steps -->
        <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4] mb-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="font-display font-bold text-sm text-[#3E2723]">วิธีใช้งาน 5 ขั้นตอน</span>
            <div class="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#E8D5C4]">
              <button
                type="button"
                data-tool-tab="mobile"
                data-target-tool="${tool.id}"
                class="tool-tab-btn px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  defaultTab === 'mobile' ? 'bg-[#8B5E3C] text-white' : 'text-[#5A3A22]'
                }"
              >
                มือถือ / แท็บเล็ต
              </button>
              <button
                type="button"
                data-tool-tab="pc"
                data-target-tool="${tool.id}"
                class="tool-tab-btn px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  defaultTab === 'pc' ? 'bg-[#8B5E3C] text-white' : 'text-[#5A3A22]'
                }"
              >
                คอมพิวเตอร์ (เว็บ)
              </button>
            </div>
          </div>

          <ol id="steps-mobile-${tool.id}" class="list-decimal pl-5 space-y-1.5 text-sm text-[#3E2723] m-0 ${
            defaultTab === 'mobile' ? '' : 'hidden'
          }">
            ${tool.mobileSteps.map((s) => `<li>${s}</li>`).join('')}
          </ol>
          <ol id="steps-pc-${tool.id}" class="list-decimal pl-5 space-y-1.5 text-sm text-[#3E2723] m-0 ${
            defaultTab === 'pc' ? '' : 'hidden'
          }">
            ${tool.pcSteps.map((s) => `<li>${s}</li>`).join('')}
          </ol>
          ${pcShortcutTip}
        </div>

        <div class="p-3.5 rounded-[14px] bg-[#FAF0E4] border border-[#E8D5C4] text-sm text-[#3E2723] mb-3">
          <p class="font-bold text-[#6D472B] mb-1">ตัวอย่าง Prompt ลองใช้จริง:</p>
          <p class="m-0 italic">"${tool.promptExample}"</p>
        </div>

        <div class="text-sm space-y-1 text-[#5A3A22]">
          <p class="m-0"><strong class="text-[#225422]">ข้อดี:</strong> ${tool.pros}</p>
          <p class="m-0"><strong class="text-[#7A1E1B]">ข้อควรระวัง:</strong> ${tool.caution}</p>
        </div>
      </div>

      <div class="pt-2 border-t border-[#E8D5C4] flex items-center justify-between gap-2">
        <span class="text-xs text-[#6D4C41]">เปิดใช้งานภายนอก</span>
        <a
          href="${tool.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="bear-btn bear-btn-secondary text-sm py-1.5 px-4"
        >
          เข้าเว็บไซต์ ${tool.name} ↗
        </a>
      </div>
    </article>
  `;
}

function renderChapterBody(chapterId: number): string {
  switch (chapterId) {
    case 1:
      return `
        <div class="space-y-5">
          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-2">ความหมายของ AI</h3>
            ${renderStyledLines(pickTextByStyle(CHAPTER_1_DATA.definition, survey.style), survey.style)}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${CHAPTER_1_DATA.diffPoints
              .map(
                (d) => `
              <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
                <h4 class="font-display font-bold text-lg text-[#8B5E3C] mb-1">${d.label}</h4>
                <p class="text-[#3E2723] text-base m-0">${d.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="p-4 rounded-[16px] bg-[#FAF0E4] border border-[#C89F7A]">
            <p class="font-display font-bold text-[#3E2723] mb-1">เปรียบเทียบแบบเข้าใจง่ายกับน้องหมี</p>
            <p class="text-[#3E2723] m-0">${CHAPTER_1_DATA.bearAnalogy}</p>
          </div>

          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">3 องค์ประกอบสำคัญของ AI</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${CHAPTER_1_DATA.pillars
                .map(
                  (p) => `
                <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
                  <p class="font-display font-bold text-[#8B5E3C] mb-1">${p.name}</p>
                  <p class="text-sm sm:text-base text-[#3E2723] m-0">${p.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;

    case 2:
      return `
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-[#C89F7A] text-[#6D472B]">
                <th class="py-3 pr-4 font-display font-bold whitespace-nowrap">ปี ค.ศ.</th>
                <th class="py-3 pr-4 font-display font-bold">เหตุการณ์สำคัญ</th>
                <th class="py-3 font-display font-bold">ความสำคัญ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E8D5C4]">
              ${CHAPTER_2_TIMELINE.map(
                (row) => `
                <tr>
                  <td class="py-3 pr-4 font-bold text-[#8B5E3C] tabular-nums whitespace-nowrap align-top">${row.year}</td>
                  <td class="py-3 pr-4 font-medium text-[#3E2723] align-top">${row.event}</td>
                  <td class="py-3 text-[#5A3A22] text-sm sm:text-base align-top">${row.detail}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      `;

    case 3:
      return `
        <div class="space-y-6">
          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">แบ่งตามระดับความสามารถ</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${CHAPTER_3_DATA.byCapability
                .map(
                  (item) => `
                <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
                  <p class="text-xs font-bold text-[#8B5E3C] mb-1">${item.status}</p>
                  <h4 class="font-display font-bold text-lg text-[#3E2723] mb-2">${item.name}</h4>
                  <p class="text-sm sm:text-base text-[#5A3A22] m-0">${item.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">แบ่งตามลักษณะการทำงาน</h3>
            <ul class="paw-list">
              ${CHAPTER_3_DATA.byFunction
                .map((f) => `<li><strong>${f.name}:</strong> ${f.desc}</li>`)
                .join('')}
            </ul>
          </div>
        </div>
      `;

    case 4:
      return `
        <div class="space-y-6">
          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">Machine Learning 3 รูปแบบ</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${CHAPTER_4_DATA.mlTypes
                .map(
                  (m) => `
                <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
                  <h4 class="font-display font-bold text-base sm:text-lg text-[#8B5E3C] mb-1.5">${m.name}</h4>
                  <p class="text-sm sm:text-base text-[#3E2723] m-0">${m.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">เทคโนโลยีหลักที่อยู่เบื้องหลัง</h3>
            <ul class="paw-list">
              ${CHAPTER_4_DATA.coreTech
                .map((t) => `<li><strong>${t.name}:</strong> ${t.desc}</li>`)
                .join('')}
            </ul>
          </div>

          <div class="p-5 rounded-[18px] bg-[#FAF0E4] border border-[#C89F7A]">
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-2">
              Prompt คืออะไร และสูตรเขียน Prompt ให้ได้ผลลัพธ์แม่นยำ
            </h3>
            <p class="text-[#3E2723] mb-3">
              <strong>Prompt</strong> คือคำสั่งหรือข้อความที่เราป้อนบอก AI ยิ่งบอกชัด AI ยิ่งตอบตรงใจ โดยใช้สูตร 4 องค์ประกอบนี้:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              ${CHAPTER_4_DATA.promptFormula
                .map(
                  (pf) => `
                <div class="p-3 rounded-[14px] bg-white border border-[#E8D5C4]">
                  <p class="font-bold text-[#8B5E3C] text-sm sm:text-base m-0">${pf.part}</p>
                  <p class="text-sm text-[#3E2723] m-0">${pf.detail}</p>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 rounded-[16px] bg-[#FDECEC] border border-[#D9534F]">
                <p class="font-bold text-[#7A1E1B] mb-1">✕ ตัวอย่าง Prompt ที่ยังไม่ดี</p>
                <p class="italic text-[#3E2723] mb-1.5">"${CHAPTER_4_DATA.badPrompt}"</p>
                <p class="text-sm text-[#7A1E1B] m-0">${CHAPTER_4_DATA.badReason}</p>
              </div>
              <div class="p-4 rounded-[16px] bg-[#EDF7ED] border border-[#6BAF6B]">
                <p class="font-bold text-[#225422] mb-1">✓ ตัวอย่าง Prompt ที่ดี</p>
                <p class="italic text-[#3E2723] mb-1.5">"${CHAPTER_4_DATA.goodPrompt}"</p>
                <p class="text-sm text-[#225422] m-0">${CHAPTER_4_DATA.goodReason}</p>
              </div>
            </div>
          </div>
        </div>
      `;

    case 5:
      return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-[16px] bg-[#FAF0E4] border border-[#E8D5C4]">
            <div class="shrink-0">${renderBearSvg('point', 86, 'น้องหมีชี้แผนภาพการทำงานของ AI')}</div>
            <p class="text-[#3E2723] m-0">
              กว่า AI จะตอบคำถามหรือวาดรูปให้เราได้ในเสี้ยววินาที เบื้องหลังต้องผ่านกระบวนการสร้างและฝึกฝน 6 ขั้นตอนต่อเนื่องกันดังนี้:
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${CHAPTER_5_STEPS.map(
              (s) => `
              <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4] relative">
                <div class="flex items-center gap-2 mb-2">
                  <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#8B5E3C] text-white font-bold text-sm tabular-nums">${s.step}</span>
                  <h3 class="font-display font-bold text-base sm:text-lg text-[#3E2723]">${s.title}</h3>
                </div>
                <p class="text-sm sm:text-base text-[#5A3A22] m-0">${s.desc}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      `;

    case 6:
      return `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${CHAPTER_6_DOMAINS.map(
            (d) => `
            <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
              <h3 class="font-display font-bold text-lg text-[#8B5E3C] mb-1">${d.area}</h3>
              <p class="text-sm sm:text-base text-[#3E2723] m-0">${d.examples}</p>
            </div>
          `
          ).join('')}
        </div>
      `;

    case 7:
      return renderListByStyle(CHAPTER_7_PROS);

    case 8:
      return renderListByStyle(CHAPTER_8_CONS);

    case 9:
      return `
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-[#C89F7A]">
                <th class="py-3 pr-4 font-display font-bold text-[#225422] w-1/2">✓ ข้อดีของ AI</th>
                <th class="py-3 pl-4 font-display font-bold text-[#7A1E1B] w-1/2">✕ ข้อเสียและความเสี่ยง</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E8D5C4]">
              ${CHAPTER_9_COMPARISON.map(
                (row) => `
                <tr>
                  <td class="py-3 pr-4 text-[#3E2723] bg-[#EDF7ED]/50 align-top">${row.pro}</td>
                  <td class="py-3 pl-4 text-[#3E2723] bg-[#FDECEC]/50 align-top">${row.con}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      `;

    case 10:
      return `
        <div class="space-y-6">
          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">5 หลักการใช้ AI อย่างปลอดภัยและมีจริยธรรม</h3>
            <ul class="paw-list">
              ${CHAPTER_10_ETHICS.rules.map((r) => `<li>${r}</li>`).join('')}
            </ul>
          </div>

          <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
            <h3 class="font-display font-bold text-lg text-[#3E2723] mb-2">วิธีสังเกต Deepfake และข่าวปลอมจาก AI</h3>
            <ul class="paw-list text-sm sm:text-base">
              ${CHAPTER_10_ETHICS.deepfakeChecklist.map((c) => `<li>${c}</li>`).join('')}
            </ul>
          </div>

          <!-- Dynamic Concern Box (Q7) -->
          <div id="dynamic-concern-box" class="p-5 rounded-[18px] bg-[#FAF0E4] border-2 border-[#8B5E3C]">
            <p class="text-xs font-bold text-[#8B5E3C] mb-1">คำแนะนำเฉพาะคุณ (จากคำถามข้อที่ 7)</p>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-2">${concernAdvice.title}</h3>
            <p class="text-[#3E2723] mb-3">${concernAdvice.summary}</p>
            <ul class="paw-list text-sm sm:text-base m-0">
              ${concernAdvice.tips.map((t) => `<li>${t}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;

    case 11:
      return `
        <div class="space-y-6">
          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">อาชีพใหม่ในยุค AI</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              ${CHAPTER_11_FUTURE.careers
                .map(
                  (c) => `
                <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
                  <p class="font-display font-bold text-[#8B5E3C] mb-1">${c.role}</p>
                  <p class="text-sm sm:text-base text-[#3E2723] m-0">${c.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
              <h3 class="font-display font-bold text-lg text-[#3E2723] mb-2">ทักษะสำคัญที่มนุษย์ควรฝึกฝน</h3>
              <ul class="paw-list text-sm sm:text-base">
                ${CHAPTER_11_FUTURE.skills.map((s) => `<li>${s}</li>`).join('')}
              </ul>
            </div>
            <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
              <h3 class="font-display font-bold text-lg text-[#3E2723] mb-2">แนวโน้ม AI ในอนาคตอันใกล้</h3>
              <ul class="paw-list text-sm sm:text-base">
                ${CHAPTER_11_FUTURE.trends.map((t) => `<li>${t}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;

    case 12:
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          ${CHAPTER_12_GLOSSARY.map(
            (g) => `
            <div class="p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
              <h3 class="font-display font-bold text-base sm:text-lg text-[#8B5E3C] mb-1">${g.term}</h3>
              <p class="text-sm sm:text-base text-[#3E2723] m-0">${g.meaning}</p>
            </div>
          `
          ).join('')}
        </div>
      `;

    case 13:
      return `
        <div class="space-y-3">
          ${CHAPTER_13_FAQ.map(
            (item, idx) => `
            <div class="rounded-[16px] border border-[#E8D5C4] bg-[#FDF8F2] overflow-hidden">
              <button
                type="button"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                data-faq-idx="${idx}"
                class="faq-toggle w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-display font-bold text-[#3E2723] cursor-pointer hover:bg-[#FAF0E4]"
              >
                <span>${item.q}</span>
                <span class="text-[#8B5E3C] text-xl shrink-0">${idx === 0 ? '−' : '+'}</span>
              </button>
              <div id="faq-answer-${idx}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-4 text-[#5A3A22] border-t border-[#E8D5C4]/60 pt-3">
                ${item.a}
              </div>
            </div>
          `
          ).join('')}
        </div>
      `;

    case 14:
      return `
        <div class="space-y-6">
          <div class="p-4 rounded-[16px] bg-[#FAF0E4] border border-[#C89F7A]">
            <p class="m-0 text-[#3E2723]">
              <strong>เกณฑ์การคัดสรรของคุณ:</strong> ความสนใจ (${profile.interestsText}) · อุปกรณ์ (${profile.deviceText}) · งบประมาณ (${profile.paidText})
              ${
                hiddenPaidCount > 0
                  ? `<br><span class="text-sm text-[#6D472B]">น้องหมีซ่อนเครื่องมือที่ต้องจ่ายเงินออกให้แล้ว ${hiddenPaidCount} รายการ เพื่อให้คุณเริ่มใช้ได้ฟรีทันที!</span>`
                  : ''
              }
            </p>
          </div>

          <div>
            <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">
              แนะนำตรงกับความสนใจของคุณ (${recommendedTools.length} เครื่องมือ)
            </h3>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              ${recommendedTools.map((t) => renderToolCard(t, true)).join('')}
            </div>
          </div>

          ${
            otherTools.length > 0
              ? `
            <div>
              <h3 class="font-display font-bold text-xl text-[#3E2723] mb-3">
                เครื่องมือ AI ยอดนิยมอื่นๆ ที่น่าลองเพิ่มเติม (${otherTools.length} เครื่องมือ)
              </h3>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                ${otherTools.map((t) => renderToolCard(t, false)).join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>
      `;

    default:
      return '';
  }
}

const beginnerBoxHtml =
  survey.experience === 'none'
    ? `
  <section id="beginner-guide" class="bear-card p-6 sm:p-8 mb-8 bg-[#FAF0E4] border-2 border-[#8B5E3C]">
    <div class="flex flex-col sm:flex-row items-center gap-5">
      <div class="shrink-0 bg-white rounded-[20px] p-3 border border-[#E8D5C4]">
        ${renderBearSvg('thumb', 96, 'น้องหมีให้กำลังใจมือใหม่')}
      </div>
      <div>
        <p class="text-xs font-bold text-[#8B5E3C] mb-1">กล่องพิเศษสำหรับคุณ · เริ่มต้นสำหรับมือใหม่</p>
        <h2 class="font-display text-xl sm:text-2xl font-bold text-[#3E2723] mb-2">
          ไม่เคยใช้ AI มาก่อนใช่ไหม? เริ่มตาม 4 ขั้นตอนนี้ง่ายนิดเดียว!
        </h2>
        <ol class="list-decimal pl-5 space-y-1.5 text-[#3E2723] m-0">
          <li><strong>เตรียมบัญชี Google (Gmail):</strong> ใช้ล็อกอินเข้าเว็บ/แอป AI ยอดนิยมได้เกือบทุกตัวโดยไม่ต้องจำรหัสใหม่</li>
          <li><strong>เริ่มจากแอปฟรีที่รองรับภาษาไทยดี:</strong> เช่น ChatGPT หรือ Google Gemini พิมพ์คุยเหมือนส่งแชตหาเพื่อน</li>
          <li><strong>ลองพิมพ์คำสั่งแรกง่ายๆ:</strong> เช่น "ช่วยวางแผนอ่านหนังสือ 3 วัน" หรือ "อธิบายเรื่องระบบสุริยะสั้นๆ"</li>
          <li><strong>ย้ำเรื่องความปลอดภัย:</strong> อย่าพิมพ์ข้อมูลส่วนตัว รหัสผ่าน หรือเลขบัตรประชาชนลงในช่องแชตเด็ดขาด</li>
        </ol>
      </div>
    </div>
  </section>
`
    : '';

const app = document.getElementById('app')!;

app.innerHTML = `
  ${renderSiteHeader(2)}

  <main class="max-w-[960px] mx-auto px-4 sm:px-6 pt-8 pb-16">
    <!-- User Profile Summary (FR2-1) -->
    <section id="profile-summary" class="bear-card p-6 sm:p-8 mb-8">
      <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="shrink-0 bg-[#FFF5E6] border border-[#E8D5C4] rounded-[20px] p-2.5">
            ${renderBearSvg('book', 86, 'น้องหมีโกโก้ถือหนังสือ')}
          </div>
          <div>
            <p class="text-sm font-medium text-[#8B5E3C] mb-1">ขั้นที่ 2 จาก 3 · บทเรียนที่จัดเตรียมเพื่อคุณ</p>
            <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#3E2723]">
              คลังความรู้ AI ของคุณ
            </h1>
            <p class="text-sm text-[#6D4C41] mt-1">${styleNote}</p>
          </div>
        </div>

        <div class="w-full lg:w-auto p-4 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4] text-sm sm:text-base space-y-1">
          <p class="m-0"><strong>คุณสนใจ:</strong> <span id="profile-interests">${profile.interestsText}</span></p>
          <p class="m-0"><strong>อุปกรณ์หลัก:</strong> <span id="profile-device">${profile.deviceText}</span> · <strong>เป้าหมาย:</strong> ${profile.purposeText}</p>
          <p class="m-0"><strong>ประสบการณ์:</strong> ${profile.experienceText} · <strong>งบประมาณ:</strong> ${profile.paidText}</p>
        </div>
      </div>

      <!-- Read Progress -->
      <div class="mt-6 pt-5 border-t border-[#E8D5C4]">
        <div class="flex items-center justify-between gap-4 mb-2">
          <span class="font-display font-bold text-base text-[#3E2723]">ความคืบหน้าการอ่านบทเรียน</span>
          <span id="read-progress-label" class="font-bold text-[#8B5E3C] tabular-nums">อ่านจบแล้ว 0/14 บท</span>
        </div>
        <div class="w-full h-3 bg-[#FAF0E4] rounded-full overflow-hidden border border-[#E8D5C4]">
          <div id="read-progress-bar" class="h-full bg-[#6BAF6B] rounded-full transition-all duration-300" style="width: 0%"></div>
        </div>
      </div>
    </section>

    ${beginnerBoxHtml}

    <!-- Table of Contents (FR2-2) -->
    <nav aria-label="สารบัญบทเรียน 14 บท" class="bear-card p-5 sm:p-6 mb-8">
      <h2 class="font-display text-xl font-bold text-[#3E2723] mb-3">สารบัญ 14 บทเรียน (คลิกเพื่อเลื่อนไปอ่าน)</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        ${CHAPTERS_META.map(
          (ch) => `
          <a
            href="#chapter-${ch.id}"
            class="px-3.5 py-2 rounded-[12px] bg-[#FDF8F2] hover:bg-[#FAF0E4] border border-[#E8D5C4] text-sm font-medium text-[#3E2723] transition-colors truncate"
          >
            ${ch.title}
          </a>
        `
        ).join('')}
      </div>
    </nav>

    <!-- 14 Chapters -->
    <div class="space-y-8">
      ${CHAPTERS_META.map((ch) => {
        const isDone = readChapterIds.includes(ch.id);
        return `
          <section id="chapter-${ch.id}" class="bear-card p-6 sm:p-8 scroll-mt-24">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E8D5C4]">
              <div>
                <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#3E2723]">${ch.title}</h2>
                <p class="text-[#6D4C41] text-base mt-1 mb-0">${ch.subtitle}</p>
              </div>
              <div class="shrink-0 self-start sm:self-center">
                ${renderBearSvg(ch.bearPose, 72, `น้องหมีประจำ${ch.title}`)}
              </div>
            </div>

            ${renderChapterBody(ch.id)}

            <!-- Bear Summary Box -->
            <div class="mt-6 p-4 sm:p-5 rounded-[16px] bg-[#FFF5E6] border border-[#C89F7A]">
              <p class="font-display font-bold text-[#6D472B] mb-1">กล่องสรุปจากน้องหมีโกโก้</p>
              <p class="text-[#3E2723] m-0">${ch.bearSummary}</p>
            </div>

            <!-- Interactive Think Exercise & Mark Complete -->
            <div class="mt-5 p-4 sm:p-5 rounded-[16px] bg-[#FDF8F2] border border-[#E8D5C4]">
              <p class="font-bold text-[#3E2723] mb-2">${ch.miniQuiz.question}</p>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  data-reveal-chapter="${ch.id}"
                  aria-expanded="false"
                  class="reveal-mini-btn bear-btn bear-btn-secondary text-sm py-1.5 px-4"
                >
                  ดูเฉลยลองคิดดู
                </button>
                <button
                  type="button"
                  data-complete-chapter="${ch.id}"
                  class="complete-chapter-btn bear-btn text-sm py-1.5 px-4 ${
                    isDone
                      ? 'bg-[#EDF7ED] text-[#225422] border border-[#6BAF6B]'
                      : 'bear-btn-primary'
                  }"
                >
                  ${isDone ? '✓ อ่านจบบทนี้แล้ว' : 'บันทึกว่าอ่านจบบทนี้แล้ว'}
                </button>
              </div>
              <div id="mini-answer-${ch.id}" class="hidden mt-3 pt-3 border-t border-[#E8D5C4] text-sm sm:text-base text-[#225422] font-medium">
                เฉลย: ${ch.miniQuiz.answer}
              </div>
            </div>
          </section>
        `;
      }).join('')}
    </div>

    <!-- Bottom Action Bar (FR2-3) -->
    <section class="bear-card p-6 sm:p-8 mt-10 bg-[#FAF0E4]">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="shrink-0 bg-white rounded-[20px] p-2.5 border border-[#E8D5C4]">
            ${renderBearSvg('sign', 96, 'น้องหมีชูป้ายชวนไปทำแบบทดสอบ')}
          </div>
          <div>
            <h2 class="font-display text-2xl font-bold text-[#3E2723] mb-1">
              พร้อมวัดความรู้กับน้องหมีแล้วหรือยัง?
            </h2>
            <p class="text-[#5A3A22] m-0">
              ไปทำแบบทดสอบ 15 ข้อเพื่อรับฉายาหมี หรือกลับไปปรับคำตอบแบบสอบถามใหม่ได้ทุกเมื่อ
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a href="index.html" id="retake-survey-btn" class="bear-btn bear-btn-secondary text-base">
            ทำแบบสอบถามใหม่
          </a>
          <a href="quiz.html" id="go-to-quiz-btn" class="bear-btn bear-btn-primary text-lg px-7 py-3">
            ไปทำแบบทดสอบ (15 ข้อ) →
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderSiteFooter()}
  <div id="floating-bear-root"></div>
`;

const bearRoot = document.getElementById('floating-bear-root')!;
const floatingBear = mountFloatingBear(
  bearRoot,
  'book',
  'บทเรียนนี้จัดให้ตรงความสนใจของคุณโดยเฉพาะ ค่อยๆ อ่านไปทีละบทนะ!'
);

const readLabel = document.getElementById('read-progress-label')!;
const readBar = document.getElementById('read-progress-bar')!;

function updateReadProgressUi() {
  const progress = calculateReadProgress(readChapterIds, CHAPTERS_META.length);
  readLabel.textContent = `อ่านจบแล้ว ${progress.count}/${progress.total} บท (${progress.percent}%)`;
  readBar.style.width = `${progress.percent}%`;
}

updateReadProgressUi();

// Event delegation for Mini-Quiz reveal, Chapter complete, FAQ accordion, and Tool device tabs
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  const revealBtn = target.closest<HTMLButtonElement>('[data-reveal-chapter]');
  if (revealBtn) {
    const chId = revealBtn.getAttribute('data-reveal-chapter')!;
    const ansEl = document.getElementById(`mini-answer-${chId}`);
    if (ansEl) {
      const isHidden = ansEl.classList.contains('hidden');
      ansEl.classList.toggle('hidden', !isHidden);
      revealBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      revealBtn.textContent = isHidden ? 'ซ่อนเฉลย' : 'ดูเฉลยลองคิดดู';
    }
    return;
  }

  const completeBtn = target.closest<HTMLButtonElement>('[data-complete-chapter]');
  if (completeBtn) {
    const chId = Number(completeBtn.getAttribute('data-complete-chapter'));
    if (readChapterIds.includes(chId)) {
      readChapterIds = readChapterIds.filter((id) => id !== chId);
      completeBtn.className = 'complete-chapter-btn bear-btn text-sm py-1.5 px-4 bear-btn-primary';
      completeBtn.textContent = 'บันทึกว่าอ่านจบบทนี้แล้ว';
    } else {
      readChapterIds = [...readChapterIds, chId];
      completeBtn.className =
        'complete-chapter-btn bear-btn text-sm py-1.5 px-4 bg-[#EDF7ED] text-[#225422] border border-[#6BAF6B]';
      completeBtn.textContent = '✓ อ่านจบบทนี้แล้ว';

      const progress = calculateReadProgress(readChapterIds, CHAPTERS_META.length);
      if (progress.count === progress.total) {
        floatingBear.setMessage('สุดยอดเลย! อ่านครบทั้ง 14 บทแล้ว พร้อมแล้วไปลุยข้อสอบกัน!', 'sign', true);
      } else {
        floatingBear.setMessage(`เก่งมาก! ผ่านไปแล้ว ${progress.count}/14 บท สู้ๆ ต่อเลย!`, 'cheer', true);
      }
    }
    localStorage.setItem(READ_CHAPTERS_STORAGE_KEY, JSON.stringify(readChapterIds));
    updateReadProgressUi();
    return;
  }

  const faqBtn = target.closest<HTMLButtonElement>('[data-faq-idx]');
  if (faqBtn) {
    const idx = faqBtn.getAttribute('data-faq-idx')!;
    const ansEl = document.getElementById(`faq-answer-${idx}`);
    const symbolSpan = faqBtn.querySelector('span:last-child');
    if (ansEl && symbolSpan) {
      const opening = ansEl.classList.contains('hidden');
      ansEl.classList.toggle('hidden', !opening);
      faqBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      symbolSpan.textContent = opening ? '−' : '+';
    }
    return;
  }

  const tabBtn = target.closest<HTMLButtonElement>('[data-tool-tab]');
  if (tabBtn) {
    const mode = tabBtn.getAttribute('data-tool-tab') as 'mobile' | 'pc';
    const toolId = tabBtn.getAttribute('data-target-tool')!;
    const mobileList = document.getElementById(`steps-mobile-${toolId}`);
    const pcList = document.getElementById(`steps-pc-${toolId}`);
    if (mobileList && pcList) {
      mobileList.classList.toggle('hidden', mode !== 'mobile');
      pcList.classList.toggle('hidden', mode !== 'pc');
    }
    const card = tabBtn.closest('article');
    if (card) {
      card.querySelectorAll<HTMLButtonElement>('[data-tool-tab]').forEach((btn) => {
        const active = btn.getAttribute('data-tool-tab') === mode;
        btn.className = `tool-tab-btn px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
          active ? 'bg-[#8B5E3C] text-white' : 'text-[#5A3A22]'
        }`;
      });
    }
  }
});
}
