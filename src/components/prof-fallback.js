export default function ProfFallback() {
  return (
    <>
      <div className="overlay">
        <span className="overlay-brand">HUHO</span>
      </div>

      <div className="modal">
        <h2>Please log in to view profiles</h2>
        <button className="btn-primary--login">Log in</button>
        <button className="btn-secondary--signup">Sign up</button>
      </div>
    </>
  );
}
