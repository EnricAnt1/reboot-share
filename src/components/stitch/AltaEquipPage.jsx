import { useState, useMemo, useRef } from 'react';
import { saveDeviceImage } from '../../data/imageStorage';

function getNextDeviceId(devices) {
  let maxNum = 0;
  devices.forEach((d) => {
    const match = d.id.match(/^RB-SH-(\d+)$/i);
    if (match) {
      const num = parseInt(match[1], 10);
      if (!isNaN(num) && num > maxNum) {
        maxNum = num;
      }
    }
  });
  const nextNum = maxNum + 1;
  return `RB-SH-${String(nextNum).padStart(3, '0')}`;
}

export function AltaEquipPage({ devices, onAddDevice, onNavigate }) {
  const [deviceType, setDeviceType] = useState('Portàtil');
  const [brandModel, setBrandModel] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [visualState, setVisualState] = useState('molt_bo');
  const [observations, setObservations] = useState('');
  const [error, setError] = useState('');

  // Fotografia de l'equip i emmagatzematge a IndexedDB
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

  const nextId = useMemo(() => getNextDeviceId(devices), [devices]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('El fitxer seleccionat ha de ser una imatge (JPG, PNG, WebP).');
        return;
      }
      setPhotoFile(file);
      const previewUrl = URL.createObjectURL(file);
      setPhotoPreview(previewUrl);
      setError('');
    }
  };

  const handleRemovePhoto = () => {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!brandModel.trim()) {
      setError('Heu d\'indicar la marca i el model del dispositiu.');
      return;
    }

    // Desa la fotografia a IndexedDB usant Blob / File associat al nou ID
    if (photoFile) {
      try {
        await saveDeviceImage(nextId, photoFile);
      } catch (err) {
        console.error('Error desant foto a IndexedDB:', err);
      }
    }

    const newDevice = {
      id: nextId,
      type: deviceType,
      brandModel: brandModel.trim(),
      serial: serialNumber.trim() || `SN-${Date.now().toString().slice(-6)}`,
      status: 'En prova',
      receptionDate: new Date().toLocaleDateString('ca-ES'),
      location: 'Banc de recepció - Taller Central',
      updatedAt: new Date().toLocaleDateString('ca-ES'),
      notes: observations.trim() || 'Equip ingressat i catalogat al taller de diagnosi.',
      visualGrade: visualState,
      hasPhoto: Boolean(photoFile),
      photoName: photoFile ? photoFile.name : null,
    };

    onAddDevice(newDevice);
    onNavigate('inventari');
  };

  const deviceTypes = [
    { id: 'Portàtil', label: 'Portàtil', icon: 'laptop_chromebook' },
    { id: 'Tauleta', label: 'Tauleta', icon: 'tablet_mac' },
    { id: 'Sobretaula', label: 'Sobretaula', icon: 'desktop_windows' },
    { id: 'Perifèrics', label: 'Perifèrics', icon: 'keyboard' },
  ];

  const visualStates = [
    {
      id: 'molt_bo',
      title: 'Molt bo / Sense rascades evidents',
      badge: 'Grau A',
      badgeClass: 'bg-secondary-container text-on-secondary-container',
      desc: 'Xassís impol·lut, pantalla intacta, connectors nets i sense signes d\'impacte.',
    },
    {
      id: 'bo',
      title: 'Bo amb desgast lleu',
      badge: 'Grau B',
      badgeClass: 'bg-surface-container-highest text-on-surface',
      desc: 'Petites marques d\'ús freqüent, rascades superficials que no afecten l\'ergonomia.',
    },
    {
      id: 'desgast_visible',
      title: 'Desgast visible / requereix neteja profunda',
      badge: 'Neteja Prioritària',
      badgeClass: 'bg-amber-100 text-amber-900',
      desc: 'Resta d\'adhesius, pols acumulada a ventilacions o marques pronunciades a les tecles.',
    },
    {
      id: 'danys_menors',
      title: 'Danys físics menors',
      badge: 'Revisió mecànica',
      badgeClass: 'bg-error-container text-on-error-container',
      desc: 'Cantonades colpejades, frontissa amb resistència irregular o cargols solts.',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-space-2xl">
      {/* Breadcrumb & Process Badge */}
      <div className="flex flex-wrap items-start sm:items-center justify-between gap-space-sm mb-space-lg">
        <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
          <button
            type="button"
            onClick={() => onNavigate('inventari')}
            className="flex items-center gap-1 hover:text-on-surface cursor-pointer bg-transparent border-0 p-0 text-inherit"
          >
            <span className="material-symbols-outlined text-[16px]">devices</span>
            <span>Inventari</span>
          </button>
          <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
          <span className="text-on-surface font-semibold">Recepció &amp; Registre</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/50 text-on-secondary-container font-label-md text-label-md">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="hidden sm:inline">Pas 1 de 2: Registre inicial de maquinari</span>
          <span className="sm:hidden">Pas 1 de 2</span>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter items-start">
        {/* Primary Card: Intake Form */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-[0_4px_24px_-2px_rgba(15,23,42,0.06)] p-4 sm:p-space-lg md:p-space-xl">
          {/* Header */}
          <div className="mb-space-xl">
            <div className="flex items-center gap-2 text-secondary mb-2">
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              <span className="font-label-lg text-label-lg uppercase tracking-wider text-secondary font-bold">
                Catalogació Circular
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
                Alta d'un nou equip
              </h1>
              <span className="font-mono font-bold text-primary bg-surface-container px-3 py-1 rounded-md text-sm">
                ID: {nextId}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
              Introdueix les dades bàsiques del dispositiu per incorporar-lo al procés de diagnosi i catàleg comunitari.
            </p>
          </div>

          {error && (
            <div className="mb-space-md p-space-md rounded-DEFAULT bg-red-50 border border-red-200 text-red-800 flex items-center gap-2 text-sm font-medium">
              <span className="material-symbols-outlined text-[20px] text-red-600">error</span>
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-space-xl" onSubmit={handleSubmit}>
            {/* Field 1: Tipus d'equip */}
            <div>
              <div className="flex items-center justify-between mb-space-sm">
                <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5">
                  <span>Tipus d'equip</span>
                  <span className="text-error">*</span>
                </label>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Selecciona una categoria
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
                {deviceTypes.map((type) => {
                  const isSelected = deviceType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setDeviceType(type.id)}
                      className={`relative flex flex-col items-center text-center p-space-md rounded-DEFAULT cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-surface-container ring-2 ring-primary'
                          : 'bg-surface-container-low hover:bg-surface-container ring-2 ring-transparent'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                          isSelected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-lowest text-on-surface'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[22px]">{type.icon}</span>
                      </div>
                      <span className={`font-label-md text-label-md text-on-surface ${isSelected ? 'font-bold' : 'font-medium'}`}>
                        {type.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Field 2 & 3: Marca / Model i Número de sèrie */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              {/* Marca / Model */}
              <div className="flex flex-col">
                <label
                  className="font-label-lg text-label-lg text-on-surface font-semibold mb-space-xs flex items-center gap-1"
                  htmlFor="brand_model"
                >
                  <span>Marca / Model</span>
                  <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    id="brand_model"
                    type="text"
                    value={brandModel}
                    onChange={(e) => {
                      setBrandModel(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ex: Lenovo ThinkPad T480, iPad 9a Gen"
                    required
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline rounded-DEFAULT px-space-md py-space-sm font-body-sm text-body-sm transition-all focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_#000000]"
                  />
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant mt-1.5">
                  Indica el model comercial complet per facilitar la cerca de recanvis.
                </span>
              </div>

              {/* Número de sèrie */}
              <div className="flex flex-col">
                <label
                  className="font-label-lg text-label-lg text-on-surface font-semibold mb-space-xs flex items-center gap-1"
                  htmlFor="serial_number"
                >
                  <span>Número de sèrie (S/N)</span>
                  <span className="text-on-surface-variant text-xs">(opcional)</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    id="serial_number"
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    placeholder="S/N gravat al xassís o identificador de fabricant"
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline rounded-DEFAULT px-space-md py-space-sm font-body-sm text-body-sm transition-all focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_#000000]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSerialNumber(`SN-RB${Math.floor(100000 + Math.random() * 900000)}`);
                    }}
                    className="absolute right-2 p-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                    title="Generar S/N automàtic"
                  >
                    <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                  </button>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant mt-1.5">
                  Trobaràs aquest codi a la part inferior del xassís o sota la bateria.
                </span>
              </div>
            </div>

            {/* Field 4: Estat visual de l'arribada */}
            <div>
              <div className="mb-space-sm">
                <label className="font-label-lg text-label-lg text-on-surface font-semibold flex items-center gap-1.5">
                  <span>Estat visual de l'arribada</span>
                  <span className="text-error">*</span>
                </label>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Classificació visual per establir la prioritat en el taller de diagnosi
                </span>
              </div>

              {/* Radio Options Stack */}
              <div className="space-y-space-xs">
                {visualStates.map((st) => {
                  const isChecked = visualState === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setVisualState(st.id)}
                      className={`w-full flex items-start gap-space-md p-space-md rounded-DEFAULT cursor-pointer transition-all text-left ${
                        isChecked
                          ? 'bg-surface-container ring-1 ring-primary'
                          : 'bg-surface-container-low hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name="visual_state"
                        checked={isChecked}
                        onChange={() => setVisualState(st.id)}
                        className="mt-1 w-4 h-4 text-primary accent-primary cursor-pointer"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                            {st.title}
                          </span>
                          <span className={`font-badge text-badge px-2 py-0.5 rounded-full font-bold ${st.badgeClass}`}>
                            {st.badge}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          {st.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Observacions visuals addicionals */}
              <div className="mt-space-md">
                <label
                  className="font-label-md text-label-md text-on-surface font-semibold mb-space-xs block"
                  htmlFor="observations"
                >
                  Observacions visuals addicionals (opcional)
                </label>
                <textarea
                  id="observations"
                  rows={3}
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Anota detalls com ara: manca un peu de goma inferior, pantalla té protector de vidre, inclou funda original..."
                  className="w-full bg-surface-container-low text-on-surface placeholder:text-outline rounded-DEFAULT px-space-md py-space-sm font-body-sm text-body-sm transition-all focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_#000000] resize-y"
                />
              </div>
            </div>

            {/* Visual Inspection Preview / Photo Checklist & IndexedDB Uploader */}
            <div className="p-space-md rounded-DEFAULT bg-surface-container-low flex flex-col gap-space-md">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                id="device-photo-input"
              />

              {!photoPreview ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md">
                  <div className="flex items-center gap-space-md">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-on-surface-variant shrink-0 shadow-sm">
                      <span className="material-symbols-outlined text-[24px]">add_a_photo</span>
                    </div>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface font-semibold block">
                        Fotografia de recepció (opcional)
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Adjunta una imatge del dispositiu des del teu equip. Es desarà a IndexedDB com a Blob/File.
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="shrink-0 px-space-md py-space-sm rounded-full bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-surface hover:shadow transition-all flex items-center gap-1.5 cursor-pointer border border-surface-container-high"
                  >
                    <span className="material-symbols-outlined text-[16px]">upload</span>
                    <span>Pujar fotografia</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-xl border border-secondary/30">
                  <div className="flex items-center gap-space-md">
                    <img
                      src={photoPreview}
                      alt="Previsualització de l'equip"
                      className="w-16 h-16 rounded-xl object-cover border border-surface-container-high shadow-sm"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-label-lg text-label-lg text-on-surface font-semibold truncate max-w-[220px]">
                          {photoFile?.name}
                        </span>
                        <span className="font-badge text-badge px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-bold">
                          IndexedDB actiu
                        </span>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant block mt-0.5">
                        {photoFile ? `${(photoFile.size / 1024).toFixed(1)} KB • ${photoFile.type || 'Imatge'}` : ''}
                      </span>
                      <span className="text-xs text-secondary font-medium">
                        ✓ Imatge a punt per desar-se com a Blob a IndexedDB
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors cursor-pointer border-0"
                    >
                      Canviar foto
                    </button>
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="px-3 py-1.5 rounded-full text-error hover:bg-red-50 font-label-md text-label-md transition-colors cursor-pointer border-0"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Buttons */}
            <div className="pt-space-md flex flex-col-reverse sm:flex-row items-center justify-end gap-space-md border-t border-surface-container-low">
              <button
                type="button"
                onClick={() => onNavigate('inventari')}
                className="w-full sm:w-auto px-5 py-3 rounded-full text-slate-600 hover:text-slate-900 font-medium font-body-sm text-body-sm transition-colors text-center cursor-pointer bg-transparent border-0"
              >
                Cancel·lar
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold font-body-sm text-body-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer border-0"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Registrar equip i iniciar diagnosi</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Volunteer Onboarding Guide & Tips */}
        <div className="lg:col-span-4 flex flex-col gap-space-lg">
          {/* Checklist Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 sm:p-space-lg">
            <div className="flex items-center gap-2 text-on-surface mb-space-md">
              <span className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined text-[18px]">fact_check</span>
              </span>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Guia ràpida de recepció
                </h2>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Protocol bàsic per a voluntaris
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Abans d'enviar el maquinari al banc de treball, assegura't de repassar aquests tres punts clau:
            </p>
            <ul className="space-y-space-md p-0 list-none">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-secondary font-label-md text-label-md font-bold shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold block">
                    Comprova el carregador
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Verifica el voltatge i amperatge original. Si no porta adaptador compatible, anota-ho a les observacions.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-secondary font-label-md text-label-md font-bold shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold block">
                    Adhesius i marques personals
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Revisa si hi ha etiquetes amb noms personals o identificadors corporatius que calgui retirar durant la neteja.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-secondary font-label-md text-label-md font-bold shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold block">
                    Identificador de donant
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Associa el codi de donació o el rebut d'entrega signat pel donant particular o l'entitat col·laboradora.
                  </p>
                </div>
              </li>
            </ul>
            <div className="mt-space-lg p-space-sm rounded-DEFAULT bg-surface-container-low flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-outline text-[20px] shrink-0">info</span>
              <span className="font-label-md text-label-md text-on-surface-variant leading-snug">
                Un cop donat d'alta, el dispositiu generarà automàticament una etiqueta QR de traçabilitat interna.
              </span>
            </div>
          </div>

          {/* Technical Station Workflow Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 sm:p-space-lg">
            <div className="flex items-center justify-between mb-space-sm">
              <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                Cua de diagnosi avui
              </span>
              <span className="font-badge text-badge px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-bold">
                Taller obert
              </span>
            </div>
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px]">schedule</span>
                  <span className="font-body-sm text-body-sm text-on-surface">Equips pendents d'inspecció</span>
                </div>
                <span className="font-label-lg text-label-lg text-on-surface font-bold">
                  {devices.filter((d) => d.status === 'En prova').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]">check_box</span>
                  <span className="font-body-sm text-body-sm text-on-surface">Banc de proves operatiu</span>
                </div>
                <span className="font-label-lg text-label-lg text-secondary font-bold">Lliure</span>
              </div>
            </div>

            {/* Visual Graphic: Diagram of Stages */}
            <div className="mt-space-md pt-space-sm border-t border-surface-container-low">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider block mb-2 font-bold text-xs">
                Flux de reacondicionament
              </span>
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-label-md">
                <span className="px-2 py-1 rounded bg-primary text-on-primary font-semibold">1. Alta</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                <span className="px-2 py-1 rounded bg-surface-container text-on-surface">2. BIOS &amp; Disc</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                <span className="px-2 py-1 rounded bg-surface-container text-on-surface">3. Préstec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
