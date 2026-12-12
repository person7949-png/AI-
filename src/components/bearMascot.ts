import type {BearPose} from '../logic/types';

export const BEAR_ENCOURAGEMENTS: string[] = [
  'สวัสดี! น้องหมีโกโก้พร้อมพาทุกคนไปรู้จัก AI แล้วนะ',
  'ค่อยๆ อ่านทีละนิด ไม่เข้าใจตรงไหนกดดูสรุปของน้องหมีได้เลย!',
  'AI ไม่ได้น่ากลัวอย่างที่คิด ถ้ารู้จักใช้ให้เป็นก็เหมือนมีผู้ช่วยคู่ใจเลยนะ',
  'อย่าลืมเช็กความถูกต้องของข้อมูลจาก AI ทุกครั้งก่อนนำไปใช้นะจ๊ะ',
  'จำง่ายๆ: Prompt ที่ดี = บอกบทบาท + เป้าหมาย + รายละเอียด + รูปแบบ',
  'อย่าใส่รหัสผ่านหรือเลขบัตรประชาชนลงในแชต AI เด็ดขาดเลยนะ!',
  'เก่งมากเลยที่ตั้งใจเรียนรู้เรื่องเทคโนโลยีใหม่ๆ สู้ๆ นะ!',
  'AI เรียนรู้จากข้อมูลเหมือนน้องหมีหัดแยกผลไม้จากรูปภาพเยอะๆ เลยล่ะ',
  'รู้ไหม? คำว่า Artificial Intelligence ถูกใช้ครั้งแรกในปี 1956 นะ!',
  'เวลา AI ตอบมั่วแบบมั่นใจ เราเรียกว่าอาการ Hallucination จ้า',
  'ถ้าเจอรูปหรือคลิปที่ดูแปลกๆ อย่าเพิ่งรีบแชร์ อาจเป็น Deepfake ก็ได้นะ',
  'Narrow AI คือ AI ที่เก่งเฉพาะด้าน ซึ่งเป็นแบบที่เราใช้กันอยู่ทุกวันนี้',
  'คนที่ใช้ AI เป็นจะทำงานไวขึ้นและมีเวลาไปคิดเรื่องสร้างสรรค์มากขึ้นนะ',
  'ลองคลิกที่น้องหมีได้เรื่อยๆ นะ น้องหมีมีกำลังใจมาฝากอีกเพียบ!',
  'พักจิบน้ำสักนิด แล้วมาลุยบทต่อไปกับน้องหมีโกโก้กันเถอะ',
  'ทุกคำศัพท์ยากๆ น้องหมีแปลเป็นภาษาคนไว้ให้ในบทที่ 12 แล้วนะ',
  'ทำแบบทดสอบไม่จำเป็นต้องได้เต็มครั้งแรก แค่เข้าใจเพิ่มขึ้นก็เก่งแล้ว!',
  'ไม่ว่าจะใช้มือถือหรือคอมพิวเตอร์ ก็เริ่มต้นลองใช้ AI ฟรีได้ทันทีเลย',
  'AI เป็นผู้ช่วยที่ดี แต่เจ้าของไอเดียและความคิดสร้างสรรค์ก็คือตัวเรานะ',
  'เตรียมตัวให้พร้อม แล้วไปพิชิตตำแหน่ง หมีอัจฉริยะ กันเถอะ!',
  'ผิดเป็นครู ถ้าเจอข้อไหนงง ลองกลับไปทบทวนบทเรียนได้ตลอดเลยนะ',
  'ยินดีที่ได้เรียนด้วยกันนะ น้องหมีโกโก้เอาใจช่วยเต็มที่เลย!',
];

export function renderBearSvg(pose: BearPose = 'wave', size = 120, label = 'น้องหมีโกโก้'): string {
  const waveClass = pose === 'wave' ? 'bear-wave-arm' : '';

  let accessorySvg = '';
  let leftArmSvg = `<path d="M 38 82 Q 22 92 28 106" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3" stroke-linecap="round"/>`;
  let rightArmSvg = `<path d="M 102 82 Q 118 92 112 106" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3" stroke-linecap="round"/>`;
  let mouthSvg = `<path d="M 63 62 Q 70 68 77 62" fill="none" stroke="#3E2723" stroke-width="2.6" stroke-linecap="round"/>`;
  let browSvg = '';

  switch (pose) {
    case 'wave':
      leftArmSvg = `<g class="${waveClass}">
        <path d="M 39 82 Q 18 68 24 48" fill="none" stroke="#8B5E3C" stroke-width="13" stroke-linecap="round"/>
        <path d="M 39 82 Q 18 68 24 48" fill="none" stroke="#5A3A22" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="24" cy="48" r="7.5" fill="#8B5E3C" stroke="#5A3A22" stroke-width="2.5"/>
        <circle cx="24" cy="48" r="3.5" fill="#F4A6A6"/>
      </g>`;
      break;

    case 'sign':
      rightArmSvg = `<path d="M 102 82 Q 114 70 112 58" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      accessorySvg = `
        <rect x="103" y="24" width="32" height="24" rx="5" fill="#FFF5E6" stroke="#8B5E3C" stroke-width="2.5"/>
        <line x1="119" y1="48" x2="119" y2="62" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/>
        <text x="119" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#8B5E3C" font-family="Mali, sans-serif">AI!</text>
      `;
      break;

    case 'book':
      leftArmSvg = `<path d="M 38 82 Q 44 96 56 96" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      rightArmSvg = `<path d="M 102 82 Q 96 96 84 96" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      accessorySvg = `
        <rect x="48" y="84" width="44" height="30" rx="4" fill="#FFF5E6" stroke="#5A3A22" stroke-width="2.5"/>
        <line x1="70" y1="84" x2="70" y2="114" stroke="#8B5E3C" stroke-width="2"/>
        <line x1="54" y1="93" x2="66" y2="93" stroke="#C89F7A" stroke-width="2" stroke-linecap="round"/>
        <line x1="54" y1="100" x2="66" y2="100" stroke="#C89F7A" stroke-width="2" stroke-linecap="round"/>
        <line x1="74" y1="93" x2="86" y2="93" stroke="#C89F7A" stroke-width="2" stroke-linecap="round"/>
        <line x1="74" y1="100" x2="86" y2="100" stroke="#C89F7A" stroke-width="2" stroke-linecap="round"/>
      `;
      break;

    case 'point':
      rightArmSvg = `
        <path d="M 102 82 Q 122 76 130 68" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>
        <circle cx="130" cy="68" r="6" fill="#8B5E3C" stroke="#5A3A22" stroke-width="2"/>
      `;
      break;

    case 'thumb':
      rightArmSvg = `
        <path d="M 102 82 Q 120 78 122 62" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>
        <circle cx="122" cy="62" r="7" fill="#8B5E3C" stroke="#5A3A22" stroke-width="2"/>
        <path d="M 122 55 L 122 45" stroke="#5A3A22" stroke-width="5" stroke-linecap="round"/>
      `;
      mouthSvg = `<path d="M 62 61 Q 70 70 78 61" fill="none" stroke="#3E2723" stroke-width="2.8" stroke-linecap="round"/>`;
      break;

    case 'cheer':
      leftArmSvg = `<path d="M 38 82 Q 20 66 22 46" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      rightArmSvg = `<path d="M 102 82 Q 120 66 118 46" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      accessorySvg = `
        <circle cx="22" cy="40" r="11" fill="#F4A6A6" stroke="#D97E7E" stroke-width="2"/>
        <circle cx="118" cy="40" r="11" fill="#F4A6A6" stroke="#D97E7E" stroke-width="2"/>
        <path d="M 15 36 L 29 44 M 15 44 L 29 36" stroke="#FFF5E6" stroke-width="2" stroke-linecap="round"/>
        <path d="M 111 36 L 125 44 M 111 44 L 125 36" stroke="#FFF5E6" stroke-width="2" stroke-linecap="round"/>
      `;
      break;

    case 'think':
      rightArmSvg = `<path d="M 102 82 Q 108 68 88 64" fill="none" stroke="#8B5E3C" stroke-width="11" stroke-linecap="round"/>`;
      mouthSvg = `<circle cx="72" cy="64" r="3" fill="#3E2723"/>`;
      browSvg = `
        <path d="M 48 39 Q 54 35 60 39" fill="none" stroke="#3E2723" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 80 41 Q 86 38 92 41" fill="none" stroke="#3E2723" stroke-width="2.2" stroke-linecap="round"/>
      `;
      accessorySvg = `
        <circle cx="116" cy="30" r="4" fill="#FFF5E6" stroke="#8B5E3C" stroke-width="2"/>
        <circle cx="125" cy="20" r="6" fill="#FFF5E6" stroke="#8B5E3C" stroke-width="2"/>
        <text x="125" y="23" text-anchor="middle" font-size="9" font-weight="700" fill="#8B5E3C">?</text>
      `;
      break;

    case 'celebrate':
      leftArmSvg = `<path d="M 38 82 Q 20 64 24 44" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      rightArmSvg = `<path d="M 102 82 Q 120 64 116 44" fill="none" stroke="#8B5E3C" stroke-width="12" stroke-linecap="round"/>`;
      accessorySvg = `
        <path d="M 107 24 H 127 L 124 38 C 123 42 111 42 110 38 Z" fill="#F6C453" stroke="#8B5E3C" stroke-width="2"/>
        <rect x="115" y="40" width="4" height="8" fill="#8B5E3C"/>
        <rect x="110" y="47" width="14" height="4" rx="2" fill="#8B5E3C"/>
      `;
      mouthSvg = `<path d="M 62 60 Q 70 71 78 60 Z" fill="#F4A6A6" stroke="#3E2723" stroke-width="2.2"/>`;
      break;

    case 'comfort':
      leftArmSvg = `<path d="M 38 82 Q 28 96 42 104" fill="none" stroke="#8B5E3C" stroke-width="11" stroke-linecap="round"/>`;
      rightArmSvg = `<path d="M 102 82 Q 112 96 98 104" fill="none" stroke="#8B5E3C" stroke-width="11" stroke-linecap="round"/>`;
      mouthSvg = `<path d="M 64 64 Q 70 67 76 64" fill="none" stroke="#3E2723" stroke-width="2.4" stroke-linecap="round"/>`;
      accessorySvg = `
        <path d="M 114 34 C 114 30 120 28 122 33 C 124 28 130 30 130 34 C 130 40 122 45 122 45 C 122 45 114 40 114 34 Z" fill="#F4A6A6" stroke="#D97E7E" stroke-width="1.5"/>
      `;
      break;
  }

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 140 140" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <!-- Ears -->
      <circle cx="38" cy="30" r="14" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3"/>
      <circle cx="38" cy="30" r="7.5" fill="#F4A6A6"/>
      <circle cx="102" cy="30" r="14" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3"/>
      <circle cx="102" cy="30" r="7.5" fill="#F4A6A6"/>

      <!-- Body -->
      <ellipse cx="70" cy="100" rx="34" ry="30" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3"/>
      <ellipse cx="70" cy="104" rx="20" ry="18" fill="#E8CBB1"/>

      <!-- Arms behind or beside body -->
      ${leftArmSvg}
      ${rightArmSvg}

      <!-- Feet -->
      <ellipse cx="50" cy="126" rx="12" ry="8" fill="#8B5E3C" stroke="#5A3A22" stroke-width="2.5"/>
      <ellipse cx="50" cy="126" rx="6" ry="4" fill="#F4A6A6"/>
      <ellipse cx="90" cy="126" rx="12" ry="8" fill="#8B5E3C" stroke="#5A3A22" stroke-width="2.5"/>
      <ellipse cx="90" cy="126" rx="6" ry="4" fill="#F4A6A6"/>

      <!-- Head -->
      <ellipse cx="70" cy="52" rx="37" ry="31" fill="#8B5E3C" stroke="#5A3A22" stroke-width="3"/>

      <!-- Muzzle -->
      <ellipse cx="70" cy="58" rx="17" ry="13" fill="#FFF5E6"/>
      <!-- Nose -->
      <ellipse cx="70" cy="53" rx="6" ry="4.2" fill="#3E2723"/>
      <ellipse cx="68.5" cy="51.8" rx="2" ry="1" fill="#FFFFFF" opacity="0.5"/>
      <!-- Mouth -->
      ${mouthSvg}

      <!-- Eyes -->
      <g class="bear-eye">
        <circle cx="53" cy="46" r="5" fill="#3E2723"/>
        <circle cx="54.5" cy="44.2" r="1.8" fill="#FFFFFF"/>
      </g>
      <g class="bear-eye">
        <circle cx="87" cy="46" r="5" fill="#3E2723"/>
        <circle cx="88.5" cy="44.2" r="1.8" fill="#FFFFFF"/>
      </g>
      ${browSvg}

      <!-- Pink Cheeks -->
      <ellipse cx="42" cy="56" rx="6.5" ry="4.2" fill="#F4A6A6" opacity="0.85"/>
      <ellipse cx="98" cy="56" rx="6.5" ry="4.2" fill="#F4A6A6" opacity="0.85"/>

      <!-- Cream Scarf -->
      <path d="M 41 75 Q 70 86 99 75 Q 103 83 96 87 Q 70 96 44 87 Q 37 83 41 75 Z" fill="#FFF5E6" stroke="#C89F7A" stroke-width="2.2"/>
      <path d="M 78 82 L 88 101 L 76 104 L 70 86 Z" fill="#FFF5E6" stroke="#C89F7A" stroke-width="2.2"/>

      <!-- Pose Accessories -->
      ${accessorySvg}
    </svg>
  `;
}

export function renderSiteHeader(activeStep: 1 | 2 | 3): string {
  const steps = [
    {num: 1, label: '1. แบบสอบถาม', href: 'index.html'},
    {num: 2, label: '2. เนื้อหา', href: 'content.html'},
    {num: 3, label: '3. แบบทดสอบ', href: 'quiz.html'},
  ];

  const navHtml = steps
    .map((s) => {
      const isCurrent = s.num === activeStep;
      return `
        <a
          href="${s.href}"
          aria-current="${isCurrent ? 'page' : 'false'}"
          class="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
            isCurrent
              ? 'bg-[#8B5E3C] text-white'
              : 'text-[#5A3A22] hover:bg-[#FAF0E4]'
          }"
        >
          ${s.label}
        </a>
      `;
    })
    .join('');

  const rightAction =
    activeStep === 1
      ? `<a href="#survey-form" class="bear-btn bear-btn-primary text-sm py-2 px-4 hidden sm:inline-flex">เริ่มตอบเลย</a>`
      : activeStep === 2
      ? `<a href="quiz.html" class="bear-btn bear-btn-primary text-sm py-2 px-4 hidden sm:inline-flex">ไปทำแบบทดสอบ</a>`
      : `<a href="content.html" class="bear-btn bear-btn-secondary text-sm py-2 px-4 hidden sm:inline-flex">ทบทวนเนื้อหา</a>`;

  return `
    <header class="sticky top-0 z-30 bg-[#FFF5E6]/95 backdrop-blur-sm border-b border-[#E8D5C4]">
      <div class="max-w-[960px] mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 sm:gap-8">
        <a href="index.html" class="flex items-center gap-2 whitespace-nowrap shrink-0 group">
          <span class="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-[#E8D5C4] shadow-xs">
            ${renderBearSvg('wave', 34, 'โลโก้น้องหมีโกโก้')}
          </span>
          <span class="font-display text-base sm:text-xl font-bold text-[#3E2723] group-hover:text-[#8B5E3C] transition-colors">
            น้องหมีชวนรู้จัก AI
          </span>
        </a>

        <nav aria-label="ขั้นตอนการเรียนรู้" class="hidden md:flex items-center gap-2">
          ${navHtml}
        </nav>

        <div class="flex items-center gap-2 shrink-0">
          ${rightAction}
        </div>
      </div>
      <nav aria-label="ขั้นตอนบนมือถือ" class="md:hidden border-t border-[#E8D5C4]/70 px-2 py-1 flex items-center justify-center gap-1 bg-[#FDF8F2]">
        ${navHtml}
      </nav>
    </header>
  `;
}

export function renderSiteFooter(): string {
  return `
    <footer class="mt-16 border-t border-[#E8D5C4] bg-[#FDF8F2]">
      <div class="max-w-[960px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6D4C41]">
        <div class="flex items-center gap-2">
          <span>สื่อการเรียนรู้พื้นฐานปัญญาประดิษฐ์ (AI) · น้องหมีชวนรู้จัก AI</span>
        </div>
        <div class="flex items-center gap-4">
          <span>จัดทำเพื่อการศึกษา · ปีการศึกษา 2569</span>
        </div>
      </div>
    </footer>
  `;
}

export interface FloatingBearController {
  setMessage: (msg: string, pose?: BearPose, jump?: boolean) => void;
}

export function mountFloatingBear(
  container: HTMLElement,
  initialPose: BearPose,
  initialMessage: string
): FloatingBearController {
  let phraseIdx = 0;
  let currentPose: BearPose = initialPose;
  const isMobileInit = typeof window !== 'undefined' && window.innerWidth <= 640;
  let bubbleOpen = !isMobileInit;

  container.className = 'floating-bear-widget';
  container.innerHTML = `
    <div id="cocoa-speech-bubble" class="floating-bear-bubble max-w-[210px] bg-white border-2 border-[#C89F7A] rounded-[18px] px-3.5 py-2.5 shadow-lg text-xs sm:text-sm leading-snug text-[#3E2723] relative">
      <div class="flex items-start justify-between gap-2">
        <p id="cocoa-speech-text" class="m-0 font-medium"></p>
        <button id="cocoa-close-bubble" type="button" aria-label="ซ่อนข้อความน้องหมี" class="text-[#8B5E3C] hover:text-[#3E2723] text-xs font-bold px-1 shrink-0 cursor-pointer">✕</button>
      </div>
      <div class="text-[11px] text-[#8B5E3C] mt-1">กดที่ตัวน้องหมีเพื่อฟังกำลังใจเพิ่ม</div>
    </div>
    <button id="cocoa-bear-btn" type="button" aria-label="กดเพื่อให้น้องหมีโกโก้พูดให้กำลังใจ" class="floating-bear-btn bg-white/95 border-2 border-[#C89F7A] rounded-full p-1.5 shadow-lg cursor-pointer hover:scale-105 transition-transform animate-bear-float">
      <span id="cocoa-bear-svg-wrap"></span>
    </button>
  `;

  const textEl = container.querySelector<HTMLElement>('#cocoa-speech-text')!;
  const bubbleEl = container.querySelector<HTMLElement>('#cocoa-speech-bubble')!;
  const closeBtn = container.querySelector<HTMLButtonElement>('#cocoa-close-bubble')!;
  const bearBtn = container.querySelector<HTMLButtonElement>('#cocoa-bear-btn')!;
  const svgWrap = container.querySelector<HTMLElement>('#cocoa-bear-svg-wrap')!;

  const updateView = (msg: string, pose: BearPose, jump = false) => {
    currentPose = pose;
    textEl.textContent = msg;
    svgWrap.innerHTML = renderBearSvg(currentPose, 76, 'มาสคอตน้องหมีโกโก้');
    bubbleEl.style.display = bubbleOpen ? 'block' : 'none';
    if (jump) {
      bearBtn.classList.remove('animate-bear-jump');
      void bearBtn.offsetWidth;
      bearBtn.classList.add('animate-bear-jump');
    }
  };

  updateView(initialMessage, initialPose, false);

  closeBtn.addEventListener('click', () => {
    bubbleOpen = false;
    bubbleEl.style.display = 'none';
  });

  bearBtn.addEventListener('click', () => {
    bubbleOpen = true;
    bubbleEl.style.display = 'block';
    const nextMsg = BEAR_ENCOURAGEMENTS[phraseIdx % BEAR_ENCOURAGEMENTS.length];
    phraseIdx += 1;
    updateView(nextMsg, currentPose, true);
  });

  return {
    setMessage(msg: string, pose?: BearPose, jump = false) {
      bubbleOpen = true;
      bubbleEl.style.display = 'block';
      updateView(msg, pose ?? currentPose, jump);
    },
  };
}
