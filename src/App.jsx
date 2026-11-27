import { useState, useEffect } from 'react';
import { INITIAL_DEVICES } from './data/devices';
import { StitchHeader } from './components/StitchHeader';
import { StitchFooter } from './components/StitchFooter';
import { InventariPage } from './components/InventariPage';
import { AltaEquipPage } from './components/AltaEquipPage';
import { FitxaVidaPage } from './components/FitxaVidaPage';
import { PassaportPage } from './components/PassaportPage';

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
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-space-md sm:py-space-xl">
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

          {currentView === 'alta-dequip' && (
            <AltaEquipPage
              devices={devices}
              onAddDevice={handleAddDevice}
              onNavigate={setCurrentView}
            />
          )}

          {currentView === 'fitxa-dequip' && (
            <FitxaVidaPage
              deviceId={selectedDeviceId}
              devices={devices}
              onNavigate={setCurrentView}
              onUpdateStatus={handleUpdateStatus}
            />
          )}

          {currentView === 'passaport' && (
            <PassaportPage
              deviceId={selectedDeviceId}
              devices={devices}
              onNavigate={setCurrentView}
            />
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
