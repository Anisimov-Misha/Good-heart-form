import { forwardRef, type InputHTMLAttributes } from 'react';
import './styles.css';

interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label: string;
  error?: string;
  fullWidth?: boolean;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, fullWidth = false, ...props }, ref) => {
    return (
      <div className={`input-field ${fullWidth ? 'input-field--full-width' : ''}`}>
        <label htmlFor={props.id} className="input-field__label">
          {label}
        </label>
        <input
          ref={ref}
          className={`input-field__input ${error ? 'input-field__input--error' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${props.id}-error` : undefined}
          aria-required={props.required}
          {...props}
        />
        {error && (
          <span id={`${props.id}-error`} className="input-field__error" role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

