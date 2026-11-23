import { useState } from 'react';

export function StitchHeader({ currentView, onNavigate, searchQuery, onSearchChange }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inventari', label: 'Inventari', icon: 'devices' },
    { id: 'fitxa-dequip', label: "Fitxa d'equip", icon: 'fact_check' },
    { id: 'alta-dequip', label: "Alta d'equip", icon: 'add_circle' },
    { id: 'passaport', label: 'Passaport DPP', icon: 'verified' },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest shadow-[0_1px_12px_0_rgba(15,23,42,0.04)]">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-space-md">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('inventari')}
          className="flex items-center gap-space-sm sm:gap-space-md shrink-0 text-left bg-transparent border-0 cursor-pointer p-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-xl shadow-sm shrink-0">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary leading-none font-bold">
              REBOOT Share
            </span>
            <span className="font-label-md text-label-md text-on-surface-variant leading-tight mt-0.5 hidden xs:inline">
              Biblioteca de préstec
            </span>
          </div>
        </button>

        {/* Global Search Bar (Center, Desktop/Tablet) */}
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

        {/* Navigation Tabs (Desktop xl+) */}
        <nav className="hidden xl:flex items-center gap-space-xs shrink-0">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-space-md py-space-sm rounded-full font-label-lg text-label-lg transition-all cursor-pointer ${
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

        {/* Right Action Icons & Mobile Menu Toggle */}
        <div className="flex items-center gap-space-xs sm:gap-space-sm shrink-0">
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

          {/* Mobile & Tablet Hamburger Toggle (< xl) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer border-0 bg-transparent ml-1"
            aria-label="Menú de navegació"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-surface-container-high px-4 py-space-md shadow-lg animate-in fade-in slide-in-from-top-2">
          {/* Mobile search bar if on mobile (< md) */}
          <div className="md:hidden mb-space-md">
            <div className="relative flex items-center w-full">
              <span className="material-symbols-outlined absolute left-3 text-outline select-none pointer-events-none text-[18px]">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cerca equips, models, IDs..."
                className="w-full pl-9 pr-3 py-2 bg-surface-container-low text-on-surface placeholder:text-outline rounded-full font-body-sm text-body-sm transition-all focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Navigation Links Grid for Mobile/Tablet */}
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl font-label-lg text-label-lg transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-bold shadow-sm'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
