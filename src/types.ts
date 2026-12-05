export type AppLanguage = 'ar' | 'en';

export type ScreenId =
  | 'splash'            // 1
  | 'language'          // 2
  | 'currency_setup'
  | 'onboarding'        // 3
  | 'persona'           // 4
  | 'income_setup'      // 5
  | 'commitments_setup' // 6
  | 'dashboard'         // 7
  | 'boxes'             // 8
  | 'add_expense'       // 9
  | 'history'           // 10
  | 'daily_limit'       // 11
  | 'leakage'           // 12
  | 'upcoming'          // 13
  | 'installments'      // 14
  | 'family'            // 15
  | 'reports'           // 16
  | 'goals'             // 17
  | 'settings'          // 18
  | 'premium'           // 19
  | 'splits'            // 20 — Phase 2: social bill splitting
  | 'open_banking'      // 21 — Phase 3: bank linking (demo preview)
  | 'income';           // 22 — «الدخل» (lab): main income + other income

export interface Transaction {
  id: string;
  titleEn: string;
  titleAr: string;
  categoryEn: string;
  categoryAr: string;
  boxId?: string;
  amount: number;
  type: 'income' | 'expense';
  date: string; // e.g. "2026-07-15"
  icon: string;
  note?: string;
  // Item «دخل آخر» (lab): money that came in besides the salary (a withdrawal
  // from savings, a loan, an investment return, a bonus…). Optional, so old
  // data and old backups keep working untouched. Only transactions carrying
  // incomeSource === 'other' are added to the month's pool.
  incomeSource?: 'other';
  incomeType?: OtherIncomeType;
  /** set when this income is a withdrawal from a savings goal (the goal's balance was lowered by the same amount) */
  goalId?: string;
}

export type OtherIncomeType = 'savings' | 'loan' | 'investment' | 'bonus' | 'other';

export interface SavingBox {
  id: string;
  titleEn: string;
  titleAr: string;
  limit: number;
  spent: number;
  color: string;
  icon: string;
}

export interface FinancialGoal {
  id: string;
  titleEn: string;
  titleAr: string;
  target: number;
  current: number;
  color: string;
}

export interface Commitment {
  id: string;
  titleEn: string;
  titleAr: string;
  amount: number;
  dueDate: string; // Day of month or date
  paid: boolean;
  category: string;
  active?: boolean;
  isExample?: boolean;
  linkedTxId?: string; // id of the transaction auto-created when this commitment was marked paid
  // Item 2d (lab): an unpaid commitment is never silently reset at the start
  // of a new salary cycle. Its unpaid payment is carried over (and stays
  // reserved from the salary) until it is paid or dismissed. All optional,
  // so saved data and old backups stay valid (no migration).
  carried?: CarriedCommitment[];
  paidCarried?: PaidCarriedCommitment[];          // last 6 late payments recorded as paid (undo)
  dismissedCarried?: DismissedCarriedCommitment[]; // last 6 late payments marked "no longer due" (restore)
  cycleKey?: string; // salary-cycle key this record's paid flag refers to (makes the roll idempotent)
}

export interface CarriedCommitment {
  id: string;
  cycleKey: string;      // cycle the payment belonged to
  dueDate: string;       // ISO yyyy-mm-dd, the original due date
  amount: number;        // amount on the day it was carried (later edits don't change it)
  extendedTo?: string;   // ISO yyyy-mm-dd
  note?: string;
}
export interface PaidCarriedCommitment {
  carried: CarriedCommitment;
  txId: string;
  paidOn: string;        // ISO yyyy-mm-dd the payment was recorded
}
export interface DismissedCarriedCommitment {
  carried: CarriedCommitment;
  dismissedOn: string;   // ISO yyyy-mm-dd
}

export function formatMoney(amount: number, lang: 'ar' | 'en'): string {
  const rounded = Number(amount.toFixed(2));
  const formatted = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(2);
  return lang === 'ar' ? `${formatted} ريال` : `${formatted} SAR`;
}


export interface Installment {
  id: string;
  titleEn: string;
  titleAr: string;
  total: number;
  paidAmount: number;
  remainingPayments: number;
  totalPayments: number;
  monthlyPayment: number;
  paidThisCycle?: boolean;
  linkedTxId?: string;
  // Phase 1 — BNPL Guardian: which pay-later provider this plan is with,
  // e.g. 'tabby' | 'tamara' | 'klarna' | 'afterpay' | 'other'. Optional so
  // existing saved installments (pre-Phase 1) remain valid without migration.
  providerId?: string;
  // Item 1 (lab): payment day of month, same format as Commitment.dueDate
  // (e.g. "29"). Required by the add/edit form; optional in the type so
  // installments saved before this field existed stay valid (no migration).
  dueDate?: string;
  // Item 2 (lab): nothing vanishes. Payments from earlier cycles that were
  // not recorded stay here until paid. Optional (no migration).
  carried?: CarriedPayment[];
  // Item 2 (lab): the current cycle's payment was extended to this date
  // (ISO yyyy-mm-dd) with an optional note. Cleared when paid or rolled.
  extendedTo?: string;
  extendNote?: string;
  // Item 2c (lab): last 6 late payments recorded as paid, for undo.
  paidCarried?: PaidCarriedRecord[];
  // Item 3 (lab): last 6 late payments marked "no longer due" (paid outside
  // the app). They count as paid in the plan but create no transaction.
  dismissedCarried?: DismissedCarriedRecord[];
  // Item 2 (lab): the salary-cycle key this record's paidThisCycle refers
  // to. Makes the start-of-cycle roll idempotent (opening twice in the same
  // cycle never adds a second overdue payment).
  cycleKey?: string;
}

export interface CarriedPayment {
  id: string;
  cycleKey: string;      // cycle the payment belonged to
  dueDate: string;       // ISO yyyy-mm-dd, the original due date
  extendedTo?: string;   // ISO yyyy-mm-dd
  note?: string;
}

// Item 2c (lab): a late (carried) payment that was recorded as paid. Kept so
// the payment can be undone: the original carried payment, the transaction
// created for it, and the exact amounts applied.
export interface PaidCarriedRecord {
  carried: CarriedPayment;
  txId: string;
  paidOn: string;        // ISO yyyy-mm-dd the payment was recorded
  amount: number;        // monthlyPayment at the time (= transaction amount)
  total: number;         // plan total at the time (guards against edits)
  applied: number;       // how much paidAmount actually increased
}

// Item 3 (lab): a late (carried) installment payment marked "no longer due".
// Same exact amounts as PaidCarriedRecord so it can be restored, no txId.
export interface DismissedCarriedRecord {
  carried: CarriedPayment;
  dismissedOn: string;   // ISO yyyy-mm-dd
  amount: number;        // monthlyPayment at the time
  total: number;         // plan total at the time (guards against edits)
  applied: number;       // how much paidAmount actually increased
}

export interface FamilyMember {
  id: string;
  nameEn: string;
  nameAr: string;
  spent: number;
  relationEn: string;
  relationAr: string;
  color: string;
}

// Phase 2 — Social bill splitting. A BillSplit records a bill the app's user
// PAID IN FULL, then divides among other people (tracked FamilyMembers or
// ad-hoc names — friends who don't use the app at all). Each participant
// owes their share back to the user; marking one "settled" logs it as real
// income once the money actually changes hands.
export interface SplitParticipant {
  id: string;
  nameAr: string;
  nameEn: string;
  amountOwed: number;
  settled: boolean;
  linkedTxId?: string;      // the income transaction created when settled
  familyMemberId?: string;  // optional link to an existing tracked family member
}

export interface BillSplit {
  id: string;
  titleAr: string;
  titleEn: string;
  totalAmount: number;      // full bill amount the user paid
  date: string;
  participants: SplitParticipant[]; // everyone who owes a share EXCEPT the user
  note?: string;
}

// Phase 3 — Open banking + kids card, DEMO PREVIEW ONLY.
//
// Real account linking requires partnering with a SAMA-licensed Open
// Banking enabler (e.g. Lean Technologies or Tarabut Gateway — both hold
// SAMA authorization today, so SafeSpend would integrate via their API
// rather than obtain its own banking license). Real card issuance requires
// a card-issuing-as-a-service partner (e.g. Paymentology, NymCard) plus a
// sponsor bank. Neither integration exists yet — everything below is a
// clearly-labeled, locally-simulated preview so the UX can be designed and
// tested now, with zero risk of implying a real bank connection exists.
// `demo: true` is a permanent, non-optional marker — every record created
// by this feature must carry it, and the UI must never hide it.
export interface LinkedBankAccount {
  id: string;
  labelAr: string;   // deliberately generic, e.g. "حساب تجريبي 1" — never a real bank name
  labelEn: string;
  last4: string;      // simulated digits only
  balance: number;    // simulated balance
  connectedAt: string;
  demo: true;
}

export interface KidsCard {
  id: string;
  familyMemberId: string;
  last4: string;       // simulated digits only
  spendingLimit: number;
  active: boolean;
  demo: true;
}

export interface FinancialPersona {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  icon: string;
}
