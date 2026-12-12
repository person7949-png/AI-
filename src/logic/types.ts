export type InterestKey = 'chat' | 'image' | 'video' | 'study' | 'code';
export type DeviceKey = 'mobile' | 'pc' | 'tablet' | 'multi';
export type ExperienceKey = 'none' | 'some' | 'regular';
export type PurposeKey = 'study' | 'work' | 'fun' | 'creative';
export type StyleKey = 'short' | 'detail' | 'step';
export type PaidKey = 'free' | 'paid';
export type ConcernKey = 'privacy' | 'hallucination' | 'job' | 'none';

export interface SurveyAnswer {
  interests: InterestKey[];
  device: DeviceKey;
  experience: ExperienceKey;
  purpose: PurposeKey;
  style: StyleKey;
  paid: PaidKey;
  concern: ConcernKey;
}

export interface PartialSurveyAnswer {
  interests: InterestKey[];
  device?: DeviceKey;
  experience?: ExperienceKey;
  purpose?: PurposeKey;
  style?: StyleKey;
  paid?: PaidKey;
  concern?: ConcernKey;
}

export type BearPose =
  | 'wave'
  | 'sign'
  | 'book'
  | 'point'
  | 'thumb'
  | 'cheer'
  | 'think'
  | 'celebrate'
  | 'comfort';

export interface ToolItem {
  id: string;
  name: string;
  iconText: string;
  categories: InterestKey[];
  isFree: boolean;
  priceLabel: string;
  summary: string;
  canDo: string;
  platforms: string;
  mobileSteps: string[];
  pcSteps: string[];
  promptExample: string;
  pros: string;
  caution: string;
  url: string;
}

export interface QuizQuestion {
  id: number;
  q: string;
  choices: string[];
  answer: number;
  explain: string;
}

export interface QuizScoreRecord {
  score: number;
  total: number;
  tierTitle: string;
  dateIso: string;
}
