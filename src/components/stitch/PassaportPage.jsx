import { useState, useEffect } from 'react';
import { getDeviceImage } from '../../data/imageStorage';

export function PassaportPage({ deviceId, devices, onNavigate }) {
  const [dbPhotoUrl, setDbPhotoUrl] = useState(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Troba el dispositiu seleccionat o un per defecte
  const device = devices.find((d) => d.id === deviceId) || devices[0] || {
    id: 'RB-SH-014',
    type: 'Tauleta',
    brandModel: 'Lenovo Tab M10 Plus (3rd Gen)',
    serial: 'HA179Y2K',
    status: 'Apte',
    receptionDate: '04/10/2026',
    location: 'Fabra i Coats • Ateneu Sant Andreu',
    notes: 'Model TB128XU • Pantalla 10.61" 2K IPS • 4GB RAM / 64GB Emmagatzematge • Android 13 Comunitari net',
  };

  // Carrega la fotografia de l'equip des d'IndexedDB si n'hi ha una de desada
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
    'https://lh3.googleusercontent.com/aida/AEtjO1XS2wsLmDkIg4kpTvSaJ-MiaLrhBe9Q_7iiSzAi8UFxWOLNvbj0nTmn4oHbVNxT0zHcF4rFHBQ3YzdndZj5wdrDPkHupI43P67T0iZcNVgfsR_l47jZpA-zdAAkfuALFvcGvd-qQ_NIsnQx2yEIIjhge4HGGuIGvrkyZEsJAlongDgwMbb4RxjKaxKDQ5YvpVf7QSVWlfmMlNdFP8RVKkC6vXERQdOgFgFortzIsMwUH5YkeSqbDjORUrQ';

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 3000);
    } else {
      alert(`Enllaç al passaport de ${device.id}: ${url}`);
    }
  };

  return (
    <div className="flex flex-col w-full pb-space-2xl">
      <div className="max-w-[80rem] mx-auto w-full flex flex-col gap-space-xl">
        {/* Breadcrumb & Top Bar Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
              <button
                type="button"
                onClick={() => onNavigate('inventari')}
                className="inline-flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                <span>Inventari</span>
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={() => onNavigate('fitxa-dequip')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {device.id}
              </button>
              <span>/</span>
              <span className="text-on-surface font-semibold">Passaport Digital (DPP)</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-space-sm mt-1">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Passaport Digital de l'Equip
              </h1>
              <span className="font-badge text-badge px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant tracking-wider uppercase font-bold">
                DPP v2.4 Compliant
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Certificat de circularitat, estat tècnic i traçabilitat comunitària per a equip compartit
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-space-sm flex-wrap w-full md:w-auto shrink-0">
            <button
              onClick={() => window.print()}
              type="button"
              className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container-high text-on-surface hover:bg-surface-container-low transition-all font-label-lg text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">print</span>
              <span>Imprimir etiqueta QR</span>
            </button>
            <button
              onClick={handleShare}
              type="button"
              className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container-high text-on-surface hover:bg-surface-container-low transition-all font-label-lg text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
              <span>{copiedNotification ? 'Enllaç copiat!' : 'Compartir'}</span>
            </button>
            <button
              onClick={() => window.print()}
              type="button"
              className="inline-flex items-center gap-space-xs px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-surface-container-high hover:text-on-surface transition-all shadow-sm font-label-lg text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Certificat PDF</span>
            </button>
          </div>
        </div>

        {/* Main Identity Card: Asymmetric Feature Hero */}
        <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col lg:flex-row items-stretch gap-space-lg lg:gap-space-xl">
          {/* Device image container */}
          <div className="lg:w-5/12 relative rounded-2xl overflow-hidden bg-surface-container-low min-h-[200px] sm:min-h-[260px] flex items-center justify-center">
            <img
              alt={`Fotografia de ${device.brandModel} en banc de treball REBOOT Share`}
              className="w-full h-full object-cover object-center max-h-[340px]"
              src={dbPhotoUrl || defaultPhoto}
            />
            <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 font-label-md text-label-md text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
              <span className="font-semibold">Equip Verificat</span>
            </div>
            <div className="absolute bottom-4 right-4 bg-primary text-on-primary px-3 py-1 rounded-full font-label-md text-label-md font-bold tracking-wider uppercase">
              CAT: {device.type.toUpperCase()}
            </div>
          </div>

          {/* Device details and circular summary */}
          <div className="lg:w-7/12 flex flex-col justify-between gap-space-lg">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-space-sm mb-2">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-lg text-label-lg px-2.5 py-0.5 rounded-lg bg-surface-container text-on-surface font-semibold tracking-wide font-mono">
                    {device.id}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    • S/N: {device.serial}
                  </span>
                </div>
                {/* Status Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-lg text-label-lg font-bold">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span>Bo / A punt per al préstec</span>
                </div>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                {device.brandModel}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                {device.notes || 'Equip auditat i certificat per al servei de préstec comunitari REBOOT Share.'}
              </p>
            </div>

            {/* Quick Metatags Mosaic */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
              <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col">
                <span className="font-label-md text-label-md text-on-surface-variant">Data d'ingrés</span>
                <span className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  {device.receptionDate ? device.receptionDate.slice(0, 10) : '04/10/2026'}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Donació pública
                </span>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col">
                <span className="font-label-md text-label-md text-on-surface-variant">Cicles de préstec</span>
                <span className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  4 cicles
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  62 dies d'ús total
                </span>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col">
                <span className="font-label-md text-label-md text-on-surface-variant">Punt d'origen</span>
                <span className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold truncate">
                  Fabra i Coats
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 truncate">
                  {device.location || 'Ateneu Sant Andreu'}
                </span>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col">
                <span className="font-label-md text-label-md text-on-surface-variant">Llicència SO</span>
                <span className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  Open AOSP
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Privacitat activa
                </span>
              </div>
            </div>

            {/* Community guarantee stripe */}
            <div className="flex items-center gap-space-md p-space-md rounded-2xl bg-surface-container">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-on-secondary-container">
                <span className="material-symbols-outlined text-[22px]">diversity_3</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                  Equip 100% compartit i d'ús col·lectiu
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Pertany al catàleg públic municipal per a la reducció de la bretxa digital. Gestionat sota cura comunal.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Passport Data Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* Left Column (8 cols): Diagnostic Specs, Data Erasure, and Environmental Lifecycle */}
          <div className="lg:col-span-8 flex flex-col gap-space-lg">
            {/* Module 1: Diagnostic Tests (3/3) */}
            <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col gap-space-md">
              <div className="flex items-center justify-between pb-space-xs flex-wrap gap-2">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-[18px]">rule</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Proves superades (3/3)
                    </h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Banc de verificació de maquinari finalitzat el 12/10/2026
                    </span>
                  </div>
                </div>
                <span className="font-badge text-badge px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-bold">
                  DIAGNOSI 100% APTA
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                {/* Test item 1: Bateria */}
                <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col justify-between gap-space-md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 text-on-surface font-semibold font-label-lg text-label-lg">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        battery_charging_full
                      </span>
                      <span>Bateria</span>
                    </div>
                    <span className="font-badge text-badge text-secondary font-bold">ÒPTIMA</span>
                  </div>

                  {/* SVG Radial Gauge Indicator */}
                  <div className="flex items-center gap-space-sm my-1">
                    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-surface-container-high"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                        <path
                          className="text-secondary"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeDasharray="92, 100"
                          strokeLinecap="round"
                          strokeWidth="3"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[12px] font-extrabold text-on-surface leading-none select-none">
                        92%
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-semibold">
                        7.100 mAh útils
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Descàrrega estable en prova d'estrès
                      </span>
                    </div>
                  </div>

                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Sense sobreescalfament detectable (&lt;34°C en càrrega ràpida).
                  </div>
                </div>

                {/* Test item 2: Pantalla i Touch */}
                <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col justify-between gap-space-md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 text-on-surface font-semibold font-label-lg text-label-lg">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        touch_app
                      </span>
                      <span>Visualització</span>
                    </div>
                    <span className="font-badge text-badge text-secondary font-bold">100% OK</span>
                  </div>

                  <div className="flex flex-col gap-1 my-1">
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Matriu 2000×1200
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Sense píxels morts ni taques
                    </span>
                    <div className="w-full bg-surface-container-high rounded-full h-1.5 mt-2">
                      <div className="bg-secondary h-1.5 rounded-full w-full"></div>
                    </div>
                  </div>

                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Panell tàctil capacitiu calibrat en 10 punts simultanis. Vidre net.
                  </div>
                </div>

                {/* Test item 3: Connectivitat & Àudio */}
                <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col justify-between gap-space-md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 text-on-surface font-semibold font-label-lg text-label-lg">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        sensors
                      </span>
                      <span>Sensors &amp; Ports</span>
                    </div>
                    <span className="font-badge text-badge text-secondary font-bold">VERIFICAT</span>
                  </div>

                  <div className="flex flex-col gap-1 my-1">
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Mòduls complets
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Wi-Fi ac • BT 5.0 • Jack 3.5mm
                    </span>
                    <div className="w-full bg-surface-container-high rounded-full h-1.5 mt-2">
                      <div className="bg-secondary h-1.5 rounded-full w-full"></div>
                    </div>
                  </div>

                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    4 altaveus Dolby Atmos operatius. Càmera frontal i micròfon provats.
                  </div>
                </div>
              </div>
            </div>

            {/* Module 2: Data Sanitization (Esborrat de dades verificat) */}
            <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col gap-space-md">
              <div className="flex items-start justify-between flex-wrap gap-space-sm">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-[18px]">enhanced_encryption</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Esborrat de Dades Certificat
                    </h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Garantia total de privacitat per als usuaris anteriors i posteriors
                    </span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-[16px]">lock_reset</span>
                  <span>Residu zero de dades personals</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mt-1">
                <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">Estàndard aplicat</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">NIST 800-88 R1</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Purge / Cryptographic Erase</span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">Data d'execució</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">12/10/2026</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Hora: 11:42 CEST</span>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">Signatura tècnica</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">REBOOT Lab #04</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Hash SHA-256 certificat</span>
                </div>
              </div>

              <div className="bg-surface-container-low/70 rounded-2xl p-space-md flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-secondary text-[22px] shrink-0">check_circle</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Tots els blocs flash d'emmagatzematge han estat sobreescrits i restaurats a valors de fàbrica amb una imatge neta verificada pel servei d'auditoria tecnològica ciutadana.
                </p>
              </div>
            </div>

            {/* Module 3: Environmental Impact Metric (Pendent de calcular) */}
            <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col gap-space-md">
              <div className="flex items-center justify-between flex-wrap gap-space-sm">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-[18px]">nest_eco_leaf</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Mètrica d'Impacte Ambiental i Circularitat
                    </h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Avaluació de Cicle de Vida (ACV) d'acord amb el marc europeu DPP
                    </span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-[16px]">pending</span>
                  <span>Pendent de calcular</span>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col md:flex-row items-center gap-space-md">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[24px]">science</span>
                </div>
                <div className="flex-1 flex flex-col gap-0.5">
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                    Model d'avaluació en calibració (Curs 2026-2027)
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    Per respectar el rigor metodològic i evitar el <em>greenwashing</em> o xifres no auditades de CO2eq/e-waste, el model empíric per a tauletes d'origen mixt s'està calibrant conjuntament amb la xarxa universitària pública. Els indicadors estaran disponibles abans del tancament del primer trimestre de 2027.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Loan Terms, Verification QR & Custody Card */}
          <div className="lg:col-span-4 flex flex-col gap-space-lg">
            {/* Module 4: Loan Conditions (Condicions del préstec) */}
            <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm pb-space-xs">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Condicions del Préstec
                </h3>
              </div>

              {/* Schedule snapshot */}
              <div className="space-y-space-sm">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      schedule
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">Durada màxima</span>
                  </div>
                  <span className="font-label-lg text-label-lg text-on-surface font-bold">
                    15 dies naturals
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      event_available
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">Retorn estimat</span>
                  </div>
                  <span className="font-label-lg text-label-lg text-secondary font-bold">
                    28/10/2026
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      category
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">Modalitat</span>
                  </div>
                  <span className="font-label-md text-label-md text-on-surface font-medium text-right max-w-[130px]">
                    Inclusió digital i formació
                  </span>
                </div>
              </div>

              {/* Accessories checklist */}
              <div className="flex flex-col gap-2 pt-1">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-bold">
                  Accessoris inclosos
                </span>
                <div className="space-y-1.5 font-body-sm text-body-sm text-on-surface">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                    <span>Carregador ràpid original 20W</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                    <span>Cable USB-C trenat reforçat (1.2m)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                    <span>Funda protectora encoixinada reciclada</span>
                  </div>
                </div>
              </div>

              {/* Collective care pledge */}
              <div className="p-space-md rounded-2xl bg-secondary-container/30 flex items-start gap-space-sm">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                  handshake
                </span>
                <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant leading-snug">
                  <strong>Compromís de cura col·lectiva:</strong> Si us plau, retorna l'equip en les mateixes condicions per garantir que una altra persona en pugui disposar immediatament.
                </p>
              </div>

              <button
                type="button"
                onClick={() => alert(`S'ha iniciat el procés d'assignació per a l'equip ${device.id}`)}
                className="w-full py-3 rounded-full bg-primary text-on-primary hover:bg-surface-container-high hover:text-on-surface font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">add_box</span>
                <span>Assignar nou préstec</span>
              </button>
            </div>

            {/* Module 5: Physical QR Tag & Digital Passport Scan */}
            <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col items-center text-center gap-space-md">
              <div className="flex flex-col items-center gap-1">
                <span className="font-badge text-badge px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface font-bold">
                  ETIQUETA FÍSICA RFID / QR
                </span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Escaneig de Mostrador
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Traçabilitat instantània al punt de recollida o devolució
                </p>
              </div>

              {/* Clean Minimalist QR Code SVG */}
              <div className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm border border-surface-container-high/60 flex flex-col items-center gap-space-sm">
                <svg className="w-44 h-44 text-primary" fill="currentColor" viewBox="0 0 140 140">
                  {/* Finder top-left */}
                  <rect fill="currentColor" height="35" rx="6" width="35" x="10" y="10" />
                  <rect fill="#ffffff" height="23" rx="3" width="23" x="16" y="16" />
                  <rect fill="currentColor" height="11" rx="2" width="11" x="22" y="22" />
                  {/* Finder top-right */}
                  <rect fill="currentColor" height="35" rx="6" width="35" x="95" y="10" />
                  <rect fill="#ffffff" height="23" rx="3" width="23" x="101" y="16" />
                  <rect fill="currentColor" height="11" rx="2" width="11" x="107" y="22" />
                  {/* Finder bottom-left */}
                  <rect fill="currentColor" height="35" rx="6" width="35" x="10" y="95" />
                  <rect fill="#ffffff" height="23" rx="3" width="23" x="16" y="101" />
                  <rect fill="currentColor" height="11" rx="2" width="11" x="22" y="107" />
                  {/* Central & Alignment Pattern Bits */}
                  <rect height="7" rx="1.5" width="7" x="52" y="15" />
                  <rect height="7" rx="1.5" width="7" x="64" y="15" />
                  <rect height="7" rx="1.5" width="7" x="76" y="15" />
                  <rect height="14" rx="1.5" width="7" x="52" y="28" />
                  <rect height="7" rx="1.5" width="14" x="64" y="35" />
                  <rect height="7" rx="1.5" width="7" x="83" y="28" />
                  <rect height="7" rx="1.5" width="7" x="15" y="52" />
                  <rect height="7" rx="1.5" width="14" x="28" y="52" />
                  <rect height="7" rx="1.5" width="20" x="15" y="65" />
                  <rect height="10" rx="1.5" width="7" x="22" y="78" />
                  {/* Core body cluster */}
                  <rect height="12" rx="2" width="12" x="52" y="52" />
                  <rect height="7" rx="1.5" width="7" x="70" y="52" />
                  <rect height="7" rx="1.5" width="14" x="83" y="52" />
                  <rect height="12" rx="1.5" width="7" x="103" y="52" />
                  <rect height="7" rx="1.5" width="12" x="117" y="52" />
                  <rect height="18" rx="1.5" width="7" x="52" y="70" />
                  <rect height="12" rx="2" width="12" x="65" y="70" />
                  <rect height="7" rx="1.5" width="7" x="83" y="70" />
                  <rect height="7" rx="1.5" width="14" x="97" y="70" />
                  <rect height="12" rx="2" width="12" x="117" y="65" />
                  {/* Bottom right data cluster */}
                  <rect height="7" rx="1.5" width="14" x="52" y="95" />
                  <rect height="14" rx="1.5" width="7" x="72" y="95" />
                  <rect height="7" rx="1.5" width="12" x="85" y="95" />
                  <rect height="7" rx="1.5" width="7" x="103" y="95" />
                  <rect height="7" rx="1.5" width="12" x="117" y="95" />
                  <rect height="14" rx="1.5" width="7" x="52" y="108" />
                  <rect height="7" rx="1.5" width="14" x="65" y="115" />
                  <rect height="14" rx="1.5" width="7" x="85" y="108" />
                  <rect height="7" rx="1.5" width="20" x="98" y="115" />
                  <rect height="14" rx="1.5" width="7" x="124" y="108" />
                </svg>
                <span className="font-label-md text-label-md font-mono text-on-surface-variant tracking-wider">
                  reboot.cat/p/{device.id}
                </span>
              </div>

              <div className="flex flex-col gap-1 w-full text-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  ID Físic imprès: <strong>{device.id}-BCN</strong>
                </span>
                <span className="font-label-md text-label-md text-secondary flex items-center justify-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  Sincronitzat amb el catàleg central
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom History & Custody Log */}
        <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-space-lg shadow-sm border border-surface-container-high/60 flex flex-col gap-space-md">
          <div className="flex items-center justify-between flex-wrap gap-space-sm pb-space-xs">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[18px]">history</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Registre de Custòdia i Intervencions
              </h3>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Mostrant les últimes 3 actualitzacions del passaport
            </span>
          </div>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-left font-body-sm text-body-sm min-w-[560px]">
              <thead>
                <tr className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider bg-surface-container-low/60 rounded-xl">
                  <th className="py-3 px-4 rounded-l-xl">Data</th>
                  <th className="py-3 px-4">Acció realitzada</th>
                  <th className="py-3 px-4">Operador / Node</th>
                  <th className="py-3 px-4">Document / Test</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Estat resultant</th>
                </tr>
              </thead>
              <tbody className="divide-y-0 text-on-surface">
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3 px-4 font-medium">12/10/2026</td>
                  <td className="py-3 px-4">
                    Esborrat criptogràfic de dades &amp; Diagnosi completa de bateria
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">
                    Tècnic M. Camps (Node Sant Andreu)
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 font-label-md text-label-md text-primary font-semibold hover:underline cursor-pointer">
                      <span className="material-symbols-outlined text-[15px]">description</span> CERT-8812
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full font-label-md text-label-md bg-secondary-container text-on-secondary-container font-bold">
                      A punt per al préstec
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3 px-4 font-medium">28/09/2026</td>
                  <td className="py-3 px-4">
                    Retorn de préstec d'inclusió formativa (Taller d'alfabetització)
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">
                    Biblioteca Ignasi Iglésias
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 font-label-md text-label-md text-primary font-semibold hover:underline cursor-pointer">
                      <span className="material-symbols-outlined text-[15px]">description</span> REC-5521
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full font-label-md text-label-md bg-surface-container text-on-surface-variant font-medium">
                      En revisió
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3 px-4 font-medium">04/10/2026</td>
                  <td className="py-3 px-4">
                    Alta d'inventari com a recurs compartit comunitari
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">
                    REBOOT Central Barcelona
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 font-label-md text-label-md text-primary font-semibold hover:underline cursor-pointer">
                      <span className="material-symbols-outlined text-[15px]">description</span> REG-0140
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full font-label-md text-label-md bg-surface-container text-on-surface-variant font-medium">
                      Inventariat
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
