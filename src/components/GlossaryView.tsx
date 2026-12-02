import { useState } from 'react';
import { BookOpen, Lightbulb, Play, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { GlossaryEntry, LanguageMode } from '../types/quiz';
import { getUiText } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface GlossaryViewProps {
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onStartQuiz: () => void;
}

const GROUPS: ('All' | GlossaryEntry['group'])[] = [
  'All',
  'AI & Prompting',
  'Web & Interface',
  'Backend & Data',
  'Workflow & Shipping',
];

export function GlossaryView({
  languageMode,
  onLanguageChange,
  onStartQuiz,
}: GlossaryViewProps) {
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState<'All' | GlossaryEntry['group']>('All');
  const [coverError, setCoverError] = useState(false);

  const t = getUiText(languageMode);
  const isRuPrimary = languageMode === 'ru';
  const showRuSubtitles = languageMode === 'bilingual';

  const normalized = search.trim().toLowerCase();
  const filtered = GLOSSARY_ENTRIES.filter((item) => {
    const matchesGroup = activeGroup === 'All' || item.group === activeGroup;
    const matchesSearch =
      !normalized ||
      item.term.toLowerCase().includes(normalized) ||
      item.termRu.toLowerCase().includes(normalized) ||
      item.definitionEn.toLowerCase().includes(normalized) ||
      item.definitionRu.toLowerCase().includes(normalized);
    return matchesGroup && matchesSearch;
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Glossary Header Split */}
      <section className="grid grid-cols-1 gap-6 rounded-3xl border border-white/12 bg-slate-950/75 p-6 sm:p-8 backdrop-blur-md lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-pink-300">{t.glossary.kicker}</p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
            {t.glossary.title}
          </h1>
          <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
            {t.glossary.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{t.glossary.testNow}</span>
            </button>

            <LanguageSwitcher value={languageMode} onChange={onLanguageChange} />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 lg:col-span-5 h-48 sm:h-56">
          {!coverError ? (
            <img
              src="/src/assets/images/glossary_deck_cover_1796241134383.jpg"
              alt="Floating Vibe Coding knowledge cards illustration"
              referrerPolicy="no-referrer"
              onError={() => setCoverError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-800/50 to-blue-900/60">
              <BookOpen className="h-14 w-14 text-blue-300" />
            </div>
          )}
        </div>
      </section>

      {/* Search + Category Filter Controls */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-950/70 p-1.5">
          {GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setActiveGroup(group)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeGroup === group
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.glossary.groups[group]}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.glossary.searchPlaceholder}
            aria-label={t.glossary.searchPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-slate-950/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Glossary Terms Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/60 p-10 text-center">
          <p className="text-sm text-slate-300">{t.glossary.emptySearch(search)}</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                <span className="text-pink-300 font-medium">{t.glossary.groups[entry.group]}</span>
                <span className="tabular-nums">#{String(entry.id).padStart(2, '0')}</span>
              </div>

              <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                {isRuPrimary ? entry.termRu : entry.term}
              </h2>
              {isRuPrimary && (
                <p className="mt-0.5 text-xs font-medium text-slate-400">{entry.term}</p>
              )}
              {showRuSubtitles && (
                <p className="mt-0.5 text-sm font-semibold text-blue-300">{entry.termRu}</p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {isRuPrimary ? entry.definitionRu : entry.definitionEn}
              </p>
              {showRuSubtitles && (
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-blue-200/85">
                  {entry.definitionRu}
                </p>
              )}

              <div className="mt-4 pt-3 border-t border-white/10">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.glossary.projectLabel}</span>
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {isRuPrimary ? entry.vibeExampleRu : entry.vibeExampleEn}
                </p>
                {showRuSubtitles && (
                  <p className="mt-1 text-xs leading-relaxed text-blue-200/80">
                    {entry.vibeExampleRu}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
