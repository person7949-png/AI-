export interface SurveyOption {
  value: string;
  label: string;
  hint?: string;
}

export interface SurveyQuestion {
  number: number;
  key: 'interests' | 'device' | 'experience' | 'purpose' | 'style' | 'paid' | 'concern';
  question: string;
  type: 'checkbox' | 'radio';
  helper: string;
  options: SurveyOption[];
}

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    number: 1,
    key: 'interests',
    question: 'คุณสนใจ AI ด้านไหนมากที่สุด',
    type: 'checkbox',
    helper: 'เลือกได้มากกว่า 1 ข้อ เพื่อให้น้องหมีคัดเครื่องมือ AI ที่ตรงใจให้คุณ',
    options: [
      {value: 'chat', label: 'AI สร้างข้อความ / แชตบอท'},
      {value: 'image', label: 'AI สร้างภาพ'},
      {value: 'video', label: 'AI สร้างวิดีโอ / เสียง'},
      {value: 'study', label: 'AI ช่วยเรียน / ช่วยทำงาน'},
      {value: 'code', label: 'AI เขียนโปรแกรม'},
    ],
  },
  {
    number: 2,
    key: 'device',
    question: 'คุณใช้อุปกรณ์อะไรเป็นหลัก',
    type: 'radio',
    helper: 'เลือก 1 ข้อ เพื่อให้วิธีใช้งานเครื่องมือ AI ตรงกับอุปกรณ์ที่คุณถืออยู่',
    options: [
      {value: 'mobile', label: 'มือถือ'},
      {value: 'pc', label: 'คอมพิวเตอร์ / โน้ตบุ๊ก'},
      {value: 'tablet', label: 'แท็บเล็ต'},
      {value: 'multi', label: 'ใช้หลายอย่างสลับกัน'},
    ],
  },
  {
    number: 3,
    key: 'experience',
    question: 'คุณเคยใช้ AI มาก่อนหรือไม่',
    type: 'radio',
    helper: 'เลือก 1 ข้อ หากยังไม่เคย น้องหมีจะเตรียมคู่มือเริ่มต้นสำหรับมือใหม่ไว้ให้ด้วย',
    options: [
      {value: 'none', label: 'ไม่เคยใช้เลย'},
      {value: 'some', label: 'เคยใช้บ้างเล็กน้อย'},
      {value: 'regular', label: 'ใช้เป็นประจำ'},
    ],
  },
  {
    number: 4,
    key: 'purpose',
    question: 'คุณอยากใช้ AI เพื่ออะไรเป็นหลัก',
    type: 'radio',
    helper: 'เลือก 1 ข้อ เพื่อปรับตัวอย่างการใช้งานให้ตรงกับเป้าหมายของคุณ',
    options: [
      {value: 'study', label: 'การเรียน'},
      {value: 'work', label: 'การทำงาน'},
      {value: 'fun', label: 'ความบันเทิง'},
      {value: 'creative', label: 'งานสร้างสรรค์'},
    ],
  },
  {
    number: 5,
    key: 'style',
    question: 'คุณชอบเรียนรู้แบบไหน',
    type: 'radio',
    helper: 'เลือก 1 ข้อ น้องหมีจะปรับรูปแบบการจัดหน้าบทเรียนให้ถูกใจคุณ',
    options: [
      {value: 'short', label: 'อ่านสรุปสั้นๆ'},
      {value: 'detail', label: 'อ่านละเอียด'},
      {value: 'step', label: 'ดูขั้นตอนทีละสเต็ป'},
    ],
  },
  {
    number: 6,
    key: 'paid',
    question: 'คุณยอมจ่ายเงินเพื่อใช้ AI หรือไม่',
    type: 'radio',
    helper: 'เลือก 1 ข้อ ถ้าเลือกใช้ฟรีเท่านั้น น้องหมีจะซ่อนเครื่องมือที่ต้องจ่ายเงินให้ทันที',
    options: [
      {value: 'free', label: 'ใช้ฟรีเท่านั้น'},
      {value: 'paid', label: 'จ่ายได้ถ้าคุ้ม'},
    ],
  },
  {
    number: 7,
    key: 'concern',
    question: 'สิ่งที่คุณกังวลเกี่ยวกับ AI มากที่สุดคืออะไร',
    type: 'radio',
    helper: 'เลือก 1 ข้อ น้องหมีจะเตรียมคำแนะนำเฉพาะประเด็นนี้ไว้ในบทจริยธรรม',
    options: [
      {value: 'privacy', label: 'ความเป็นส่วนตัว'},
      {value: 'hallucination', label: 'ข้อมูลผิดพลาด'},
      {value: 'job', label: 'กลัวตกงาน / แย่งงาน'},
      {value: 'none', label: 'ไม่กังวลเลย'},
    ],
  },
];
