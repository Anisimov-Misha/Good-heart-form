import { useState, useRef, useMemo } from 'react';
import type { UserType, HelpType, PaymentMethod, FormData, CardData } from './types';
import { FormContainer } from './components/layout/FormContainer';
import { ToggleSwitch } from './components/ui/ToggleSwitch';
import { PersonalInfoForm } from './components/forms/PersonalInfoForm';
import { HelpTypesSection } from './components/sections/HelpTypesSection';
import { PaymentMethodsSection } from './components/sections/PaymentMethodsSection';
import { CardDetailsForm } from './components/forms/CardDetailsForm';
import { SubmitButton } from './components/ui/SubmitButton';
import { ErrorMessage } from './components/feedback/ErrorMessage';
import { SuccessMessage } from './components/feedback/SuccessMessage';
import { useFormValidation } from './hooks/useFormValidation';
import './App.css';
import './styles/skip-link.css';

function App() {
  const [userType, setUserType] = useState<UserType>('individual');
  const [helpType, setHelpType] = useState<HelpType>('financial');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('privat24');
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    state: '',
    address: '',
    postalCode: '',
    companyName: '',
  });
  const [cardData, setCardData] = useState<CardData>({
    cardNumber: ['', '', '', ''],
    expiryDate: '',
    cvv: '',
  });

  const { errors, validateForm, validateCard, validateField, clearFieldError, setAllErrors } =
    useFormValidation();
  const [formSubmitError, setFormSubmitError] = useState<string | null>(null);
  const [cardSubmitError, setCardSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleFormChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  const handleCardChange = (field: keyof CardData, value: string | string[]) => {
    setCardData((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  const handleFormBlur = (field: keyof FormData) => {
    const value = formData[field] || '';
    validateField(field, value, 'form');
  };

  const handleCardBlur = (field: keyof CardData) => {
    const value = cardData[field];
    if (value !== undefined) {
      validateField(field, value, 'card');
    }
  };

  const handleSubmit = async () => {
    try {
      setFormSubmitError(null);
      setCardSubmitError(null);
      setSubmitSuccess(null);

      const formValidation = validateForm(formData);
      
      const cardValidation = validateCard(cardData);

      const allErrors = { ...formValidation.errors, ...cardValidation.errors };
      setAllErrors(allErrors);

      if (formValidation.errorCount > 0) {
        const count = formValidation.errorCount;
        setFormSubmitError(
          `Будь ласка, виправте ${count} помил${count === 1 ? 'ку' : count < 5 ? 'ки' : 'ок'} в особистій інформації`
        );
      }

      if (cardValidation.errorCount > 0) {
        const count = cardValidation.errorCount;
        setCardSubmitError(
          `Будь ласка, виправте ${count} помил${count === 1 ? 'ку' : count < 5 ? 'ки' : 'ок'} в даних картки`
        );
      }

      if (!formValidation.isValid || !cardValidation.isValid) {
        return;
      }

      const submitData = {
        formData,
        cardData,
        paymentMethod,
        helpType,
      };

      console.log('Form submitted:', submitData);

      setSubmitSuccess('Форма успішно відправлена! Дякуємо за вашу допомогу.');
      
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          city: '',
          state: '',
          address: '',
          postalCode: '',
          companyName: '',
        });
        setCardData({
          cardNumber: ['', '', '', ''],
          expiryDate: '',
          cvv: '',
        });
        setSubmitSuccess(null);
        setAllErrors({});
      }, 3000);
    } catch (error) {
      setFormSubmitError('Сталася помилка при відправці форми. Будь ласка, спробуйте ще раз.');
      console.error('Submit error:', error);
    }
  };

  const arrowPosition = useMemo(() => {
    const positions: Record<HelpType, string> = {
      make: '15.5%',
      financial: '33.5%',
      material: '53%',
      volunteering: '73.6%',
    };
    return positions[helpType] || '50%';
  }, [helpType]);

  return (
    <div className="app" ref={formRef}>
      <a href="#form-title" className="skip-link">
        Перейти до форми
      </a>
      <FormContainer title="Заповніть форму">
        {formSubmitError && (
          <ErrorMessage
            message={formSubmitError}
            onClose={() => setFormSubmitError(null)}
          />
        )}
        {submitSuccess && (
          <SuccessMessage
            message={submitSuccess}
            onClose={() => setSubmitSuccess(null)}
          />
        )}
        <ToggleSwitch value={userType} onChange={setUserType} />

        <PersonalInfoForm
          formData={formData}
          errors={errors}
          onChange={handleFormChange}
          onBlur={handleFormBlur}
        />

        <HelpTypesSection 
          selectedType={helpType} 
          onChange={setHelpType}
          errorMessage={
            cardSubmitError ? (
              <ErrorMessage
                message={cardSubmitError}
                onClose={() => setCardSubmitError(null)}
              />
            ) : undefined
          }
        />

        <div 
          className="app__payment-section"
          style={{ '--arrow-position': arrowPosition } as React.CSSProperties}
        >
          <PaymentMethodsSection
            selectedMethod={paymentMethod}
            onChange={setPaymentMethod}
          />
          <CardDetailsForm
            cardData={cardData}
            errors={errors}
            onChange={handleCardChange}
            onBlur={handleCardBlur}
          />
        </div>

        <SubmitButton onClick={handleSubmit} />
      </FormContainer>
    </div>
  );
}

export default App;
