import React, { useRef } from 'react';
import type { FormData, FormErrors } from '../../../types';
import { InputField } from '../../ui/InputField';
import { formatPhone } from '../../../utils/validation';
import './styles.css';

interface PersonalInfoFormProps {
  formData: FormData;
  errors: FormErrors;
  onChange: (field: keyof FormData, value: string) => void;
  onBlur?: (field: keyof FormData) => void;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({
  formData,
  errors,
  onChange,
  onBlur,
}) => {
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const postalCodeRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value);
    onChange('phone', formatted);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, nextRef: React.RefObject<HTMLInputElement | null>) => {
    if (e.key === 'Enter' && nextRef.current) {
      e.preventDefault();
      nextRef.current.focus();
    }
  };

  return (
    <div className="personal-info-form">
      <div className="personal-info-form__columns">
        <div className="personal-info-form__column">
          <div className="personal-info-form__row">
            <InputField
              ref={firstNameRef}
              id="firstName"
              label="Ім'я"
              value={formData.firstName}
              onChange={(e) => onChange('firstName', e.target.value)}
              onBlur={() => onBlur?.('firstName')}
              onKeyDown={(e) => handleKeyDown(e, lastNameRef)}
              error={errors.firstName}
              required
            />
            <InputField
              ref={lastNameRef}
              id="lastName"
              label="Фамілія"
              value={formData.lastName}
              onChange={(e) => onChange('lastName', e.target.value)}
              onBlur={() => onBlur?.('lastName')}
              onKeyDown={(e) => handleKeyDown(e, countryRef)}
              error={errors.lastName}
              required
            />
          </div>

          <div className="personal-info-form__company-field">
            <InputField
              id="companyName"
              label="Назва компанії, організації"
              value={formData.companyName || ''}
              onChange={(e) => onChange('companyName', e.target.value)}
              onBlur={() => onBlur?.('companyName')}
              error={errors.companyName}
              fullWidth
            />
            <a href="#" className="personal-info-form__logo-link" onClick={(e) => e.preventDefault()}>
              + Логотип
            </a>
          </div>

          <div className="personal-info-form__row">
            <InputField
              ref={emailRef}
              id="email"
              label="Email-адрес"
              type="email"
              value={formData.email}
              onChange={(e) => onChange('email', e.target.value)}
              onBlur={() => onBlur?.('email')}
              onKeyDown={(e) => handleKeyDown(e, phoneRef)}
              error={errors.email}
              required
              fullWidth
            />
          </div>

          <div className="personal-info-form__row">
            <InputField
              ref={phoneRef}
              id="phone"
              label="Номер телефону"
              type="tel"
              value={formData.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={() => onBlur?.('phone')}
              error={errors.phone}
              required
              fullWidth
            />
          </div>
        </div>

        <div className="personal-info-form__column">
          <div className="personal-info-form__row">
            <InputField
              ref={countryRef}
              id="country"
              label="Країна"
              value={formData.country}
              onChange={(e) => onChange('country', e.target.value)}
              onBlur={() => onBlur?.('country')}
              onKeyDown={(e) => handleKeyDown(e, cityRef)}
              error={errors.country}
              required
              fullWidth
            />
          </div>

          <div className="personal-info-form__row">
            <InputField
              ref={cityRef}
              id="city"
              label="Місто"
              value={formData.city}
              onChange={(e) => onChange('city', e.target.value)}
              onBlur={() => onBlur?.('city')}
              onKeyDown={(e) => handleKeyDown(e, stateRef)}
              error={errors.city}
              required
            />
            <InputField
              ref={stateRef}
              id="state"
              label="Штат, район"
              value={formData.state}
              onChange={(e) => onChange('state', e.target.value)}
              onBlur={() => onBlur?.('state')}
              onKeyDown={(e) => handleKeyDown(e, addressRef)}
              error={errors.state}
            />
          </div>

          <div className="personal-info-form__row">
            <InputField
              ref={addressRef}
              id="address"
              label="Адреса"
              value={formData.address}
              onChange={(e) => onChange('address', e.target.value)}
              onBlur={() => onBlur?.('address')}
              onKeyDown={(e) => handleKeyDown(e, postalCodeRef)}
              error={errors.address}
              required
              fullWidth
            />
          </div>

          <div className="personal-info-form__row">
            <InputField
              ref={postalCodeRef}
              id="postalCode"
              label="Поштовий індекс"
              value={formData.postalCode}
              onChange={(e) => onChange('postalCode', e.target.value.replace(/\D/g, '').slice(0, 5))}
              onBlur={() => onBlur?.('postalCode')}
              error={errors.postalCode}
              maxLength={5}
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
};

