import React, { useRef } from 'react';
import type { CardData, FormErrors } from '../../../types';
import { InputField } from '../../ui/InputField';
import { formatCardNumber, formatExpiryDate } from '../../../utils/validation';
import './styles.css';

interface CardDetailsFormProps {
  cardData: CardData;
  errors: FormErrors;
  onChange: (field: keyof CardData, value: string | string[]) => void;
  onBlur?: (field: keyof CardData) => void;
}

export const CardDetailsForm: React.FC<CardDetailsFormProps> = ({
  cardData,
  errors,
  onChange,
  onBlur,
}) => {
  const cardNumberRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const expiryDateRef = useRef<HTMLInputElement>(null);
  const cvvRef = useRef<HTMLInputElement>(null);

  const handleCardNumberChange = (index: number, value: string) => {
    const formatted = formatCardNumber(value);
    const newCardNumber = [...cardData.cardNumber];
    newCardNumber[index] = formatted;
    onChange('cardNumber', newCardNumber);
  };

  const handleExpiryDateChange = (value: string) => {
    const formatted = formatExpiryDate(value);
    onChange('expiryDate', formatted);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === 'Backspace' && !cardData.cardNumber[index] && index > 0) {
      cardNumberRefs[index - 1].current?.focus();
    }
  };

  return (
    <div className="card-details-form">
      <h3 className="card-details-form__title">Введіть наступні данні</h3>
      <div className="card-details-form__content">
        <div className="card-details-form__field">
          <label className="card-details-form__label" htmlFor="cardNumber-0">
            Номер карти
          </label>
          <div className="card-details-form__card-number" role="group" aria-labelledby="cardNumber-label">
            {cardNumberRefs.map((ref, index) => (
              <input
                key={index}
                ref={ref}
                id={`cardNumber-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={cardData.cardNumber[index] || ''}
                onChange={(e) => handleCardNumberChange(index, e.target.value)}
                onBlur={() => onBlur?.('cardNumber')}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`card-details-form__card-input ${errors.cardNumber ? 'card-details-form__card-input--error' : ''}`}
                aria-invalid={!!errors.cardNumber}
                aria-describedby={errors.cardNumber ? 'cardNumber-error' : 'cardNumber-label'}
                aria-label={`Частина номера карти ${index + 1} з 4`}
                aria-required
                placeholder="0000"
              />
            ))}
          </div>
          {errors.cardNumber && (
            <span id="cardNumber-error" className="card-details-form__error" role="alert">
              {errors.cardNumber}
            </span>
          )}
        </div>

        <div className="card-details-form__row">
          <div className="card-details-form__field">
            <InputField
              ref={expiryDateRef}
              id="expiryDate"
              label="Термін дії"
              type="text"
              value={cardData.expiryDate}
              onChange={(e) => handleExpiryDateChange(e.target.value)}
              onBlur={() => onBlur?.('expiryDate')}
              error={errors.expiryDate}
              placeholder="MM/YY"
              maxLength={5}
            />
          </div>

          <div className="card-details-form__field">
            <InputField
              ref={cvvRef}
              id="cvv"
              label="CVC/CVV"
              type="text"
              inputMode="numeric"
              value={cardData.cvv}
              onChange={(e) => onChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
              onBlur={() => onBlur?.('cvv')}
              error={errors.cvv}
              placeholder="000"
              maxLength={4}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

