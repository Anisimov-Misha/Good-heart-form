import React from 'react';
import type { UserType } from '../../../types';
import './styles.css';

interface ToggleSwitchProps {
  value: UserType;
  onChange: (value: UserType) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ value, onChange }) => {
  return (
    <div className="toggle-switch" role="tablist" aria-label="Тип користувача">
      <button
        type="button"
        role="tab"
        aria-selected={value === 'individual'}
        aria-controls="individual-panel"
        className={`toggle-switch__button ${value === 'individual' ? 'toggle-switch__button--active' : ''}`}
        onClick={() => onChange('individual')}
      >
        Фіз. особа
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === 'legal'}
        aria-controls="legal-panel"
        className={`toggle-switch__button ${value === 'legal' ? 'toggle-switch__button--active' : ''}`}
        onClick={() => onChange('legal')}
      >
        Юр. особа
      </button>
    </div>
  );
};

