import { useState, useEffect } from 'react';
import { INITIAL_DEVICES } from './data/devices';
import { StitchHeader } from './components/stitch/StitchHeader';
import { StitchFooter } from './components/stitch/StitchFooter';
import { InventariPage } from './components/stitch/InventariPage';

const STORAGE_KEY = 'reboot_share_devices_inventory';

export default function App() {
  const [devices, setDevices] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Error llegint dades de localStorage:', error);
    }
    return INITIAL_DEVICES;
  });

  const [currentView, setCurrentView] = useState('inventari');
  const [selectedDeviceId, setSelectedDeviceId] = useState('RB-SH-014');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Sincronització automàtica amb localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
    } catch (error) {
      console.error('Error desant dades a localStorage:', error);
    }
  }, [devices]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3500);
  };

  const handleUpdateStatus = (deviceId, newStatus) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === deviceId ? { ...d, status: newStatus } : d))
    );
    showToast(`S'ha actualitzat l'estat de ${deviceId} a "${newStatus}".`);
  };

  // eslint-disable-next-line no-unused-vars
  const handleAddDevice = (newDevice) => {
    setDevices((prev) => [newDevice, ...prev]);
    showToast(`S'ha registrat el dispositiu ${newDevice.id} correctament.`);
  };

  const handleDeleteDevice = (deviceId) => {
    const confirmed = window.confirm(
      `Esteu segurs que voleu eliminar el dispositiu ${deviceId} de l'inventari?`
    );
    if (!confirmed) return;

    setDevices((prev) => prev.filter((d) => d.id !== deviceId));
    showToast(`S'ha eliminat el dispositiu ${deviceId} de l'inventari.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body-md antialiased">
      {/* Google Stitch Top Navigation */}
      <StitchHeader
        currentView={currentView}
        onNavigate={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="w-full pt-18 min-h-screen bg-background flex-1">
        <div className="max-w-[80rem] mx-auto px-margin py-space-xl">
          {currentView === 'inventari' && (
            <InventariPage
              devices={devices}
              onNavigate={setCurrentView}
              onSelectDevice={setSelectedDeviceId}
              onUpdateStatus={handleUpdateStatus}
              onDeleteDevice={handleDeleteDevice}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}

          {/* Placeholders for subsequent pages during step-by-step review */}
          {currentView === 'alta-dequip' && (
            <div className="bg-surface-container-lowest rounded-lg shadow-sm p-space-2xl text-center">
              <span className="material-symbols-outlined text-4xl text-secondary mb-2">
                add_circle
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Alta d'un nou equip
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto mt-2 mb-space-lg">
                Pàgina 2 del disseny Stitch (es desenvoluparà un cop revisat l'Inventari).
              </p>
              <button
                type="button"
                onClick={() => setCurrentView('inventari')}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg"
              >
                Tornar a l'Inventari
              </button>
            </div>
          )}

          {currentView === 'fitxa-dequip' && (
            <div className="bg-surface-container-lowest rounded-lg shadow-sm p-space-2xl text-center">
              <span className="material-symbols-outlined text-4xl text-primary mb-2">
                fact_check
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Fitxa de vida de l'equip ({selectedDeviceId})
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto mt-2 mb-space-lg">
                Pàgina 3 del disseny Stitch (es desenvoluparà en el següent pas).
              </p>
              <button
                type="button"
                onClick={() => setCurrentView('inventari')}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg"
              >
                Tornar a l'Inventari
              </button>
            </div>
          )}

          {currentView === 'passaport' && (
            <div className="bg-surface-container-lowest rounded-lg shadow-sm p-space-2xl text-center">
              <span className="material-symbols-outlined text-4xl text-secondary mb-2">
                verified
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Passaport Digital de l'Equip (DPP) - {selectedDeviceId}
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto mt-2 mb-space-lg">
                Pàgina 4 del disseny Stitch (es desenvoluparà en el següent pas).
              </p>
              <button
                type="button"
                onClick={() => setCurrentView('inventari')}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg"
              >
                Tornar a l'Inventari
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Google Stitch Footer */}
      <StitchFooter />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-surface-container-lowest text-on-surface px-4 py-3 rounded-DEFAULT border border-surface-container-high shadow-lg text-body-sm font-medium animate-bounce">
          <span className="text-secondary font-bold">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
