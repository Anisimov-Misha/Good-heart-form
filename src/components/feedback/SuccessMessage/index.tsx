import React from 'react';
import './styles.css';

interface SuccessMessageProps {
  message: string;
  onClose?: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ message, onClose }) => {
  return (
    <div className="success-message" role="alert" aria-live="polite">
      <span className="success-message__text">{message}</span>
      {onClose && (
        <button
          type="button"
          className="success-message__close"
          onClick={onClose}
          aria-label="Закрити повідомлення про успіх"
        >
          ×
        </button>
      )}
    </div>
  );
};

