import './SocialButton.css';

/**
 * Social sign-in button with icon and label.
 */
function SocialButton({ icon, label, onClick }) {
  return (
    <button type="button" className="social-btn" onClick={onClick}>
      <span className="social-btn__icon">{icon}</span>
      <span className="social-btn__label">{label}</span>
    </button>
  );
}

export default SocialButton;
