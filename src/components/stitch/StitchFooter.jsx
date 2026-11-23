export function StitchFooter() {
  return (
    <footer className="w-full bg-surface-container-lowest shadow-[0_-1px_12px_0_rgba(15,23,42,0.03)] mt-space-2xl border-t border-surface-container-low">
      <div className="max-w-[80rem] mx-auto px-margin py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <span className="font-label-lg text-label-lg text-on-surface font-semibold">
            REBOOT Share
          </span>
          <span>•</span>
          <span>Xarxa ciutadana de reutilització tecnològica circular</span>
        </div>
        <div className="flex items-center gap-space-lg font-body-sm text-body-sm text-on-surface-variant flex-wrap">
          <span className="font-badge text-badge px-space-sm py-space-xs rounded-full bg-secondary-container text-on-secondary-container font-bold">
            SOSTENIBILITAT DIGITAL
          </span>
          <span>© 2026 REBOOT Share. Llicència Oberta Comunitària.</span>
        </div>
      </div>
    </footer>
  );
}
