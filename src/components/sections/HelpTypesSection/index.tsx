import React from 'react';
import type { HelpType } from '../../../types';
import { HELP_TYPES } from '../../../utils/constants';
import { FaHandPaper, FaWallet, FaTshirt, FaHeart } from 'react-icons/fa';
import './styles.css';

interface HelpTypesSectionProps {
  selectedType: HelpType;
  onChange?: (type: HelpType) => void;
  errorMessage?: React.ReactNode;
}

const iconMap = {
  hand: FaHandPaper,
  wallet: FaWallet,
  shirt: FaTshirt,
  heart: FaHeart,
};

export const HelpTypesSection: React.FC<HelpTypesSectionProps> = ({
  selectedType,
  onChange,
  errorMessage,
}) => {
  return (
    <div className="help-types-section">
      <h2 className="help-types-section__title">Види допомоги</h2>
      <p className="help-types-section__subtitle">Ви можете змінити вид допомоги</p>
      {errorMessage}
      <div className="help-types-section__row" role="radiogroup" aria-label="Види допомоги">
        {HELP_TYPES.map((type) => {
          const Icon = iconMap[type.icon as keyof typeof iconMap];
          const isSelected = selectedType === type.value;

          return (
            <button
              key={type.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`help-types-section__item ${isSelected ? 'help-types-section__item--active' : ''}`}
              onClick={() => onChange?.(type.value)}
            >
              <div className="help-types-section__icon-wrapper" aria-hidden="true">
                <Icon className="help-types-section__icon" />
              </div>
              <span className="help-types-section__label">
                {type.label.split('\n').map((line, index) => (
                  <React.Fragment key={index}>
                    {line}
                    {index < type.label.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

