export default function ChoiceScreen({ onSelect }) {
  return (
    <div className="choice--overlay">
      <div className="choice--container">
        <h2>Choose your registration</h2>
        <p className="choice--subtitle">Select how you want to join HUHO</p>

        <button 
          className="btn-primary choice--btn" 
          onClick={() => onSelect("member")}
        >
          Join as Member
        </button>

        <button 
          className="btn-secondary choice--btn" 
          onClick={() => onSelect("official")}
        >
          Join as Official (Female Only)
        </button>
      </div>
    </div>
  );
}
