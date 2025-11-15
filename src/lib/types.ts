export interface ChefApplication {
  id: string;
  fullName: string;
  age: number;
  phone: string;
  alternatePhone?: string;
  address: string;
  pin: string;
  city: string;
  preferredLanguage: string;
  kitchenType: string;
  cookingExperience: number;
  cuisineSpecialties: string[];
  dailyCapacity: number;
  availability: string[];
  hasFoodHygieneCertificate: boolean;
  selfieUrl: string;
  idUrlFront: string;
  idUrlBack: string;
  kitchenPhotos: string[];
  status: 'pending' | 'verified' | 'rejected' | 'needs_info';
  appliedAt: any; // Firestore Timestamp
  review?: {
    score: number;
    notes: string;
    reviewedBy: string;
    reviewedAt: any; // Firestore Timestamp
  };
}
