export interface Race {
  idRace?: number;
  nomRace: string;
  prixVentePoulet: number;
  prixPouletParGram: number;
  prixNourritureParGram: number;
  prixOeuf: number;
  tempsIncubation?: number;
}

export interface RaceCroissance {
  idCroissance?: number;
  idRace: number;
  semaine: number;
  variationPoids: number;
  nourritureGram?: number;
}

export interface Lot {
  idLot?: number;
  nomLot: string;
  idRace: number;
  nomRace?: string;
  dateEntree: string;
  ageInitial: number;
  quantiteInitiale: number;
  prixAchatTotal: number;
  lotParent?: number;
  estVendu?: boolean;
}

export interface MortAkoho {
  idMort?: number;
  idLot: number;
  nomLot?: string;
  dateMort: string;
  nombreMort: number;
}

export interface Oeuf {
  idOeuf?: number;
  idLot: number;
  nomLot?: string;
  dateProduction: string;
  nombreOeuf: number;
  typeOeuf: 'Normal' | 'Eclos' | 'NonEclos';
}

export interface Eclosion {
  idEclosion?: number;
  idLotOrigine: number;
  idLotCree?: number;
  nomLotOrigine?: string;
  nomLotCree?: string;
  dateEclosion: string;
  nombreOeufUtilise: number;
  nombrePoussin: number;
}

export interface VentePoulet {
  idVente?: number;
  idLot: number;
  nomLot?: string;
  dateVente: string;
  quantite: number;
  prixUnitaire: number;
}

export interface VenteOeuf {
  idVenteOeuf?: number;
  idLot: number;
  nomLot?: string;
  dateVente: string;
  quantite: number;
  prixUnitaire: number;
}

export interface SuiviLot {
  idLot: number;
  nomLot: string;
  nomRace: string;
  dateEntree: string;
  dateReference: string;
  ageSemaines: number;
  quantiteInitiale: number;
  nombreActuel: number;
  totalMorts: number;
  totalPouletsVendus: number;
  prixAchatTotal: number;
  poidsMoyen: number;
  consommationTotaleParPoulet: number;
  coutNourriture: number;
  valeurVenteLot: number;
  totalOeufs: number;
  totalOeufsEclos: number;
  oeufsRestants: number;
  valeurOeufs: number;
  totalRevenuPoulet: number;
  totalRevenuOeuf: number;
  benefice: number;
  estVendu: boolean;
  lotParent?: number;
}
