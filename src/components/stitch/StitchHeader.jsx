export function StitchHeader({ currentView, onNavigate, searchQuery, onSearchChange }) {
  const navItems = [
    { id: 'inventari', label: 'Inventari' },
    { id: 'fitxa-dequip', label: "Fitxa d'equip" },
    { id: 'alta-dequip', label: "Alta d'equip" },
    { id: 'passaport', label: 'Passaport DPP' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest shadow-[0_1px_12px_0_rgba(15,23,42,0.04)] h-18">
      <div className="max-w-[80rem] mx-auto px-margin h-full flex items-center justify-between gap-space-lg">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('inventari')}
          className="flex items-center gap-space-md shrink-0 text-left bg-transparent border-0 cursor-pointer p-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-xl shadow-sm">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary leading-none font-bold">
              REBOOT Share
            </span>
            <span className="font-label-md text-label-md text-on-surface-variant leading-tight mt-0.5">
              Biblioteca de préstec
            </span>
          </div>
        </button>

        {/* Global Search Bar (Center) */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative flex items-center w-full">
            <span className="material-symbols-outlined absolute left-space-md text-outline select-none pointer-events-none text-[20px]">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cerca equips, models, IDs..."
              className="w-full pl-11 pr-space-md py-space-sm bg-surface-container-low text-on-surface placeholder:text-outline rounded-full font-body-sm text-body-sm transition-all focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_1.5px_#000000]"
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden xl:flex items-center gap-space-xs shrink-0">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-space-md py-space-sm rounded-full font-label-lg text-label-lg transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons & Avatar */}
        <div className="flex items-center gap-space-md shrink-0">
          <button
            type="button"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors relative"
            title="Notificacions comunitàries"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary"></span>
          </button>
          <div className="relative flex items-center">
            <div className="w-8 h-8 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-bold text-xs uppercase border border-surface-container-highest">
              RS
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-secondary ring-2 ring-surface-container-lowest"></span>
          </div>
        </div>
      </div>
    </header>
  );
}
