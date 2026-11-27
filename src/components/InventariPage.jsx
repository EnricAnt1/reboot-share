import { useState, useMemo } from 'react';
import provesData from '../data/proves.json';

export function InventariPage({
  devices,
  onNavigate,
  onSelectDevice,
  onUpdateStatus,
  onDeleteDevice,
  searchQuery,
  onSearchChange,
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Status counts for quick counters
  const counts = useMemo(() => {
    return {
      total: devices.length,
      apte: devices.filter((d) => d.status === 'Apte').length,
      enProva: devices.filter((d) => d.status === 'En prova').length,
      diagnosi: devices.filter((d) => d.status === 'Diagnosi').length,
      prestat: devices.filter((d) => d.status === 'Prestat').length,
    };
  }, [devices]);

  // Proves d'equips que no són a l'inventari
  const unmatchedProves = useMemo(() => {
    const deviceIdSet = new Set(devices.map((d) => d.id));
    return provesData.filter((p) => !deviceIdSet.has(p.deviceId));
  }, [devices]);

  // Filter devices
  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      // Status filter
      if (statusFilter !== 'all' && device.status !== statusFilter) {
        return false;
      }
      // Type filter
      if (typeFilter !== 'all' && device.type !== typeFilter) {
        return false;
      }
      // Search
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchId = device.id.toLowerCase().includes(q);
        const matchType = device.type?.toLowerCase().includes(q);
        const matchModel = (device.brandModel || device.notes || '').toLowerCase().includes(q);
        const matchStatus = device.status.toLowerCase().includes(q);
        return matchId || matchType || matchModel || matchStatus;
      }
      return true;
    });
  }, [devices, statusFilter, typeFilter, searchQuery]);

  // Pagination slice
  const totalPages = Math.ceil(filteredDevices.length / itemsPerPage) || 1;
  const paginatedDevices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDevices.slice(start, start + itemsPerPage);
  }, [filteredDevices, currentPage, itemsPerPage]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Apte':
        return (
          <span className="inline-flex items-center rounded-full px-3 py-1 font-badge text-badge bg-secondary-container text-on-secondary-container font-semibold">
            Apte
          </span>
        );
      case 'En prova':
        return (
          <span className="inline-flex items-center rounded-full px-3 py-1 font-badge text-badge bg-surface-container-high text-on-surface font-semibold">
            En prova
          </span>
        );
      case 'Diagnosi':
        return (
          <span className="inline-flex items-center rounded-full px-3 py-1 font-badge text-badge bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
            Diagnosi
          </span>
        );
      case 'Prestat':
        return (
          <span className="inline-flex items-center rounded-full px-3 py-1 font-badge text-badge bg-primary-fixed text-on-primary-fixed font-semibold">
            Prestat
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center rounded-full px-3 py-1 font-badge text-badge bg-surface-container text-on-surface-variant font-semibold">
            {status}
          </span>
        );
    }
  };

  const getTypeIcon = (type = '') => {
    const t = type.toLowerCase();
    if (t.includes('portàtil') || t.includes('laptop')) return 'laptop_mac';
    if (t.includes('tauleta') || t.includes('tablet')) return 'tablet_mac';
    if (t.includes('sobretaula') || t.includes('desktop')) return 'desktop_windows';
    return 'keyboard';
  };

  return (
    <div className="w-full">
      {/* Targeta Gran Principal Blanca (Stitch) */}
      <div className="bg-surface-container-lowest rounded-lg shadow-sm p-4 sm:p-space-lg lg:p-space-xl transition-all">
        {/* Capçalera Principal de la Secció */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg mb-space-xl">
          <div className="space-y-space-xs">
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Inventari d'equips
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Catàleg d'actius tecnològics recuperats, revisats i disponibles per al préstec comunitari i formació digital.
            </p>
          </div>
          <div className="flex items-center gap-space-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('alta-dequip')}
              className="bg-primary text-on-primary hover:bg-surface-container-high hover:text-on-surface rounded-DEFAULT px-5 py-2.5 font-label-lg text-label-lg transition-all flex items-center gap-2 shadow-sm active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>Nou Equip</span>
            </button>
          </div>
        </div>

        {/* Resum d'estats superior (KPIs en català) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-space-sm mb-space-lg">
          {/* Total equips */}
          <button
            type="button"
            onClick={() => { setStatusFilter('all'); setCurrentPage(1); }}
            className={`p-space-sm rounded-DEFAULT border text-left transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'border-primary bg-surface-container-lowest ring-2 ring-primary shadow-sm'
                : 'border-surface-container-high bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <span className={`font-label-md text-label-md block ${statusFilter === 'all' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
              Total equips
            </span>
            <span className={`font-headline-sm text-headline-sm font-extrabold ${statusFilter === 'all' ? 'text-primary' : 'text-on-surface'}`}>
              {counts.total}
            </span>
          </button>

          {/* Apte */}
          <button
            type="button"
            onClick={() => { setStatusFilter('Apte'); setCurrentPage(1); }}
            className={`p-space-sm rounded-DEFAULT border text-left transition-all cursor-pointer ${
              statusFilter === 'Apte'
                ? 'border-secondary bg-surface-container-lowest ring-2 ring-secondary shadow-sm'
                : 'border-surface-container-high bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <span className={`font-label-md text-label-md block ${statusFilter === 'Apte' ? 'text-secondary font-bold' : 'text-on-secondary-container font-semibold'}`}>
              Apte
            </span>
            <span className={`font-headline-sm text-headline-sm font-extrabold ${statusFilter === 'Apte' ? 'text-secondary' : 'text-on-surface'}`}>
              {counts.apte}
            </span>
          </button>

          {/* En prova */}
          <button
            type="button"
            onClick={() => { setStatusFilter('En prova'); setCurrentPage(1); }}
            className={`p-space-sm rounded-DEFAULT border text-left transition-all cursor-pointer ${
              statusFilter === 'En prova'
                ? 'border-amber-600 bg-surface-container-lowest ring-2 ring-amber-500 shadow-sm'
                : 'border-surface-container-high bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <span className={`font-label-md text-label-md block ${statusFilter === 'En prova' ? 'text-amber-800 font-bold' : 'text-on-surface-variant'}`}>
              En prova
            </span>
            <span className={`font-headline-sm text-headline-sm font-extrabold ${statusFilter === 'En prova' ? 'text-amber-900' : 'text-on-surface'}`}>
              {counts.enProva}
            </span>
          </button>

          {/* Diagnosi */}
          <button
            type="button"
            onClick={() => { setStatusFilter('Diagnosi'); setCurrentPage(1); }}
            className={`p-space-sm rounded-DEFAULT border text-left transition-all cursor-pointer ${
              statusFilter === 'Diagnosi'
                ? 'border-blue-600 bg-surface-container-lowest ring-2 ring-blue-500 shadow-sm'
                : 'border-surface-container-high bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <span className={`font-label-md text-label-md block ${statusFilter === 'Diagnosi' ? 'text-blue-800 font-bold' : 'text-on-tertiary-fixed'}`}>
              Diagnosi
            </span>
            <span className={`font-headline-sm text-headline-sm font-extrabold ${statusFilter === 'Diagnosi' ? 'text-blue-900' : 'text-on-surface'}`}>
              {counts.diagnosi}
            </span>
          </button>

          {/* Prestat */}
          <button
            type="button"
            onClick={() => { setStatusFilter('Prestat'); setCurrentPage(1); }}
            className={`p-space-sm rounded-DEFAULT border text-left transition-all cursor-pointer ${
              statusFilter === 'Prestat'
                ? 'border-purple-600 bg-surface-container-lowest ring-2 ring-purple-500 shadow-sm'
                : 'border-surface-container-high bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <span className={`font-label-md text-label-md block ${statusFilter === 'Prestat' ? 'text-purple-800 font-bold' : 'text-on-primary-fixed'}`}>
              Prestat
            </span>
            <span className={`font-headline-sm text-headline-sm font-extrabold ${statusFilter === 'Prestat' ? 'text-purple-900' : 'text-on-surface'}`}>
              {counts.prestat}
            </span>
          </button>
        </div>

        {/* Barra d'Eines, Filtres i Cerca */}
        <div className="flex flex-col gap-space-md mb-space-lg">
          <div className="flex flex-wrap items-center justify-between gap-space-md">
            {/* Filtres ràpids per estat */}
            <div className="flex flex-wrap items-center gap-space-xs">
              {[
                { id: 'all', label: 'Tots els equips' },
                { id: 'Apte', label: 'Apte' },
                { id: 'En prova', label: 'En prova' },
                { id: 'Diagnosi', label: 'Diagnosi' },
                { id: 'Prestat', label: 'Prestat' },
              ].map((btn) => {
                const isActive = statusFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(btn.id);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary font-semibold shadow-sm'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* Cerca i selectors de categoria */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Filtra model o identificador..."
                  className="w-full pl-9 pr-3 py-1.5 bg-surface-container-low text-on-surface placeholder:text-outline rounded-full font-body-sm text-body-sm focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_1.5px_#000000]"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-1.5 bg-surface-container-low text-on-surface font-body-sm text-body-sm rounded-full focus:outline-none cursor-pointer"
              >
                <option value="all">Totes les categories</option>
                <option value="Portàtil">Portàtils</option>
                <option value="Tauleta">Tauletes</option>
                <option value="Sobretaula">Sobretaula</option>
                <option value="Perifèrics">Perifèrics</option>
              </select>
            </div>
          </div>
        </div>

        {/* Taula d'Equips Neta i Constrastada */}
        <div className="w-full overflow-x-auto rounded-DEFAULT border border-surface-container-high/60">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider border-b border-surface-container-high">
                <th className="py-3 px-4">ID de l'equip</th>
                <th className="py-3 px-4">Tipus</th>
                <th className="py-3 px-4">Marca / Model</th>
                <th className="py-3 px-4">Estat</th>
                <th className="py-3 px-4 text-center">Canviar estat</th>
                <th className="py-3 px-4 text-right">Accions</th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-surface-container-low">
              {paginatedDevices.length > 0 ? (
                paginatedDevices.map((device) => (
                  <tr
                    key={device.id}
                    className="hover:bg-surface-container-lowest/80 transition-colors"
                  >
                    {/* ID */}
                    <td className="py-4 px-4 font-mono font-label-lg text-label-lg text-primary font-bold">
                      {device.id}
                    </td>

                    {/* Tipus */}
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-on-surface-variant font-medium">
                        <span className="material-symbols-outlined text-[18px]">
                          {getTypeIcon(device.type)}
                        </span>
                        <span>{device.type}</span>
                      </span>
                    </td>

                    {/* Marca / Model */}
                    <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                      <div className="font-semibold">{device.brandModel || device.notes || 'Equip REBOOT'}</div>
                      {device.serial && (
                        <div className="text-xs text-on-surface-variant font-mono mt-0.5">
                          S/N: {device.serial}
                        </div>
                      )}
                    </td>

                    {/* Estat */}
                    <td className="py-4 px-4">
                      {getStatusBadge(device.status)}
                    </td>

                    {/* Canviar estat directe (desplegable en català) */}
                    <td className="py-4 px-4 text-center">
                      <select
                        value={device.status}
                        onChange={(e) => onUpdateStatus(device.id, e.target.value)}
                        className="px-2.5 py-1 bg-surface-container-low text-on-surface text-xs font-semibold rounded-lg border border-surface-container-high cursor-pointer hover:bg-surface-container transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
                        title="Modificar estat de l'equip"
                      >
                        <option value="En prova">En prova</option>
                        <option value="Apte">Apte</option>
                        <option value="Diagnosi">Diagnosi</option>
                        <option value="Prestat">Prestat</option>
                      </select>
                    </td>

                    {/* Accions */}
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-space-sm justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDevice(device.id);
                            onNavigate('fitxa-dequip');
                          }}
                          className="font-label-lg text-label-lg text-on-surface hover:text-secondary transition-colors underline underline-offset-4 cursor-pointer bg-transparent border-0"
                        >
                          Fitxa de vida
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDevice(device.id);
                            onNavigate('passaport');
                          }}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer bg-transparent border-0"
                          title="Veure Passaport Digital (DPP)"
                        >
                          <span className="material-symbols-outlined text-[20px]">verified</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDevice(device.id)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:text-error hover:bg-red-50 transition-colors cursor-pointer bg-transparent border-0"
                          title="Eliminar de l'inventari"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-outline">
                        search_off
                      </span>
                      <p className="font-headline-sm text-headline-sm text-on-surface">
                        No s'ha trobat cap equip
                      </p>
                      <p className="font-body-sm text-body-sm">
                        Cap dispositiu coincideix amb els filtres seleccionats.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Paginació Inferior Neta */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xl mt-space-lg border-t border-surface-container-low">
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            Mostrant{' '}
            <span className="font-label-lg text-label-lg text-on-surface font-bold">
              {filteredDevices.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}
              -
              {Math.min(currentPage * itemsPerPage, filteredDevices.length)}
            </span>{' '}
            de{' '}
            <span className="font-label-lg text-label-lg text-on-surface font-bold">
              {filteredDevices.length}
            </span>{' '}
            equips
          </div>

          <div className="flex items-center gap-space-xs">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="px-3 py-1.5 rounded-full font-label-md text-label-md text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              Anterior
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-full font-label-md text-label-md flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'bg-primary text-on-primary font-bold'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              className="px-3 py-1.5 rounded-full font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              Següent
            </button>
          </div>
        </div>
      </div>

      {/* Secció de proves d'equips que no són a l'inventari */}
      {unmatchedProves.length > 0 && (
        <div className="bg-surface-container-lowest rounded-lg shadow-sm p-4 sm:p-space-lg lg:p-space-xl mt-space-xl transition-all">
          <div className="flex items-center justify-between gap-space-md mb-space-lg">
            <div className="space-y-space-xs">
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Proves d'equips que no són a l'inventari
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Resultats de proves rebudes del banc de treball corresponents a identificadors de dispositius no registrats al catàleg actiu.
              </p>
            </div>
            <span className="font-badge text-badge px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-bold shrink-0">
              {unmatchedProves.length} {unmatchedProves.length === 1 ? 'prova no vinculada' : 'proves no vinculades'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {unmatchedProves.map((p) => (
              <div
                key={`${p.deviceId}-${p.test}`}
                className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-space-sm border border-surface-container-high/60 transition-all hover:bg-surface-container"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-label-lg text-label-lg font-bold text-on-surface font-mono">
                      {p.deviceId}
                    </span>
                    <span className="font-label-md text-label-md font-semibold text-on-surface-variant">
                      Prova #{p.test}
                    </span>
                  </div>
                  <div>
                    {p.result === 'Apte' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#ECFDF5] text-[#15803D]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
                        Apte
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#EFF6FF] text-[#2563EB]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>
                        Diagnosi
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-space-sm pt-1">
                  <div className="p-2.5 rounded-xl bg-surface-container-lowest flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Temp. màxima
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold mt-0.5">
                      {p.maxTempC} °C
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-surface-container-lowest flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Bateria
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold mt-0.5">
                      {p.batteryPct} %
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-surface-container-lowest flex flex-col justify-center mt-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Motius
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface mt-0.5">
                    {p.reasons && p.reasons.length > 0 ? p.reasons.join(', ') : 'Cap motiu registrat'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
