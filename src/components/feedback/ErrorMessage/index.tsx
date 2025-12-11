import React from 'react';
import './styles.css';

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onClose }) => {
  return (
    <div className="error-message" role="alert" aria-live="polite">
      <span className="error-message__text">{message}</span>
      {onClose && (
        <button
          type="button"
          className="error-message__close"
          onClick={onClose}
          aria-label="Закрити повідомлення про помилку"
        >
          ×
        </button>
      )}
    </div>
  );
};

