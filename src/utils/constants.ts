import type { HelpType, PaymentMethod } from '../types';

export const HELP_TYPES: { value: HelpType; label: string; icon: string }[] = [
  { value: 'make', label: 'Зробити', icon: 'hand' },
  { value: 'financial', label: 'Фінансова\nдопомога', icon: 'wallet' },
  { value: 'material', label: 'Матеріальна\nдопомога', icon: 'shirt' },
  { value: 'volunteering', label: 'Волонтерство', icon: 'heart' },
];

export const PAYMENT_METHODS: { value: PaymentMethod; label: string; icon?: string }[] = [
  { value: 'visa', label: 'Карта Visa/MasterCard', icon: 'visa' },
  { value: 'privat24', label: 'Приват24', icon: 'privat24' },
  { value: 'terminals', label: 'Термінали України', icon: 'terminal' },
  { value: 'webmoney', label: 'WebMoney', icon: 'webmoney' },
  { value: 'paypal', label: 'PayPal', icon: 'paypal' },
];

