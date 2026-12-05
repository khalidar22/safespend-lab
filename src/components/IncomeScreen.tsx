import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AppLanguage, ScreenId, Transaction } from '../types';
import { MainIncomeFields } from './MainIncomeFields';
import { OtherIncomeSection } from './OtherIncomeSection';

// «الدخل» (lab): one place for all income — the main income (source, amount,
// pay day) and, right under it, «دخل آخر». Reached from the dashboard's
// "remaining salary" card and from «المزيد». Not part of onboarding.

interface Props {
  lang: AppLanguage;
  currency: string;
  showBalances: boolean;
  userSalary: number;
  setUserSalary: (salary: number) => void;
  userIncomeSource: string;
  setUserIncomeSource: (src: string) => void;
  salaryDay: number;
  setSalaryDay: (day: number) => void;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  onBack: () => void;
}

export const IncomeScreen: React.FC<Props> = ({
  lang, currency, showBalances, userSalary, setUserSalary, userIncomeSource, setUserIncomeSource,
  salaryDay, setSalaryDay, transactions, setTransactions, onBack,
}) => {
  const isAr = lang === 'ar';
  return (
    <div className="flex flex-col h-full bg-[#030d0a] text-slate-100 p-5 overflow-y-auto pb-24" dir={isAr ? 'rtl' : 'ltr'} data-testid="income-screen">
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          aria-label={isAr ? 'رجوع' : 'Back'}
          data-testid="income-back"
          className="p-1.5 rounded-lg bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/30 min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {isAr ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
        <h2 className="text-base font-bold text-white">{isAr ? 'الدخل' : 'Income'}</h2>
      </div>

      <div className="flex flex-col gap-4">
        <MainIncomeFields
          lang={lang}
          userSalary={userSalary}
          setUserSalary={setUserSalary}
          userIncomeSource={userIncomeSource}
          setUserIncomeSource={setUserIncomeSource}
          salaryDay={salaryDay}
          setSalaryDay={setSalaryDay}
          emptyMeansZero={false}
        >
          <OtherIncomeSection
            lang={lang}
            currency={currency}
            showBalances={showBalances}
            salaryDay={salaryDay}
            transactions={transactions}
            setTransactions={setTransactions}
          />
        </MainIncomeFields>
      </div>
      <div className="h-24 shrink-0" />
    </div>
  );
};
