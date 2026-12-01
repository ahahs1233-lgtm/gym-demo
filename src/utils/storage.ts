import { JoinedMember, TrainerBooking } from '../types';

const MEMBERS_KEY = 'qowa_members_v1';
const ACTIVE_MEMBER_KEY = 'qowa_active_member_v1';
const BOOKED_CLASSES_KEY = 'qowa_booked_classes_v1';
const TRAINER_BOOKINGS_KEY = 'qowa_trainer_bookings_v1';

const SEED_MEMBERS: JoinedMember[] = [
  {
    id: 'seed-1',
    memberNumber: 'QW-482190',
    name: 'علي الحسيني',
    phone: '0770 412 8891',
    planId: 'quarterly',
    planName: 'خطة 3 أشهر',
    priceIQD: 90000,
    monthlyEquivalentIQD: 30000,
    joinedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'seed-2',
    memberNumber: 'QW-739014',
    name: 'زهراء الكعبي',
    phone: '0781 904 2215',
    planId: 'yearly',
    planName: 'الخطة السنوية',
    priceIQD: 300000,
    monthlyEquivalentIQD: 25000,
    joinedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'seed-3',
    memberNumber: 'QW-519204',
    name: 'كرار الموصلي',
    phone: '0772 650 3174',
    planId: 'monthly',
    planName: 'الخطة الشهرية',
    priceIQD: 35000,
    monthlyEquivalentIQD: 35000,
    joinedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
];

export function loadMembers(): JoinedMember[] {
  try {
    const raw = localStorage.getItem(MEMBERS_KEY);
    if (!raw) {
      localStorage.setItem(MEMBERS_KEY, JSON.stringify(SEED_MEMBERS));
      return SEED_MEMBERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_MEMBERS;
  } catch {
    return SEED_MEMBERS;
  }
}

export function saveNewMember(member: JoinedMember): JoinedMember[] {
  const existing = loadMembers();
  const updated = [member, ...existing];
  try {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(updated));
    localStorage.setItem(ACTIVE_MEMBER_KEY, JSON.stringify(member));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function loadActiveMember(): JoinedMember | null {
  try {
    const raw = localStorage.getItem(ACTIVE_MEMBER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as JoinedMember;
  } catch {
    return null;
  }
}

export function loadBookedClasses(): string[] {
  try {
    const raw = localStorage.getItem(BOOKED_CLASSES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleBookedClass(classId: string): string[] {
  const current = loadBookedClasses();
  const exists = current.includes(classId);
  const updated = exists ? current.filter((id) => id !== classId) : [...current, classId];
  try {
    localStorage.setItem(BOOKED_CLASSES_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function loadTrainerBookings(): TrainerBooking[] {
  try {
    const raw = localStorage.getItem(TRAINER_BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addTrainerBooking(booking: TrainerBooking): TrainerBooking[] {
  const current = loadTrainerBookings();
  const updated = [booking, ...current];
  try {
    localStorage.setItem(TRAINER_BOOKINGS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function resetDemoMembers(): JoinedMember[] {
  try {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(SEED_MEMBERS));
    localStorage.removeItem(ACTIVE_MEMBER_KEY);
  } catch {
    // Ignore
  }
  return SEED_MEMBERS;
}
