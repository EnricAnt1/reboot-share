import { useState, useEffect, useMemo } from 'react';
import { getDeviceImage } from '../data/imageStorage';
import provesData from '../data/proves.json';

export function FitxaVidaPage({ deviceId, devices, onNavigate, onUpdateStatus }) {
  const [dbPhotoUrl, setDbPhotoUrl] = useState(null);

  // Troba el dispositiu seleccionat o per defecte el primer
  const device = devices.find((d) => d.id === deviceId) || devices[0] || {
    id: 'RB-SH-014',
    type: 'Portàtil',
    brandModel: 'Lenovo ThinkPad L13',
    serial: 'HA179Y2K',
    status: 'Apte',
    receptionDate: '14 de setembre de 2026',
    location: 'Prestatge A2 - Punt Comunitari Poblenou',
    notes: 'Revisat i preparat amb programari lliure.',
  };

  // Filtra i ordena les proves del banc IoT associades a aquest dispositiu (més nou primer)
  const deviceProves = useMemo(() => {
    return provesData
      .filter((p) => p.deviceId === device.id)
      .sort((a, b) => b.test - a.test);
  }, [device.id]);

  const latestTest = deviceProves.length > 0 ? deviceProves[0] : null;
  const isApplyDisabled = !latestTest || device.status === latestTest.result;

  // Carrega la foto de IndexedDB si en té
  useEffect(() => {
    let isMounted = true;
    let url = null;

    async function loadPhoto() {
      const record = await getDeviceImage(device.id);
      if (record && record.blob && isMounted) {
        url = URL.createObjectURL(record.blob);
        setDbPhotoUrl(url);
      } else {
        setDbPhotoUrl(null);
      }
    }

    loadPhoto();

    return () => {
      isMounted = false;
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [device.id]);

  const defaultPhoto =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZLj20mMgGR5j2gjY3zb8MFZgUqy_zxnURbJbX-ZqrN7q_OcPmMi_I2n-F9Nu4_8SEtNhmRH1HHtMH90h7ZIRF60i_nDEyndqUYmmZOTKn-2K-wCgEsjL55bnK9I134G7hg3CN3kLVfqox4sycNaFHhmwlDocHLNgedrPtSV2vWDOF94UxeCq2Ddk0v405Q28uV2Z8GdG1BiruhijW-BL7YgRvqJIshPT5yx4mZkXoUqCKZNSxBlWq';

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Apte':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#ECFDF5] text-[#15803D]">
            <span className="w-2 h-2 rounded-full bg-[#15803D]"></span>
            Apte
          </span>
        );
      case 'En prova':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#FFFBEB] text-[#C2410C]">
            <span className="w-2 h-2 rounded-full bg-[#C2410C]"></span>
            En prova
          </span>
        );
      case 'Diagnosi':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#EFF6FF] text-[#2563EB]">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span>
            Diagnosi
          </span>
        );
      case 'Prestat':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#FAF5FF] text-[#7C3AED]">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]"></span>
            Prestat
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-surface-container text-on-surface">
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
    <div className="flex flex-col w-full gap-space-xl">
      {/* Top Navigation & Action Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <button
            type="button"
            onClick={() => onNavigate('inventari')}
            className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors w-fit group cursor-pointer bg-transparent border-0 p-0 text-inherit"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-0.5 transition-transform">
              arrow_back
            </span>
            <span>Tornar a l'inventari</span>
          </button>
          <div className="flex items-center flex-wrap gap-space-md mt-space-xs">
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
              Fitxa de vida de l'equip: {device.id}
            </h1>
            {getStatusBadge(device.status)}
          </div>
        </div>

        {/* Secondary Action Buttons */}
        <div className="flex items-center gap-space-sm flex-wrap w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('passaport')}
            className="w-full sm:w-auto bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-xl px-5 py-2.5 font-medium flex items-center justify-center gap-2 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-slate-600">verified</span>
            <span>Veure Passaport</span>
          </button>
          <button
            type="button"
            onClick={() => alert(`S'ha iniciat la sol·licitud de préstec per a l'equip ${device.id}.`)}
            className="w-full sm:w-auto bg-primary text-on-primary hover:bg-primary-container rounded-xl px-5 py-2.5 font-medium flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer border-0"
          >
            <span className="material-symbols-outlined text-[20px]">assignment_turned_in</span>
            <span>Sol·licitar Préstec</span>
          </button>
        </div>
      </div>

      {/* Bento Layout Grid for Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-start">
        {/* Left Column: Card 1 (Dades bàsiques) & Photo Preview */}
        <div className="lg:col-span-5 flex flex-col gap-space-lg lg:gap-space-xl">
          {/* Targeta 1: Dades Bàsiques de l'Equip */}
          <section className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg lg:p-space-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    {getTypeIcon(device.type)}
                  </span>
                </span>
                <div>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
                    Identificació
                  </p>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Dades bàsiques de l'equip
                  </h2>
                </div>
              </div>
              <span className="font-badge text-badge px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-bold">
                ID: {device.id}
              </span>
            </div>

            {/* Hardware Visual Snapshot (Loaded from IndexedDB if available) */}
            <div className="relative w-full h-52 rounded-2xl overflow-hidden bg-surface-container-low group">
              <img
                src={dbPhotoUrl || defaultPhoto}
                alt={`Dispositiu ${device.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[16px]">eco</span>
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {dbPhotoUrl ? 'Fotografia desada a IndexedDB' : 'Tecnologia Circular Reutilitzada'}
                </span>
              </div>
            </div>

            {/* Spec Data Rows */}
            <div className="flex flex-col gap-space-md pt-space-xs">
              <div className="flex items-start justify-between py-2 border-b border-surface-container-high/60">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">memory</span>
                  Model
                </span>
                <span className="font-label-lg text-label-lg text-on-surface text-right font-semibold">
                  {device.brandModel || 'Lenovo Tab M10 Plus (3rd Gen)'}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-surface-container-high/60">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">devices</span>
                  Tipus
                </span>
                <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                  {device.type}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-surface-container-high/60">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
                  Número de sèrie
                </span>
                <span className="font-label-lg text-label-lg text-on-surface font-mono font-medium">
                  {device.serial || 'LNV-994820-CAT'}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-surface-container-high/60">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  Data de recepció
                </span>
                <span className="font-label-lg text-label-lg text-on-surface font-medium">
                  {device.receptionDate || '14 de setembre de 2026'}
                </span>
              </div>

              <div className="flex items-start justify-between py-2">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">warehouse</span>
                  Ubicació física
                </span>
                <span className="font-label-lg text-label-lg text-secondary font-semibold text-right">
                  {device.location || 'Prestatge A2 - Punt Comunitari Poblenou'}
                </span>
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-surface-container-low flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">inventory_2</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                  Acció de custòdia
                </span>
                <span className="font-body-sm text-body-sm text-on-surface font-semibold truncate">
                  {device.status === 'Apte'
                    ? 'Disponible per a préstec immediat'
                    : `Estat actual: ${device.status}`}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Card 2 (Proves tècniques) & Card 3 (Historial) */}
        <div className="lg:col-span-7 flex flex-col gap-space-lg lg:gap-space-xl">
          {/* Targeta 2: Resultat de les proves i verificacions tècniques */}
          <section className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg lg:p-space-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="w-10 h-10 rounded-2xl bg-secondary-container/40 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[22px]">fact_check</span>
                </span>
                <div>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
                    Diagnosi de Taller
                  </p>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Proves i verificacions tècniques
                  </h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold bg-[#ECFDF5] text-[#15803D]">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                TOTALMENT VALIDAT
              </span>
            </div>

            {/* Battery Health Module */}
            <div className="bg-surface-container-low/70 rounded-2xl p-space-lg flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[24px]">
                    battery_charging_full
                  </span>
                  <div>
                    <span className="font-label-lg text-label-lg text-on-surface font-semibold block leading-tight">
                      Estat de la bateria
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      42 cicles de càrrega registrats
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    91%
                  </span>
                  <span className="font-badge text-badge px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container block mt-0.5 font-semibold">
                    ÒPTIM
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden mt-1 p-0.5">
                <div
                  className="bg-secondary h-full rounded-full transition-all duration-700"
                  style={{ width: '91%' }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-[11px] font-label-md text-on-surface-variant pt-1">
                <span>0% Llindar mínim</span>
                <span>Capacitat original de fàbrica: 51 Wh (Actual: 46.4 Wh)</span>
                <span>100%</span>
              </div>
            </div>

            {/* Verification Checklist Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              {/* Pantalla */}
              <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[20px] text-primary">
                      desktop_windows
                    </span>
                    Pantalla i Tauler
                  </span>
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    check_circle
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Sense píxels morts detectats amb fons de prova de 4 colors.
                </p>
                <div className="flex items-center gap-2 mt-auto pt-1">
                  <span className="font-label-md text-label-md px-2 py-0.5 bg-surface-container-lowest rounded-md text-on-surface">
                    300 nits mesurats
                  </span>
                  <span className="font-label-md text-label-md px-2 py-0.5 bg-surface-container-lowest rounded-md text-on-surface">
                    Tàctil calibrat
                  </span>
                </div>
              </div>

              {/* Connectivitat & Ports */}
              <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[20px] text-primary">hub</span>
                    Connectivitat &amp; Ports
                  </span>
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    check_circle
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Mòdul Wi-Fi 6 certificat en banda 2.4/5GHz. Teclat amb distribució catalana revisat.
                </p>
                <div className="flex items-center gap-2 mt-auto pt-1">
                  <span className="font-label-md text-label-md px-2 py-0.5 bg-surface-container-lowest rounded-md text-on-surface">
                    HDMI / USB-C OK
                  </span>
                  <span className="font-label-md text-label-md px-2 py-0.5 bg-surface-container-lowest rounded-md text-on-surface">
                    Àudio 3.5mm OK
                  </span>
                </div>
              </div>
            </div>

            {/* NIST 800-88 Data Sanitization Block */}
            <div className="p-space-lg rounded-2xl bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
              <div className="flex items-start gap-space-md">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[26px]">security</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-label-lg text-label-lg text-on-surface font-bold">
                      Esborrat de dades certificat
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-badge font-bold bg-[#ECFDF5] text-[#15803D] rounded-full">
                      PURGE COMPLET
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Estàndard <strong className="text-on-surface font-semibold">NIST SP 800-88 Rev. 1</strong> d'esborrat permanent criptogràfic d'unitat SSD NVMe realitzat satisfactòriament.
                  </p>
                  <span className="font-label-md text-label-md text-on-surface-variant mt-1 text-xs">
                    Data: 15 de setembre de 2026 • Signatura voluntària: Pau R. (Àrea Tècnica)
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => alert(`Certificat de neteja segura NIST per a ${device.id} descarregat.`)}
                className="shrink-0 px-3.5 py-1.5 rounded-xl bg-white hover:bg-surface-container text-on-surface font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center gap-1.5 self-end sm:self-center cursor-pointer border border-slate-200"
              >
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span>Certificat</span>
              </button>
            </div>
          </section>

          {/* Targeta Proves Banc IoT REBOOT */}
          <section className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg lg:p-space-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex flex-col gap-space-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">developer_board</span>
                </span>
                <div>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
                    Banc de Proves IoT
                  </p>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Lectures del banc de diagnosi
                  </h2>
                </div>
              </div>
              <div className="flex items-center gap-space-sm self-start sm:self-auto flex-wrap">
                <button
                  type="button"
                  disabled={isApplyDisabled}
                  onClick={() => latestTest && onUpdateStatus && onUpdateStatus(device.id, latestTest.result)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-label-md text-label-md font-semibold transition-all shadow-sm ${
                    isApplyDisabled
                      ? 'bg-surface-container text-outline cursor-not-allowed opacity-50 shadow-none'
                      : 'bg-primary text-on-primary hover:bg-surface-container-high hover:text-on-surface active:scale-95 cursor-pointer'
                  }`}
                  title={
                    !latestTest
                      ? "L'equip no té proves"
                      : device.status === latestTest.result
                      ? "L'estat actual ja coincideix amb el resultat de la darrera prova"
                      : `Aplica l'estat "${latestTest.result}" a l'inventari`
                  }
                >
                  <span className="material-symbols-outlined text-[18px]">sync</span>
                  <span>Aplica el resultat</span>
                </button>
                <span className="font-badge text-badge px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-bold">
                  {deviceProves.length} {deviceProves.length === 1 ? 'prova' : 'proves'}
                </span>
              </div>
            </div>

            {deviceProves.length === 0 ? (
              <div className="p-space-lg rounded-2xl bg-surface-container-low flex flex-col items-center justify-center text-center gap-2 py-8">
                <span className="material-symbols-outlined text-outline text-[32px]">science</span>
                <p className="font-body-md text-body-md text-on-surface-variant font-medium">
                  Encara no té proves
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-space-md">
                {deviceProves.map((p, idx) => {
                  const isLatest = idx === 0;
                  return (
                    <div
                      key={p.test}
                      className={`p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-space-sm border transition-all hover:bg-surface-container ${
                        isLatest
                          ? 'border-primary ring-2 ring-primary/20 bg-surface-container-low/80'
                          : 'border-surface-container-high/60'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-label-lg text-label-lg font-bold text-on-surface">
                            Prova #{p.test}
                          </span>
                          <span className="font-label-md text-label-md font-mono text-on-surface-variant">
                            ({p.bench})
                          </span>
                          {isLatest && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-badge font-bold bg-primary text-on-primary">
                              ÚLTIMA PROVA
                            </span>
                          )}
                        </div>
                        <div>
                          {p.result === 'Apte' ? (
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold ${
                                isLatest
                                  ? 'bg-[#15803D] text-white shadow-sm ring-2 ring-[#15803D]/30'
                                  : 'bg-[#ECFDF5] text-[#15803D]'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${isLatest ? 'bg-white' : 'bg-[#15803D]'}`}></span>
                              Apte
                            </span>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-badge tracking-wide font-bold ${
                                isLatest
                                  ? 'bg-[#2563EB] text-white shadow-sm ring-2 ring-[#2563EB]/30'
                                  : 'bg-[#EFF6FF] text-[#2563EB]'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${isLatest ? 'bg-white' : 'bg-[#2563EB]'}`}></span>
                              Diagnosi
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm pt-1">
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

                        <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-surface-container-lowest flex flex-col justify-center">
                          <span className="font-label-md text-label-md text-on-surface-variant">
                            Motius
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface mt-0.5">
                            {p.reasons && p.reasons.length > 0 ? p.reasons.join(', ') : 'Cap motiu registrat'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Targeta 3: Historial d'actuacions en format llista cronològica */}
          <section className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg lg:p-space-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">history</span>
                </span>
                <div>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
                    Traçabilitat Comunitària
                  </p>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Historial d'actuacions
                  </h2>
                </div>
              </div>
              <span className="font-body-sm text-body-sm text-on-surface-variant font-medium">
                4 registres
              </span>
            </div>

            {/* Timeline Items */}
            <div className="relative pl-6 sm:pl-8 flex flex-col gap-space-lg before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-surface-container-high">
              {/* Event 1 */}
              <div className="relative group">
                <div className="absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full bg-secondary ring-4 ring-surface-container-lowest flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low transition-all hover:bg-surface-container">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-bold text-on-surface">
                        Verificació post-retorn i neteja física
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-badge font-bold bg-surface-container-high text-on-surface-variant">
                        MANTENIMENT
                      </span>
                    </div>
                    <time className="font-label-md text-label-md text-on-surface-variant">
                      28/10/2026
                    </time>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Neteja física integral dels dissipadors, xassís i teclat. Desinfecció i comprovació d'engegada sense incidències realitzada amb èxit.
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]">account_circle</span>
                    <span className="font-label-md text-label-md">
                      Responsable voluntària: <strong className="text-on-surface font-semibold">Clara V.</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Event 2 */}
              <div className="relative group">
                <div className="absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full bg-primary ring-4 ring-surface-container-lowest flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low transition-all hover:bg-surface-container">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-bold text-on-surface">
                        Retorn de préstec
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-badge font-bold bg-[#FAF5FF] text-[#7C3AED]">
                        CIRCULACIÓ
                      </span>
                    </div>
                    <time className="font-label-md text-label-md text-on-surface-variant">
                      15/10/2026
                    </time>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Retorn de préstec sense incidències. Equip retornat amb alimentador original i bateria al 80%.
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
                    <span className="font-label-md text-label-md">Punt d'atenció: Recepció Poblenou</span>
                  </div>
                </div>
              </div>

              {/* Event 3 */}
              <div className="relative group">
                <div className="absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full bg-surface-tint ring-4 ring-surface-container-lowest flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low transition-all hover:bg-surface-container">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-bold text-on-surface">
                        Optimització tèrmica i programari
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-badge font-bold bg-surface-container-high text-on-surface-variant">
                        RECONDICIONAMENT
                      </span>
                    </div>
                    <time className="font-label-md text-label-md text-on-surface-variant">
                      22/09/2026
                    </time>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Canvi de pasta tèrmica (Artic MX-4), neteja de ventilador i instal·lació de sistema operatiu lliure optimitzat i lleuger preparat per a ús comunitari.
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]">account_circle</span>
                    <span className="font-label-md text-label-md">
                      Responsable voluntari: <strong className="text-on-surface font-semibold">Pau R.</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Event 4 */}
              <div className="relative group">
                <div className="absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full bg-secondary ring-4 ring-surface-container-lowest flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low transition-all hover:bg-surface-container">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-bold text-on-surface">
                        Recepció de donació i esborrat segur
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-badge font-bold bg-secondary-container text-on-secondary-container">
                        ALTA INICIAL
                      </span>
                    </div>
                    <time className="font-label-md text-label-md text-on-surface-variant">
                      14/09/2026
                    </time>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Recepció de donació i esborrat segur certificat NIST. Alta en el registre general de maquinari de REBOOT Share.
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]">verified_user</span>
                    <span className="font-label-md text-label-md">
                      Certificat NIST generat amb ID: NST-24-{device.id.replace('RB-SH-', 'RB')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
