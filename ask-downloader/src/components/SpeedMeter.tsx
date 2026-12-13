import React, { useEffect, useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

interface SpeedMeterProps {
  speedBytesPerSec: number;
  bytesLoaded: number;
  totalBytes: number;
  etaSeconds: number | null;
  status: 'idle' | 'connecting' | 'downloading' | 'assembling' | 'completed' | 'error';
  isAudio?: boolean;
}

/**
 * Compact, one-line speed meter (owner/client request 2026-12-13): a small
 * dial, the speed number beside it, peak and average small on the right.
 * Was ~229 px (desktop) / ~317 px (phone) tall with a big dial, a header,
 * a speed badge, an "intensity" bar and a live sparkline.
 */
export const SpeedMeter: React.FC<SpeedMeterProps> = ({
  speedBytesPerSec,
  status,
}) => {
  const { t } = useLanguage();
  const [peakSpeedMBps, setPeakSpeedMBps] = useState<number>(0);
  const [speedHistory, setSpeedHistory] = useState<number[]>([]);

  // Current speed in MegaBytes per second (MB/s)
  const currentSpeedMBps = useMemo(() => {
    if (!speedBytesPerSec || speedBytesPerSec <= 0 || status === 'connecting') {
      return 0;
    }
    return speedBytesPerSec / (1024 * 1024);
  }, [speedBytesPerSec, status]);

  const currentSpeedKBps = useMemo(() => {
    if (!speedBytesPerSec || speedBytesPerSec <= 0) return 0;
    return speedBytesPerSec / 1024;
  }, [speedBytesPerSec]);

  // Track peak speed and recent speeds (for the average)
  useEffect(() => {
    if (status === 'connecting' || status === 'idle') {
      setPeakSpeedMBps(0);
      setSpeedHistory([]);
      return;
    }
    if (currentSpeedMBps > 0) {
      setPeakSpeedMBps((prev) => Math.max(prev, currentSpeedMBps));
      setSpeedHistory((prev) => {
        const next = [...prev, currentSpeedMBps];
        return next.length > 14 ? next.slice(next.length - 14) : next;
      });
    }
  }, [currentSpeedMBps, status]);

  // Dial scale adjusts to the user's bandwidth
  const maxScale = useMemo(() => {
    const highest = Math.max(peakSpeedMBps, currentSpeedMBps);
    if (highest <= 3) return 5;
    if (highest <= 8) return 10;
    if (highest <= 18) return 20;
    if (highest <= 35) return 40;
    return Math.ceil(highest / 20) * 20;
  }, [peakSpeedMBps, currentSpeedMBps]);

  const speedRatio = Math.min(1, Math.max(0, currentSpeedMBps / maxScale));
  // Needle from -90° (0) to +90° (maxScale)
  const needleAngle = -90 + speedRatio * 180;

  const averageSpeedMBps = useMemo(() => {
    if (speedHistory.length === 0) return 0;
    return speedHistory.reduce((acc, val) => acc + val, 0) / speedHistory.length;
  }, [speedHistory]);

  const mbps = t.speedMeter?.mbps || 'MB/s';

  return (
    <div
      id="visual-speed-meter"
      className="flex items-center gap-3 rounded-xl px-3 py-2 border border-slate-200/90 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/60"
    >
      {/* Small semicircular dial */}
      <svg viewBox="0 0 120 70" className="w-16 h-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="speedMeterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="45%" stopColor="#06b6d4" />
            <stop offset="80%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path d="M 15 65 A 45 45 0 0 1 105 65" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
        <path
          d="M 15 65 A 45 45 0 0 1 105 65"
          fill="none"
          stroke="url(#speedMeterGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="141.37"
          strokeDashoffset={141.37 * (1 - speedRatio)}
          className="transition-all duration-300 ease-out"
        />
        <g transform={`rotate(${needleAngle} 60 65)`}>
          <line x1="60" y1="65" x2="60" y2="26" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle cx="60" cy="65" r="7" fill="#0f172a" stroke="#fff" strokeWidth="2" />
      </svg>

      {/* Speed number */}
      <div className="flex items-baseline gap-1 min-w-0" dir="ltr">
        <span id="download-speed-value" className="font-mono text-xl font-black tracking-tight text-slate-900 dark:text-white">
          {currentSpeedMBps.toFixed(2)}
        </span>
        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">{mbps}</span>
        {status === 'downloading' && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping self-center" />
        )}
      </div>

      {/* Peak / average, small */}
      <div className="ms-auto text-end text-[10px] leading-tight text-slate-500 dark:text-slate-400 shrink-0">
        <div>
          {t.speedMeter?.peak || 'Peak'}:{' '}
          <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
            {peakSpeedMBps > 0 ? peakSpeedMBps.toFixed(1) : '--'}
          </span>
        </div>
        <div>
          {t.speedMeter?.average || 'Average'}:{' '}
          <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
            {averageSpeedMBps > 0 ? averageSpeedMBps.toFixed(1) : '--'}
          </span>
        </div>
        {currentSpeedMBps > 0 && currentSpeedMBps < 1.0 && (
          <div dir="ltr">~{Math.round(currentSpeedKBps)} KB/s</div>
        )}
      </div>
    </div>
  );
};
