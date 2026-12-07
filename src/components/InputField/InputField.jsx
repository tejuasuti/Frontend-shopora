import './InputField.css';

/**
 * Reusable input field with label, icon, optional trailing action and error state.
 */
function InputField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  trailingIcon: TrailingIcon,
  onTrailingIconClick,
  autoComplete,
}) {
  return (
    <div className={`input-field ${error ? 'input-field--error' : ''}`}>
      <label className="input-field__label" htmlFor={name}>
        {label}
      </label>
      <div className="input-field__wrapper">
        {Icon && (
          <span className="input-field__icon">
            <Icon size={18} strokeWidth={1.8} />
          </span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          className="input-field__input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
        />
        {TrailingIcon && (
          <button
            type="button"
            className="input-field__trailing-btn"
            onClick={onTrailingIconClick}
            tabIndex={-1}
            aria-label="Toggle password visibility"
          >
            <TrailingIcon size={18} strokeWidth={1.8} />
          </button>
        )}
      </div>
      {error && <span className="input-field__error">{error}</span>}
    </div>
  );
}

export default InputField;
