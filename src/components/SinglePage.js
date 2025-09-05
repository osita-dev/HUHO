import { BiChevronLeft } from "react-icons/bi";
import { FaHeart, FaCommentDots, FaShareAlt, FaSave } from "react-icons/fa";
import Bottom from "./Bottom";
import { Link } from "react-router-dom";

export default function SinglePage() {
    return (
        <div className="page">
            {/* Top Header */}
            <div className="header">
                <span className="logo">HUHO</span>
                <button className="open-app">Open app</button>
            </div>

            {/* Card */}
            <div className="card">
                <div className="image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&auto=format&fit=crop&q=80"
                        alt="Hairstyle"
                    />
                    <span className="ai-tag">AI modified</span>
                   <Link to="/">  <button className="back-btn"><BiChevronLeft size={30}/></button></Link>
                </div>

                <div className="card-content">
                    {/* Title + Subtitle */}
                    <p className="subtitle">Mrs. Rara</p>
                    <h2 className="title">10 Newest Hairstyles That Make You Look...</h2>

                    {/* Actions */}
                    <div className="actions">
                        {/* Left */}
                        <div className="left-actions">
                            <button className="icon-btn">
                                <FaHeart className="icon" /> <span>213</span>
                            </button>
                            <button className="icon-btn">
                                <FaCommentDots className="icon" /> <span>3</span>
                            </button>
                            <button className="icon-btn">
                                <FaShareAlt className="icon" />
                            </button>
                        </div>

                        {/* Right */}
                        <div className="right-actions">
                            <button className="save-btn">
                                <FaSave className="icon" /> Save
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <Bottom/>
        </div>
    );
}
