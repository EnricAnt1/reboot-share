export const STATUSES = ['En prova', 'Apte', 'Diagnosi', 'Prestat'];

export const INITIAL_DEVICES = [
  {
    id: 'RB-SH-014',
    type: 'Portàtil',
    brandModel: 'Lenovo ThinkPad L13',
    serial: 'HA179Y2K',
    status: 'Apte',
    receptionDate: '04/10/2026',
    location: 'Prestatge A2 - Punt Comunitari Poblenou',
    updatedAt: '09/11/2026',
    notes: 'Revisat i preparat amb programari bàsic lliure.'
  },
  {
    id: 'RB-SH-015',
    type: 'Tauleta',
    brandModel: 'Apple iPad 9a Gen',
    serial: 'DMQX9234KL',
    status: 'En prova',
    receptionDate: '12/10/2026',
    location: 'Banc de prova Taller 1',
    updatedAt: '08/11/2026',
    notes: 'Comprovació de rendiment de bateria.'
  },
  {
    id: 'RB-SH-008',
    type: 'Portàtil',
    brandModel: 'Dell Latitude 5420',
    serial: 'DL-5420-CAT9',
    status: 'Diagnosi',
    receptionDate: '28/09/2026',
    location: 'Àrea de reparació',
    updatedAt: '05/11/2026',
    notes: 'Pendent de substitució de teclat.'
  },
  {
    id: 'RB-SH-022',
    type: 'Portàtil',
    brandModel: 'HP ProBook 450 G8',
    serial: '5CD1234XYZ',
    status: 'Prestat',
    receptionDate: '15/09/2026',
    location: 'En cessió activa',
    updatedAt: '01/11/2026',
    notes: 'Cedit a l\'Ateneu Popular per a tallers d\'alfabetització digital.'
  },
  {
    id: 'RB-SH-003',
    type: 'Tauleta',
    brandModel: 'Samsung Galaxy Tab A8',
    serial: 'SMX200-8841',
    status: 'Apte',
    receptionDate: '02/10/2026',
    location: 'Prestatge B1',
    updatedAt: '03/11/2026',
    notes: 'Bateria i pantalla 100% operatives.'
  },
  {
    id: 'RB-SH-031',
    type: 'Portàtil',
    brandModel: 'ASUS VivoBook 15',
    serial: 'AS-VV15-7721',
    status: 'Apte',
    receptionDate: '10/10/2026',
    location: 'Prestatge A3',
    updatedAt: '07/11/2026',
    notes: 'Instal·lat sistema operatiu lliure i paquet ofimàtic.'
  }
];

export const STATUS_CONFIG = {
  'Apte': {
    label: 'Apte',
    description: 'A punt per a cessió o ús immediat',
    color: '#006d30',
    bgColor: '#92f5a4',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
  },
  'En prova': {
    label: 'En prova',
    description: 'En fase de test i control de qualitat',
    color: '#191c1d',
    bgColor: '#e7e8e9',
    badgeClass: 'bg-surface-container-high text-on-surface',
  },
  'Diagnosi': {
    label: 'Diagnosi',
    description: 'En revisió tècnica d\'incidències',
    color: '#00174b',
    bgColor: '#dbe1ff',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
  'Prestat': {
    label: 'Prestat',
    description: 'Actualment cedit en préstec actiu',
    color: '#131b2e',
    bgColor: '#dae2fd',
    badgeClass: 'bg-primary-fixed text-on-primary-fixed',
  }
};
