import { FiMoreHorizontal, FiLink } from "react-icons/fi";
import Bottom from "./Bottom";

export default function PublicProfile() {
  // Example user, later from API
  const user = {
    name: "Jane Doe",
    username: "jane123",
    bio: "Lover of art, design, and storytelling ✨",
    link: "https://example.com",
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600&auto=format&fit=crop&q=80",
  };

  return (
    <section className="profile-container">
      {/* Top bar */}
      <header className="prof-nav">
        <button className="icon-btn" style={{ visibility: "hidden" }}></button>
        <div className="nav-actions">
          <button className="follow-btn">Follow</button>
          <button className="icon-btn">
            <FiMoreHorizontal size={20} />
          </button>
        </div>
      </header>

      {/* Profile header */}
      <section className="prof-hero">
        <img className="prof-avatar" src={user.avatar} alt={user.name} />
        <h1 className="prof-name">{user.name}</h1>
        <p className="prof-username">@{user.username}</p>

        <a
          className="prof-link"
          href={user.link}
          target="_blank"
          rel="noreferrer"
        >
          <FiLink className="prof-link-icon" />
          <span>{user.link.replace(/^https?:\/\//, "")}</span>
        </a>

        <p className="prof-bio">{user.bio}</p>
      </section>

      {/* Tabs */}
      <nav className="prof-tabs" role="tablist">
        <button className="tab tab-active" role="tab" aria-selected="true">
          Created
        </button>
        <button className="tab" role="tab" aria-selected="false">
          Saved
        </button>
      </nav>

      {/* Grid preview */}
      <section className="prof-grid">
        <div className="pin-card">
          <img
            src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&auto=format&fit=crop&q=80"
            alt="Design Ideas"
          />
          <div className="pin-meta">
            <span className="pin-title">Design Ideas</span>
            <span className="pin-sub">12 Pins · 2d</span>
          </div>
        </div>

        <div className="pin-card">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80"
            alt="Tech Tools"
          />
          <div className="pin-meta">
            <span className="pin-title">Tech Tools</span>
            <span className="pin-sub">3 Pins · 1w</span>
          </div>
        </div>
      </section>

      <Bottom />
    </section>
  );
}
