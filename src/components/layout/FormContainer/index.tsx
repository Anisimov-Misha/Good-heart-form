import React from 'react';
import './styles.css';

interface FormContainerProps {
  children: React.ReactNode;
  title?: string;
}

export const FormContainer: React.FC<FormContainerProps> = ({ children, title }) => {
  return (
    <div className="form-container">
      {title && (
        <h1 className="form-container__title" id="form-title">
          {title}
        </h1>
      )}
      <main className="form-container__content" aria-labelledby={title ? 'form-title' : undefined}>
        {children}
      </main>
    </div>
  );
};

