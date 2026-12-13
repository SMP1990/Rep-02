import React from 'react';
import { motion } from 'motion/react';
import { Video, Music, Instagram, Twitter, Pin, MessageSquare, AtSign, Tv, type LucideIcon } from 'lucide-react';
import { SocialPlatform } from '../types.ts';

/**
 * The 8 platform buttons under the home heading. One list, one button design.
 * Click opens the downloader for that platform; the chosen one is shown in colour.
 * Brand names stay in English in every language (site rule).
 * Phones keep the small pills; from sm up (desktop/tablet) each button is a bigger
 * tile with the icon in a soft round badge (the page puts them in a 4 + 4 grid).
 */
type Entry = { id: SocialPlatform; name: string; Icon: LucideIcon; on: string; off: string; icon: string; soft: string };

const PLATFORMS: Entry[] = [
  { id: 'facebook', name: 'Facebook', Icon: Video, on: 'bg-blue-600 ring-blue-400/50 shadow-blue-500/20', off: 'hover:bg-blue-50 dark:hover:bg-blue-950/40', icon: 'text-blue-500', soft: 'sm:bg-blue-50 sm:dark:bg-blue-950/50' },
  { id: 'tiktok', name: 'TikTok', Icon: Music, on: 'bg-teal-600 ring-teal-400/50 shadow-teal-500/20', off: 'hover:bg-teal-50 dark:hover:bg-teal-950/40', icon: 'text-teal-500', soft: 'sm:bg-teal-50 sm:dark:bg-teal-950/50' },
  { id: 'instagram', name: 'Instagram', Icon: Instagram, on: 'bg-pink-600 ring-pink-400/50 shadow-pink-500/20', off: 'hover:bg-pink-50 dark:hover:bg-pink-950/40', icon: 'text-pink-500', soft: 'sm:bg-pink-50 sm:dark:bg-pink-950/50' },
  { id: 'twitter', name: 'Twitter / X', Icon: Twitter, on: 'bg-sky-600 ring-sky-400/50 shadow-sky-500/20', off: 'hover:bg-sky-50 dark:hover:bg-sky-950/40', icon: 'text-sky-500', soft: 'sm:bg-sky-50 sm:dark:bg-sky-950/50' },
  { id: 'pinterest', name: 'Pinterest', Icon: Pin, on: 'bg-red-600 ring-red-400/50 shadow-red-500/20', off: 'hover:bg-red-50 dark:hover:bg-red-950/40', icon: 'text-red-500', soft: 'sm:bg-red-50 sm:dark:bg-red-950/50' },
  { id: 'reddit', name: 'Reddit', Icon: MessageSquare, on: 'bg-orange-600 ring-orange-400/50 shadow-orange-500/20', off: 'hover:bg-orange-50 dark:hover:bg-orange-950/40', icon: 'text-orange-500', soft: 'sm:bg-orange-50 sm:dark:bg-orange-950/50' },
  { id: 'threads', name: 'Threads', Icon: AtSign, on: 'bg-slate-900 ring-slate-500/50 shadow-slate-500/20', off: 'hover:bg-slate-100 dark:hover:bg-slate-800/40', icon: 'text-slate-700 dark:text-slate-300', soft: 'sm:bg-slate-100 sm:dark:bg-slate-800/60' },
  { id: 'dailymotion', name: 'Dailymotion', Icon: Tv, on: 'bg-violet-600 ring-violet-400/50 shadow-violet-500/20', off: 'hover:bg-violet-50 dark:hover:bg-violet-950/40', icon: 'text-violet-500', soft: 'sm:bg-violet-50 sm:dark:bg-violet-950/50' },
];

type Props = {
  active: SocialPlatform;
  onPick: (p: SocialPlatform) => void;
  /** Layout classes of the row (the page decides when it shows). */
  className: string;
};

export const PlatformButtons: React.FC<Props> = ({ active, onPick, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.35, duration: 0.4 }}
    className={className}
  >
    {PLATFORMS.map(({ id, name, Icon, on, off, icon, soft }) => {
      const isOn = active === id;
      return (
        <motion.button
          key={id}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onPick(id)}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer shadow-xs sm:justify-center sm:gap-2.5 sm:px-3 sm:py-2.5 sm:text-sm md:text-base lg:gap-3 lg:px-4 lg:py-2 lg:text-[17px] sm:rounded-2xl ${
            isOn
              ? `${on} text-white ring-2 shadow-md`
              : `bg-white dark:bg-[#181224] text-slate-700 dark:text-slate-200 border border-[#eae3ee] dark:border-[#2e1d4d] ${off}`
          }`}
        >
          <span className={`flex shrink-0 items-center justify-center sm:w-8 sm:h-8 lg:w-10 lg:h-10 sm:rounded-full ${isOn ? 'sm:bg-white/20' : soft}`}>
            <Icon className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${isOn ? 'text-white' : icon}`} />
          </span>
          <span>{name}</span>
        </motion.button>
      );
    })}
  </motion.div>
);
