import type {
  ConcernKey,
  DeviceKey,
  ExperienceKey,
  InterestKey,
  PaidKey,
  PartialSurveyAnswer,
  PurposeKey,
  StyleKey,
  SurveyAnswer,
  ToolItem,
} from './types';

export const SURVEY_STORAGE_KEY = 'aiSurvey';
export const READ_CHAPTERS_STORAGE_KEY = 'readChapters';
export const QUIZ_SCORE_STORAGE_KEY = 'quizScore';

const VALID_INTERESTS: InterestKey[] = ['chat', 'image', 'video', 'study', 'code'];
const VALID_DEVICES: DeviceKey[] = ['mobile', 'pc', 'tablet', 'multi'];
const VALID_EXPERIENCES: ExperienceKey[] = ['none', 'some', 'regular'];
const VALID_PURPOSES: PurposeKey[] = ['study', 'work', 'fun', 'creative'];
const VALID_STYLES: StyleKey[] = ['short', 'detail', 'step'];
const VALID_PAIDS: PaidKey[] = ['free', 'paid'];
const VALID_CONCERNS: ConcernKey[] = ['privacy', 'hallucination', 'job', 'none'];

export const INTEREST_LABELS: Record<InterestKey, string> = {
  chat: 'แชตบอทและสร้างข้อความ',
  image: 'สร้างภาพ',
  video: 'สร้างวิดีโอและเสียง',
  study: 'ช่วยเรียนและทำงาน',
  code: 'เขียนโปรแกรม',
};

export const DEVICE_LABELS: Record<DeviceKey, string> = {
  mobile: 'มือถือ',
  pc: 'คอมพิวเตอร์ / โน้ตบุ๊ก',
  tablet: 'แท็บเล็ต',
  multi: 'ใช้หลายอุปกรณ์',
};

export const EXPERIENCE_LABELS: Record<ExperienceKey, string> = {
  none: 'ยังไม่เคยใช้ AI มาก่อน',
  some: 'เคยลองใช้มาบ้างแล้ว',
  regular: 'ใช้ AI เป็นประจำ',
};

export const PURPOSE_LABELS: Record<PurposeKey, string> = {
  study: 'การเรียน',
  work: 'การทำงาน',
  fun: 'ความบันเทิง',
  creative: 'งานสร้างสรรค์',
};

export const STYLE_LABELS: Record<StyleKey, string> = {
  short: 'อ่านสรุปสั้นๆ (กระชับ)',
  detail: 'อ่านแบบละเอียด (ครบทุกมิติ)',
  step: 'ดูขั้นตอนทีละสเต็ป',
};

export const PAID_LABELS: Record<PaidKey, string> = {
  free: 'ใช้ฟรีเท่านั้น',
  paid: 'จ่ายได้ถ้าคุ้มค่า',
};

export const CONCERN_LABELS: Record<ConcernKey, string> = {
  privacy: 'ความเป็นส่วนตัวของข้อมูล',
  hallucination: 'ข้อมูลผิดพลาด / เชื่อถือได้ไหม',
  job: 'AI จะมาแย่งงานไหม',
  none: 'ยังไม่กังวล พร้อมเรียนรู้เต็มที่',
};

export function countSurveyAnswered(draft: PartialSurveyAnswer): number {
  let count = 0;
  if (draft.interests.length > 0) count += 1;
  if (draft.device) count += 1;
  if (draft.experience) count += 1;
  if (draft.purpose) count += 1;
  if (draft.style) count += 1;
  if (draft.paid) count += 1;
  if (draft.concern) count += 1;
  return count;
}

export function getFirstUnansweredQuestion(draft: PartialSurveyAnswer): number | null {
  if (draft.interests.length === 0) return 1;
  if (!draft.device) return 2;
  if (!draft.experience) return 3;
  if (!draft.purpose) return 4;
  if (!draft.style) return 5;
  if (!draft.paid) return 6;
  if (!draft.concern) return 7;
  return null;
}

export function isSurveyComplete(draft: PartialSurveyAnswer): draft is SurveyAnswer {
  return getFirstUnansweredQuestion(draft) === null;
}

export function parseSurveyJson(raw: string | null): SurveyAnswer | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SurveyAnswer>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!Array.isArray(parsed.interests) || parsed.interests.length === 0) return null;
    const validInterests = parsed.interests.filter((x): x is InterestKey =>
      VALID_INTERESTS.includes(x as InterestKey)
    );
    if (validInterests.length === 0) return null;
    if (!VALID_DEVICES.includes(parsed.device as DeviceKey)) return null;
    if (!VALID_EXPERIENCES.includes(parsed.experience as ExperienceKey)) return null;
    if (!VALID_PURPOSES.includes(parsed.purpose as PurposeKey)) return null;
    if (!VALID_STYLES.includes(parsed.style as StyleKey)) return null;
    if (!VALID_PAIDS.includes(parsed.paid as PaidKey)) return null;
    if (!VALID_CONCERNS.includes(parsed.concern as ConcernKey)) return null;

    return {
      interests: validInterests,
      device: parsed.device as DeviceKey,
      experience: parsed.experience as ExperienceKey,
      purpose: parsed.purpose as PurposeKey,
      style: parsed.style as StyleKey,
      paid: parsed.paid as PaidKey,
      concern: parsed.concern as ConcernKey,
    };
  } catch {
    return null;
  }
}

export function formatProfileSummary(survey: SurveyAnswer): {
  interestsText: string;
  deviceText: string;
  experienceText: string;
  purposeText: string;
  styleText: string;
  paidText: string;
  concernText: string;
} {
  return {
    interestsText: survey.interests.map((k) => INTEREST_LABELS[k]).join(', '),
    deviceText: DEVICE_LABELS[survey.device],
    experienceText: EXPERIENCE_LABELS[survey.experience],
    purposeText: PURPOSE_LABELS[survey.purpose],
    styleText: STYLE_LABELS[survey.style],
    paidText: PAID_LABELS[survey.paid],
    concernText: CONCERN_LABELS[survey.concern],
  };
}

export function filterAndSortTools(tools: ToolItem[], survey: SurveyAnswer): {
  recommended: ToolItem[];
  others: ToolItem[];
  hiddenPaidCount: number;
} {
  const afterPaidFilter = survey.paid === 'free' ? tools.filter((t) => t.isFree) : tools;
  const hiddenPaidCount = tools.length - afterPaidFilter.length;

  const recommended: ToolItem[] = [];
  const others: ToolItem[] = [];

  for (const tool of afterPaidFilter) {
    const matchesInterest = tool.categories.some((cat) => survey.interests.includes(cat));
    if (matchesInterest) {
      recommended.push(tool);
    } else {
      others.push(tool);
    }
  }

  return {recommended, others, hiddenPaidCount};
}

export function getDeviceGuidanceMode(device: DeviceKey): 'mobile' | 'pc' | 'both' {
  if (device === 'mobile' || device === 'tablet') return 'mobile';
  if (device === 'pc') return 'pc';
  return 'both';
}

export interface ConcernAdvice {
  title: string;
  summary: string;
  tips: string[];
}

export function getConcernAdvice(concern: ConcernKey): ConcernAdvice {
  switch (concern) {
    case 'privacy':
      return {
        title: 'คำแนะนำสำหรับผู้ที่กังวลเรื่องความเป็นส่วนตัว',
        summary: 'ข้อมูลที่พิมพ์คุยกับ AI อาจถูกนำไปปรับปรุงระบบได้หากไม่ตั้งค่าให้เหมาะสม น้องหมีมีวิธีป้องกันง่ายๆ มาฝาก:',
        tips: [
          'ห้ามพิมพ์เลขบัตรประชาชน รหัสผ่าน เบอร์โทร หรือข้อมูลลับของบริษัทลงในแชต AI',
          'ปิดการเก็บประวัติฝึกโมเดล (Chat History & Training) ในหน้า Settings ของแต่ละแอป หรือใช้โหมด Temporary Chat',
          'หากต้องสรุปเอกสารที่มีชื่อคน ให้ลบหรือแทนที่ชื่อจริงด้วยนามสมมติก่อนส่งให้ AI',
        ],
      };
    case 'hallucination':
      return {
        title: 'คำแนะนำสำหรับผู้ที่กังวลเรื่องข้อมูลผิดพลาด (Hallucination)',
        summary: 'AI เก่งเรื่องเรียบเรียงภาษา แต่บางครั้งอาจแต่งคำตอบขึ้นมาเองอย่างมั่นใจได้ ควรใช้วิธีตรวจทานดังนี้:',
        tips: [
          'ใช้ AI ที่แนบแหล่งอ้างอิงได้จริง เช่น Perplexity หรือ Google Gemini แล้วกดเช็กลิงก์ต้นทางเสมอ',
          'สำหรับเรื่องสำคัญ เช่น การแพทย์ กฎหมาย หรือการเงิน ให้ตรวจสอบซ้ำกับเว็บไซต์ทางการหรือผู้เชี่ยวชาญ',
          'สั่ง AI เพิ่มท้าย Prompt ว่า "หากไม่แน่ใจหรือไม่มีข้อมูล ให้ตอบว่าไม่ทราบ ห้ามเดา"',
        ],
      };
    case 'job':
      return {
        title: 'คำแนะนำสำหรับผู้ที่กังวลเรื่อง AI กับอาชีพในอนาคต',
        summary: 'AI ไม่ได้มาแทนที่คนทั้งหมด แต่คนที่ใช้ AI เป็นจะทำงานได้เร็วและมีคุณภาพกว่าคนที่ไม่ใช้เลย:',
        tips: [
          'ให้ AI ช่วยทำงานซ้ำๆ (เช่น ร่างอีเมล สรุปรายงาน) เพื่อให้เรามีเวลาคิดวิเคราะห์และสื่อสารกับคนมากขึ้น',
          'ฝึกทักษะที่ AI ทำแทนไม่ได้ เช่น การตั้งโจทย์ การตัดสินใจเชิงจริยธรรม และความคิดสร้างสรรค์จากประสบการณ์จริง',
          'เริ่มจากนำ AI มาเป็นผู้ช่วยในสายงานหรือการเรียนของตัวเองวันละ 10 นาที เพื่อสร้างความคุ้นเคย',
        ],
      };
    case 'none':
      return {
        title: 'พร้อมเรียนรู้เต็มที่! แต่อย่าลืมใช้ AI อย่างมีสติและปลอดภัยนะ',
        summary: 'การเปิดใจลองใช้ AI เป็นจุดเริ่มต้นที่ดีมาก น้องหมีขอฝากหลักสำคัญ 3 ข้อติดตัวไว้:',
        tips: [
          'ตรวจสอบความถูกต้องของข้อมูลจาก AI เสมอก่อนนำไปใช้จริงหรือส่งงาน',
          'รักษาข้อมูลส่วนตัวของตัวเองและผู้อื่น ไม่นำไปกรอกในแชตบอทสาธารณะ',
          'บอกที่มาอย่างโปร่งใสเมื่อใช้ AI ช่วยสร้างผลงานหรือทำการบ้าน',
        ],
      };
  }
}

export function getStyleIntroNote(style: StyleKey): string {
  if (style === 'short') {
    return 'โหมดอ่านสรุปสั้นๆ: น้องหมีจัดเนื้อหาเป็นข้อกระชับ อ่านจบไวในไม่กี่นาที';
  }
  if (style === 'step') {
    return 'โหมดทีละสเต็ป: น้องหมีเรียงเนื้อหาเป็นลำดับขั้น 1-2-3 ตามได้ง่ายมาก';
  }
  return 'โหมดอ่านละเอียด: น้องหมีแสดงคำอธิบายครบถ้วนพร้อมตัวอย่างประกอบทุกหัวข้อ';
}

export function calculateReadProgress(readIds: number[], totalChapters: number): {
  count: number;
  total: number;
  percent: number;
} {
  const uniqueValid = new Set(readIds.filter((id) => id >= 1 && id <= totalChapters));
  const count = uniqueValid.size;
  const percent = totalChapters > 0 ? Math.round((count / totalChapters) * 100) : 0;
  return {count, total: totalChapters, percent};
}
