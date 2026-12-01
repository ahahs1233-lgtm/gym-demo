export type TabId = 'home' | 'memberships' | 'trainers' | 'schedule' | 'bmi';

export interface GymClass {
  id: string;
  title: string;
  category: string;
  duration: string;
  intensity: string;
  calories: number;
  imageId: string;
  description: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  sessionsCount: number;
  bio: string;
  imageId: string;
}

export interface ScheduleSession {
  id: string;
  day: WeekDay;
  title: string;
  time: string;
  trainerName: string;
  spotsLeft: number;
  totalSpots: number;
  isFull: boolean;
}

export type WeekDay =
  | 'السبت'
  | 'الأحد'
  | 'الإثنين'
  | 'الثلاثاء'
  | 'الأربعاء'
  | 'الخميس'
  | 'الجمعة';

export interface MembershipPlan {
  id: 'monthly' | 'quarterly' | 'yearly';
  name: string;
  durationLabel: string;
  priceIQD: number;
  monthlyEquivalentIQD: number;
  popular?: boolean;
  tagline: string;
  imageId: string;
  features: string[];
  backPerks: string[];
}

export interface Transformation {
  id: string;
  memberName: string;
  resultSummary: string;
  timeframe: string;
  beforeImageId: string;
  afterImageId: string;
  program: string;
}

export interface MemberReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  imageId: string;
}

export interface JoinedMember {
  id: string;
  memberNumber: string;
  name: string;
  phone: string;
  planId: MembershipPlan['id'];
  planName: string;
  priceIQD: number;
  monthlyEquivalentIQD: number;
  joinedAt: string;
}

export interface TrainerBooking {
  id: string;
  trainerId: string;
  trainerName: string;
  specialty: string;
  bookedAt: string;
}
