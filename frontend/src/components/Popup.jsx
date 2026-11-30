function Popup({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="popup" style={{ display: 'flex' }}>
      <div className="popup-box">
        <span className="close-btn" onClick={onClose} style={{ position: 'absolute', top: '8px', right: '10px', fontSize: '18px', cursor: 'pointer', color: '#555' }}>✖</span>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default Popup;
