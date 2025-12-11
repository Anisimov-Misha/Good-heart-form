import React from 'react';
import './styles.css';

interface SubmitButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  onClick,
  disabled = false,
  isLoading = false,
}) => {
  return (
    <button
      type="button"
      className="submit-button"
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      aria-label="Відправити форму допомоги"
    >
      {isLoading ? 'Обробка...' : 'Допомогти'}
    </button>
  );
};

