import { FiMoreHorizontal, FiLink } from "react-icons/fi";
import Bottom from "./Bottom";
import { useEffect, useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";

export default function Profile() {

    const [showModal, setShowModal] = useState(false);
    const [showModals, setShowModals] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [caption, setCaption] = useState("");

    // create & revoke preview URL
    useEffect(() => {
        if (!file) {
            setPreview(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const handleFileChange = (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        // optionally validate type/size here
        setFile(f);
    };

    const handleRemoveFile = () => {
        setFile(null);
        setPreview(null);
    };

    const handlePost = () => {
        // demo: build FormData (replace with real upload later)
        const fd = new FormData();
        if (file) fd.append("media", file);
        fd.append("caption", caption);
        console.log("POST payload preview:", { file, caption });

        // TODO: upload to API here

        // reset + close modal
        setFile(null);
        setPreview(null);
        setCaption("");
        setShowModal(false);
    };

    const handleClose = () => {
        setShowModal(false);
        // keep draft or clear? we clear here
        setFile(null);
        setPreview(null);
        setCaption("");
    };

    // You can wire these to real data later
    const user = {
        name: "hair By Sandra ",
        username: "sandy",
        bio: "✨ Creating timeless beauty, one style at a time. Specializing in natural looks, protective styles & modern trends 💇🏾‍♀️💖",
        link: "https://sandra",
        avatar: "/images/img2.jpg"
    };

    return (
        <section className="profile-container">
            {/* Top bar */}
            <header className="prof-nav">
                <button className="icon-btn" style={{ visibility: "hidden" }}>
                    {/* <FiArrowLeft size={20} /> */}
                </button>
                <div className="nav-actions">
                    {/* <button className="follow-btn">Follow</button> */}
                    <button
                        className="plus--btn"
                        onClick={() => setShowModal(true)}
                    >
                        <AiOutlinePlus size={20} />
                    </button>
                    <button className="icon-btn" onClick={() => setShowModals(true)}>
                        <FiMoreHorizontal size={20} />
                    </button>
                </div>
            </header>

            {/* Profile header */}
            <section className="prof-hero">
                <img className="prof-avatar" src={user.avatar} alt={user.name} />
                <h1 className="prof-name">{user.name}</h1>
                <p className="prof-username">@{user.username}</p>

                <a className="prof-link" href={user.link} target="_blank" rel="noreferrer">
                    <FiLink className="prof-link-icon" />
                    <span>{user.link.replace(/^https?:\/\//, "")}</span>
                </a>

                <p className="prof-bio">{user.bio}</p>
            </section>

            {/* Tabs */}
            <nav className="prof-tabs" role="tablist">
                <button className="tab tab-active" role="tab" aria-selected="true">Created</button>
                <button className="tab" role="tab" aria-selected="false">Saved</button>
            </nav>

            {/* Grid preview (mock) */}
            <section className="prof-grid">
                <div className="pin-card">
                    <img src="/images/img1.jpg" alt="Beauty" />
                    <div className="pin-meta">
                        <span className="pin-title">Sandra</span>
                        <span className="pin-sub">1 Pin · 6d</span>
                    </div>
                </div>

                <div className="pin-card">
                    <img src="images/img4.jpg" alt="Dev Tools" />
                    <div className="pin-meta">
                        <span className="pin-title">Beauty Tools</span>
                        <span className="pin-sub">3 Pins · 1w</span>
                    </div>
                </div>
            </section>
            <Bottom />


            {/* Modal */}
            {/* {showModal && (
                <div
                    className="modal--overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="modal--content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>Create Post</h2>
                        <textarea
                            placeholder="Write something..."
                            className="modal--textarea"
                        />

                        <div className="modal--actions">
                            <button
                                className="btn-cancel"
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="btn-post">Post</button>
                        </div>
                    </div>
                </div>
            )} */}
            {showModal && (
                <div className="modal--overlay" onClick={handleClose}>
                    <div className="modal--content" onClick={(e) => e.stopPropagation()}>
                        <h3>Create New Post</h3>

                        {/* file input */}
                        <label className="modal--file-label">
                            <input
                                type="file"
                                accept="image/*,video/*"
                                className="modal--file"
                                onChange={handleFileChange}
                            />
                        </label>

                        {/* preview (image or video) */}
                        {preview && (
                            <div className="modal--preview-wrap">
                                {file && file.type.startsWith("image/") ? (
                                    <img src={preview} alt="preview" className="modal--preview" />
                                ) : (
                                    <video src={preview} controls className="modal--preview" />
                                )}
                                <button className="modal--remove-file" onClick={handleRemoveFile} type="button">
                                    Remove
                                </button>
                            </div>
                        )}

                        {/* caption */}
                        <textarea
                            placeholder="Write a caption..."
                            className="modal--textarea"
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                        />

                        <div className="modal--actions">
                            <button className="btn-cancel" onClick={handleClose} type="button">
                                Cancel
                            </button>
                            <button
                                className="modal--submit"
                                onClick={handlePost}
                                type="button"
                                disabled={!file && caption.trim() === ""}
                            >
                                Post
                            </button>
                        </div>
                    </div>
                </div>
            )};


            {/* ====== MODAL ====== */}
            {showModals && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button
                            className="modal-close"
                            onClick={() => setShowModals(false)}
                        >
                            ✕
                        </button>

                        <h2 className="modal-title">Edit Profile</h2>
                        <form className="modal-form">
                            <label>
                                Name
                                <input type="text" defaultValue={user.name} />
                            </label>
                            <label>
                                Username
                                <input type="text" defaultValue={user.username} />
                            </label>
                            <label>
                                Bio
                                <textarea defaultValue={user.bio}></textarea>
                            </label>
                            <button type="submit" className="btn-primary full-width">
                                Save Changes
                            </button>
                        </form>

                        <hr className="modal-divider" />

                        <button className="btn-danger full-width">Logout</button>
                    </div>
                </div>
            )};

        </section>
    );
}
