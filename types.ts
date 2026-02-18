
export enum Category {
  ANTIBIOTIC = 'Antibiotic',
  STEROID = 'Steroid',
  PAINKILLER = 'Painkiller',
  ALLERGY = 'Allergy',
  OTC = 'OTC',
  PRESCRIPTION = 'Prescription',
  GENERAL = 'General'
}

export enum StockStatus {
  IN_STOCK = 'In Stock',
  LOW = 'Low',
  OUT_OF_STOCK = 'Out of Stock'
}

export enum FormFactor {
  TABLET = 'Tablet',
  SYRUP = 'Syrup',
  OINTMENT = 'Ointment',
  INJECTION = 'Injection',
  OTHER = 'Other'
}

export interface Medicine {
  id: string;
  name: string;
  alphabet_letter: string;
  uses: string;
  benefits: string;
  ingredients: string;
  dosage: string;
  side_effects: string;
  warnings: string;
  drug_class: string;
  alternatives: string;
  price: string;
  symptoms_keywords: string[];
  category: Category;
  form_factor: FormFactor;
  stock_status: StockStatus;
  quantity: number;
  expiry_date: string;
  storage_location: string;
  reference_links: string[];
  personal_notes: string;
  created_at: number;
}

export interface MatchResult {
  medicineId: string;
  matchPercentage: number;
  reason: string;
}
