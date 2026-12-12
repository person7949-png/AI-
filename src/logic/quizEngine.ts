import type {QuizQuestion, QuizScoreRecord} from './types';

export interface GradedQuestion {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface QuizTier {
  title: string;
  badge: string;
  pose: 'celebrate' | 'thumb' | 'comfort';
  message: string;
}

export interface QuizGradeResult {
  score: number;
  total: number;
  tier: QuizTier;
  details: GradedQuestion[];
}

export function shuffleQuestions(questions: QuizQuestion[], rng: () => number = Math.random): QuizQuestion[] {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export function findFirstUnansweredQuizIndex(
  questions: QuizQuestion[],
  answers: Record<number, number>
): number | null {
  for (let i = 0; i < questions.length; i++) {
    const qId = questions[i].id;
    if (answers[qId] === undefined) {
      return i;
    }
  }
  return null;
}

export function getQuizTier(score: number): QuizTier {
  if (score >= 13) {
    return {
      title: 'หมีอัจฉริยะ 🏆',
      badge: 'คะแนนระดับยอดเยี่ยม',
      pose: 'celebrate',
      message: 'สุดยอดเลย! คุณเข้าใจพื้นฐาน AI ได้อย่างแม่นยำ พร้อมนำไปใช้จริงอย่างปลอดภัยแล้ว',
    };
  }
  if (score >= 9) {
    return {
      title: 'หมีขยัน ⭐',
      badge: 'คะแนนระดับดี',
      pose: 'thumb',
      message: 'เก่งมาก! คุณเข้าใจภาพรวมของ AI ดีแล้ว ลองทบทวนข้อที่พลาดอีกนิดจะเป๊ะเลย',
    };
  }
  return {
    title: 'ลองอ่านอีกนิดนะ 🐻',
    badge: 'กำลังเริ่มต้นเรียนรู้',
    pose: 'comfort',
    message: 'ไม่เป็นไรนะ! ลองกลับไปอ่านสรุปกับน้องหมีอีกรอบ แล้วกลับมาทำใหม่ได้เสมอเลย',
  };
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: Record<number, number>
): QuizGradeResult {
  let score = 0;
  const details: GradedQuestion[] = questions.map((question) => {
    const selectedIndex = answers[question.id] ?? -1;
    const isCorrect = selectedIndex === question.answer;
    if (isCorrect) score += 1;
    return {
      question,
      selectedIndex,
      isCorrect,
    };
  });

  return {
    score,
    total: questions.length,
    tier: getQuizTier(score),
    details,
  };
}

export function buildScoreRecord(result: QuizGradeResult): QuizScoreRecord {
  return {
    score: result.score,
    total: result.total,
    tierTitle: result.tier.title,
    dateIso: new Date().toISOString(),
  };
}
