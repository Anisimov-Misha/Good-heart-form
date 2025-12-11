import React from 'react';
import type { PaymentMethod } from '../../../types';
import { PAYMENT_METHODS } from '../../../utils/constants';
import { FaTerminal, FaPaypal, FaCreditCard } from 'react-icons/fa';
import { SiVisa, SiWebmoney } from 'react-icons/si';
import './styles.css';

interface PaymentMethodsSectionProps {
  selectedMethod: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

const iconMap: Record<PaymentMethod, React.ComponentType> = {
  visa: SiVisa,
  privat24: FaCreditCard,
  terminals: FaTerminal,
  webmoney: SiWebmoney,
  paypal: FaPaypal,
};

const getPaymentLabel = (method: PaymentMethod): string | React.ReactNode => {
  const payment = PAYMENT_METHODS.find((p) => p.value === method);
  if (method === 'privat24') {
    return (
      <>
        Приват24
      </>
    );
  }
  return payment?.label || method;
};

export const PaymentMethodsSection: React.FC<PaymentMethodsSectionProps> = ({
  selectedMethod,
  onChange,
}) => {
  return (
    <div className="payment-methods-section">
      <h3 className="payment-methods-section__title">Спосіб оплати</h3>
      <div className="payment-methods-section__grid" role="radiogroup" aria-label="Спосіб оплати">
        {PAYMENT_METHODS.map((method) => {
          const Icon = iconMap[method.value];
          const isSelected = selectedMethod === method.value;

          return (
            <button
              key={method.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`payment-methods-section__item ${isSelected ? 'payment-methods-section__item--active' : ''}`}
              onClick={() => onChange(method.value)}
            >
              <div className="payment-methods-section__icon" aria-hidden="true">
                <Icon />
              </div>
              <span className="payment-methods-section__label">{getPaymentLabel(method.value)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

