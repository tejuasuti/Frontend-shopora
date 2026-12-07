import './Checkbox.css';

/**
 * Styled checkbox component with custom visual.
 */
function Checkbox({ label, name, checked, onChange }) {
  return (
    <label className="checkbox" htmlFor={name}>
      <input
        type="checkbox"
        id={name}
        name={name}
        checked={checked}
        onChange={onChange}
        className="checkbox__input"
      />
      <span className="checkbox__box">
        <svg
          className="checkbox__check"
          viewBox="0 0 12 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 5.5L4 8.5L11 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="checkbox__label">{label}</span>
    </label>
  );
}

export default Checkbox;
