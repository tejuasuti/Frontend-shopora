import './Button.css';

/**
 * Reusable primary button with loading state.
 */
function Button({ children, type = 'button', onClick, isLoading, disabled, className = '' }) {
  return (
    <button
      type={type}
      className={`btn ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <span className="btn__loader">
          <span className="btn__spinner" />
          <span>Signing In...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
