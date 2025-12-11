export type UserType = 'individual' | 'legal';

export type HelpType = 'make' | 'financial' | 'material' | 'volunteering';

export type PaymentMethod = 'visa' | 'privat24' | 'terminals' | 'webmoney' | 'paypal';

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  state: string;
  address: string;
  postalCode: string;
  companyName?: string;
}

export interface CardData {
  cardNumber: string[];
  expiryDate: string;
  cvv: string;
}

export interface FormErrors {
  [key: string]: string;
}

