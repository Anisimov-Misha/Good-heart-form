import { useState, useCallback } from 'react';
import type { FormData, CardData, FormErrors } from '../types';
import {
  validateEmail,
  validatePhone,
  validatePostalCode,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
} from '../utils/validation';

export const useFormValidation = () => {
  const [errors, setErrors] = useState<FormErrors>({});

  const validateFormField = useCallback(
    (field: keyof FormData, value: string): string | undefined => {
      switch (field) {
        case 'email':
          if (!value.trim()) {
            return 'Email обов\'язковий для заповнення';
          }
          if (!validateEmail(value)) {
            return 'Введіть коректний email адрес';
          }
          return undefined;

        case 'phone':
          if (!value.trim()) {
            return 'Номер телефону обов\'язковий для заповнення';
          }
          if (!validatePhone(value)) {
            return 'Введіть коректний номер телефону';
          }
          return undefined;

        case 'postalCode':
          if (!value.trim()) {
            return 'Поштовий індекс обов\'язковий для заповнення';
          }
          if (!validatePostalCode(value)) {
            return 'Поштовий індекс має містити 5 цифр';
          }
          return undefined;

        case 'firstName':
          if (!value.trim()) {
            return 'Ім\'я обов\'язкове для заповнення';
          }
          return undefined;

        case 'lastName':
          if (!value.trim()) {
            return 'Фамілія обов\'язкова для заповнення';
          }
          return undefined;

        case 'country':
          if (!value.trim()) {
            return 'Країна обов\'язкова для заповнення';
          }
          return undefined;

        case 'city':
          if (!value.trim()) {
            return 'Місто обов\'язкове для заповнення';
          }
          return undefined;

        case 'address':
          if (!value.trim()) {
            return 'Адреса обов\'язкова для заповнення';
          }
          return undefined;

        default:
          return undefined;
      }
    },
    []
  );

  const validateCardField = useCallback(
    (field: keyof CardData, value: string | string[]): string | undefined => {
      switch (field) {
        case 'cardNumber':
          if (!Array.isArray(value)) return 'Номер карти некоректний';
          const fullNumber = value.join('');
          if (fullNumber.length !== 16) {
            return 'Номер карти має містити 16 цифр';
          }
          if (!validateCardNumber(value)) {
            return 'Номер карти некоректний';
          }
          return undefined;

        case 'expiryDate':
          if (!value || typeof value !== 'string') {
            return 'Термін дії обов\'язковий для заповнення';
          }
          if (!validateExpiryDate(value)) {
            return 'Введіть коректний термін дії (MM/YY)';
          }
          return undefined;

        case 'cvv':
          if (!value || typeof value !== 'string') {
            return 'CVC/CVV обов\'язковий для заповнення';
          }
          if (!validateCVV(value)) {
            return 'CVC/CVV має містити 3-4 цифри';
          }
          return undefined;

        default:
          return undefined;
      }
    },
    []
  );

  const validateForm = useCallback(
    (formData: FormData): { isValid: boolean; errors: FormErrors; errorCount: number } => {
      const newErrors: FormErrors = {};

      Object.keys(formData).forEach((key) => {
        const field = key as keyof FormData;
        const value = formData[field] || '';
        const error = validateFormField(field, value);
        if (error) {
          newErrors[field] = error;
        }
      });

      const errorCount = Object.keys(newErrors).length;
      return { 
        isValid: errorCount === 0, 
        errors: newErrors,
        errorCount 
      };
    },
    [validateFormField]
  );

  const validateCard = useCallback(
    (cardData: CardData): { isValid: boolean; errors: FormErrors; errorCount: number } => {
      const newErrors: FormErrors = {};

      Object.keys(cardData).forEach((key) => {
        const field = key as keyof CardData;
        const error = validateCardField(field, cardData[field]);
        if (error) {
          newErrors[field] = error;
        }
      });

      const errorCount = Object.keys(newErrors).length;
      return { 
        isValid: errorCount === 0, 
        errors: newErrors,
        errorCount 
      };
    },
    [validateCardField]
  );

  const validateField = useCallback(
    (field: keyof FormData | keyof CardData, value: string | string[], type: 'form' | 'card' = 'form') => {
      const error =
        type === 'form'
          ? validateFormField(field as keyof FormData, value as string)
          : validateCardField(field as keyof CardData, value);

      setErrors((prev) => {
        if (error) {
          return { ...prev, [field]: error };
        } else {
          const { [field]: _, ...rest } = prev;
          return rest;
        }
      });

      return !error;
    },
    [validateFormField, validateCardField]
  );

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const clearFieldError = useCallback((field: string) => {
    setErrors((prev) => {
      const { [field]: _, ...rest } = prev;
      return rest;
    });
  }, []);

  const setAllErrors = useCallback((newErrors: FormErrors) => {
    setErrors(newErrors);
  }, []);

  return {
    errors,
    validateForm,
    validateCard,
    validateField,
    clearErrors,
    clearFieldError,
    setAllErrors,
  };
};

