import { Languages } from 'lucide-react';
import { LanguageMode } from '../types/quiz';

interface LanguageSwitcherProps {
  value: LanguageMode;
  onChange: (mode: LanguageMode) => void;
  compact?: boolean;
}

const OPTIONS: { id: LanguageMode; label: string; title: string }[] = [
  { id: 'en', label: 'EN', title: 'English' },
  { id: 'ru', label: 'RU', title: 'Русский язык' },
  { id: 'bilingual', label: 'EN+RU', title: 'English + Русский' },
];

export function LanguageSwitcher({ value, onChange, compact = false }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center gap-0.5 rounded-xl border border-white/15 bg-slate-900/85 p-1"
    >
      {!compact && (
        <Languages className="ml-1.5 mr-1 h-3.5 w-3.5 text-blue-300 shrink-0" aria-hidden="true" />
      )}
      {OPTIONS.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            title={opt.title}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
