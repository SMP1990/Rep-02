import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { canOpenScreen } from '../config/adminAccess';
import { TopHeader } from './TopHeader';

/** Shows an admin screen only to an account that may open it. */
export const AdminScreenGate: React.FC<{ onOpenMobileMenu: () => void; children: React.ReactNode }> = ({ onOpenMobileMenu, children }) => {
  const { me, currentRoute } = useAdmin();
  if (me === undefined) return <p role="status" className="p-6 text-sm text-[#726c85] dark:text-[#b5a9cd]">Loading…</p>;
  if (canOpenScreen(currentRoute, me)) return <>{children}</>;
  return (
    <>
      <TopHeader title="No access" onOpenMobileMenu={onOpenMobileMenu} />
      <div className="max-w-xl mx-auto bg-white dark:bg-[#181224] rounded-2xl border border-[#eae3ee] dark:border-[#2e1d4d] p-8 text-center">
        <ShieldCheck className="w-8 h-8 text-[#6d46b8] mx-auto mb-2" />
        <p className="text-sm text-[#2e2440] dark:text-white">Your account cannot open this page. Ask the Master Admin if you need it.</p>
      </div>
    </>
  );
};
