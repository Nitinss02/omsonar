// src/sections/Contact/Contact.jsx
import { FaArrowLeft } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
    };

    const handleBack = () => {
        const hero = document.getElementById("hero-section");
        if (hero) {
            hero.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className="contact-page" id="contact-section">
            {/* Back arrow */}
            <button className="back-arrow" aria-label="Go back" onClick={handleBack}>
                <FaArrowLeft />
            </button>

            <div className="contact-wrapper">
                <h1 className="contact-title">Contact Us</h1>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>City, Country</label>
                            <input type="text" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea rows="4" />
                    </div>

                    <div className="submit-wrapper">
                        <button type="submit" className="submit-btn">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;
