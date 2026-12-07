import './Divider.css';

/**
 * Horizontal divider with centered text.
 */
function Divider({ text }) {
  return (
    <div className="divider">
      <span className="divider__line" />
      <span className="divider__text">{text}</span>
      <span className="divider__line" />
    </div>
  );
}

export default Divider;
