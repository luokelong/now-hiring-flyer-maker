import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { FlyerCanvas, THEME_OPTIONS } from './components/FlyerCanvas';
import type {
  HostContext,
  HostTier,
  LayoutMode,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  companyName: string;
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  showDetails: boolean;
  rolesHeading: string;
  openRoles: string;
  perksLine: string;
  ctaLabel: string;
  contactPrimary: string;
  contactSecondary: string;
  layoutMode: LayoutMode;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'now-hiring-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  companyName: 'Maple & Oak Studio',
  headlineTop: 'NOW',
  headlineBottom: 'HIRING',
  tagline: 'We want your talent!',
  showDetails: true,
  rolesHeading: 'Open Positions',
  openRoles: 'Barista, Shift Lead, Weekend Baker',
  perksLine: 'Flexible hours · Competitive pay · Paid training',
  ctaLabel: 'Send Your CV To:',
  contactPrimary: 'careers@yourstudio.com',
  contactSecondary: 'Walk-ins welcome Mon–Fri, 10 AM – 4 PM',
  layoutMode: 'full',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeString(raw: unknown, maxLen: number, fallback: string): string {
  return typeof raw === 'string' ? raw.slice(0, maxLen) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const layoutMode: LayoutMode =
    raw.layoutMode === 'full' || raw.layoutMode === 'two-up'
      ? raw.layoutMode
      : defaults.layoutMode;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    companyName: sanitizeString(raw.companyName, 36, defaults.companyName),
    headlineTop: sanitizeString(raw.headlineTop, 16, defaults.headlineTop),
    headlineBottom: sanitizeString(raw.headlineBottom, 16, defaults.headlineBottom),
    tagline: sanitizeString(raw.tagline, 48, defaults.tagline),
    showDetails:
      typeof raw.showDetails === 'boolean' ? raw.showDetails : defaults.showDetails,
    rolesHeading: sanitizeString(raw.rolesHeading, 28, defaults.rolesHeading),
    openRoles: sanitizeString(raw.openRoles, 110, defaults.openRoles),
    perksLine: sanitizeString(raw.perksLine, 80, defaults.perksLine),
    ctaLabel: sanitizeString(raw.ctaLabel, 32, defaults.ctaLabel),
    contactPrimary: sanitizeString(raw.contactPrimary, 56, defaults.contactPrimary),
    contactSecondary: sanitizeString(raw.contactSecondary, 56, defaults.contactSecondary),
    layoutMode,
    paperSize,
    themeId,
  };
}

function toSafeFilename(companyName: string): string {
  const slug = companyName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return slug ? `${slug}-now-hiring-flyer.pdf` : `${TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    companyName,
    headlineTop,
    headlineBottom,
    tagline,
    showDetails,
    rolesHeading,
    openRoles,
    perksLine,
    ctaLabel,
    contactPrimary,
    contactSecondary,
    layoutMode,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default flyer copy, Full-Page layout, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(companyName);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const inputClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const controls = (
    <>
      {/* 1. Flyer Content */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Flyer Content
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="company-name" className="text-xs font-medium text-slate-700">
              Company Banner
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {companyName.length}/36
            </span>
          </div>
          <input
            id="company-name"
            type="text"
            value={companyName}
            maxLength={36}
            onChange={(e) => updateFormField('companyName', e.target.value)}
            placeholder="Leave blank to hide banner"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/16
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={16}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="NOW"
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-bottom" className="text-xs font-medium text-slate-700">
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineBottom.length}/16
              </span>
            </div>
            <input
              id="headline-bottom"
              type="text"
              value={headlineBottom}
              maxLength={16}
              onChange={(e) => updateFormField('headlineBottom', e.target.value)}
              placeholder="HIRING"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-tagline" className="text-xs font-medium text-slate-700">
              Tagline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {tagline.length}/48
            </span>
          </div>
          <input
            id="flyer-tagline"
            type="text"
            value={tagline}
            maxLength={48}
            onChange={(e) => updateFormField('tagline', e.target.value)}
            placeholder="We want your talent!"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="cta-label" className="text-xs font-medium text-slate-700">
              Application Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {ctaLabel.length}/32
            </span>
          </div>
          <input
            id="cta-label"
            type="text"
            value={ctaLabel}
            maxLength={32}
            onChange={(e) => updateFormField('ctaLabel', e.target.value)}
            placeholder="Send Your CV To:"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-primary" className="text-xs font-medium text-slate-700">
              Email, Phone or Website
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactPrimary.length}/56
            </span>
          </div>
          <input
            id="contact-primary"
            type="text"
            value={contactPrimary}
            maxLength={56}
            onChange={(e) => updateFormField('contactPrimary', e.target.value)}
            placeholder="careers@yourstudio.com"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-secondary" className="text-xs font-medium text-slate-700">
              Extra Info (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactSecondary.length}/56
            </span>
          </div>
          <input
            id="contact-secondary"
            type="text"
            value={contactSecondary}
            maxLength={56}
            onChange={(e) => updateFormField('contactSecondary', e.target.value)}
            placeholder="Walk-ins welcome or phone number"
            className={inputClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Open Roles & Perks (Toggleable) */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            2. Open Roles &amp; Perks
          </h2>
          <button
            type="button"
            role="switch"
            aria-checked={showDetails}
            onClick={() => updateFormField('showDetails', !showDetails)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded py-0.5"
          >
            <span>{showDetails ? 'Shown' : 'Hidden'}</span>
            <span
              aria-hidden="true"
              className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                showDetails ? 'bg-slate-900 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs block" />
            </span>
          </button>
        </div>

        {showDetails ? (
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="roles-heading" className="text-xs font-medium text-slate-700">
                  Section Label
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {rolesHeading.length}/28
                </span>
              </div>
              <input
                id="roles-heading"
                type="text"
                value={rolesHeading}
                maxLength={28}
                onChange={(e) => updateFormField('rolesHeading', e.target.value)}
                placeholder="Open Positions"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="open-roles" className="text-xs font-medium text-slate-700">
                  Positions (comma-separated)
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {openRoles.length}/110
                </span>
              </div>
              <input
                id="open-roles"
                type="text"
                value={openRoles}
                maxLength={110}
                onChange={(e) => updateFormField('openRoles', e.target.value)}
                placeholder="Barista, Shift Lead, Weekend Baker"
                className={inputClass}
              />
              <p className="text-[11px] text-slate-500 leading-snug">
                Displays up to 4 roles on Full-Page posters and 3 on 2-Up handouts.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="perks-line" className="text-xs font-medium text-slate-700">
                  Pay &amp; Perks
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {perksLine.length}/80
                </span>
              </div>
              <input
                id="perks-line"
                type="text"
                value={perksLine}
                maxLength={80}
                onChange={(e) => updateFormField('perksLine', e.target.value)}
                placeholder="Flexible hours · Competitive pay · Paid training"
                className={inputClass}
              />
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 leading-relaxed">
            Turn on to list open job titles, pay rate, or shift perks in the center of your flyer.
          </p>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Sheet Layout */}
      <section aria-labelledby="section-layout" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            3. Sheet Layout
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            {layoutMode === 'full' ? '1 per sheet' : '2 per sheet'}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Sheet layout"
          className="grid grid-cols-2 gap-2"
        >
          {(
            [
              {
                id: 'full',
                label: 'Full-Page Poster',
                hint: 'Window & wall display',
              },
              {
                id: 'two-up',
                label: '2-Up Half-Page',
                hint: 'Handouts with cut line',
              },
            ] as const
          ).map((option) => {
            const isSelected = layoutMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('layoutMode', option.id)}
                className={`p-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="block text-xs font-semibold text-slate-900 leading-snug">
                  {option.label}
                </span>
                <span className="block mt-0.5 text-[11px] text-slate-500 leading-snug">
                  {option.hint}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) bright white matte paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so the 36 pt (0.5 in) safe margin
          frames your poster evenly on every side.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Window Posters &amp; 2-Up Handouts
          </strong>
          Use Full-Page mode for storefronts and bulletin boards, or switch to 2-Up Half-Page and
          trim along the dashed vector cut line.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Razor-Sharp Vector Graphics
          </strong>
          Every letter, sparkle, and megaphone curve exports as pure scalable vectors for crisp
          home laser, inkjet, or print-shop output.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Now Hiring Flyer Maker"
      toolSubtitle="Customize company banner, headline, open roles, contact & styles"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <FlyerCanvas
          companyName={companyName}
          headlineTop={headlineTop}
          headlineBottom={headlineBottom}
          tagline={tagline}
          showDetails={showDetails}
          rolesHeading={rolesHeading}
          openRoles={openRoles}
          perksLine={perksLine}
          ctaLabel={ctaLabel}
          contactPrimary={contactPrimary}
          contactSecondary={contactSecondary}
          layoutMode={layoutMode}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
