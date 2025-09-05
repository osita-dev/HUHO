import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Gallery() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch("/mock/gallery.json") // fetch from public folder
            .then((res) => res.json())
            .then((data) => setItems(data));
    }, []);

    return (
        <div className="gallery">
            {items.map((item) => (

                <div key={item.id} className="gallery-card">
                    <Link to="/singlepage" className="link--style">
                        <img src={item.img} alt={item.label} />
                        <p className="gallery-label">{item.label}</p>
                    </Link>
                </div>

            ))}
        </div>
    );
}
