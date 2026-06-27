export interface Anamnese {
  diabete: boolean;
  hypertension: boolean;
  asthme: boolean;
  maladies_cardiaques: boolean;
  tuberculose: boolean;
  vih_sida: boolean;
  drepanocytose: boolean;
  epilepsie: boolean;
  cancer: boolean;
  insuffisance_renale: boolean;
  autre_maladie: string;
  diabete_familial: boolean;
  cancer_familial: boolean;
  hypertension_familiale: boolean;
  maladies_cardiaques_familiales: boolean;
  allergies: string;
  fumeur: boolean;
  alcool: boolean;
  activite_physique: 'aucune' | 'moderee' | 'intense';
  profession: string;
  notes_complementaires: string;
}

export interface Patient {
  id?: number;
  numero_patient: string;
  nom: string;
  prenom: string;
  date_naissance: string;
  telephone: string;
  adresse: string;
  groupe_sanguin: string;
   allergies?: string;
   est_actif?: boolean;
  date_creation?: string;
  anamnese?: Anamnese;
  dossier?: { id: number };
}
