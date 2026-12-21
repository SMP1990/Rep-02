import React from 'react';
import { Eye } from 'lucide-react';

interface Props {
  readOnly: boolean;
  className?: string;
  /** Leave the message out when the screen already shows it once. */
  quiet?: boolean;
  children: React.ReactNode;
}

/**
 * Lets a "view only" account see a form without changing it: a disabled
 * fieldset switches off every field and button inside. The server refuses the
 * save as well; this only makes it clear on screen.
 */
export const ReadOnlyArea: React.FC<Props> = ({ readOnly, className = '', quiet, children }) => (
  <>
    {readOnly && !quiet && (
      <p role="note" className="flex items-center gap-2 mb-5 px-4 py-3 rounded-xl text-xs border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-[#2e2440] dark:text-white">
        <Eye className="w-4 h-4 shrink-0" />
        <span><b>View only.</b> You can look at this page but not change it. Ask the Master Admin if you need to.</span>
      </p>
    )}
    <fieldset disabled={readOnly} className={`min-w-0 ${readOnly ? '[&_button]:opacity-50 [&_button]:cursor-not-allowed [&_input]:cursor-not-allowed' : ''} ${className}`}>
      {children}
    </fieldset>
  </>
);
