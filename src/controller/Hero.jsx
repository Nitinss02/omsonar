// src/sections/Hero/Hero.jsx
import "./Hero.css";

const Hero = ({ setShowContact }) => {
    const handleScrollToContact = () => {
        setShowContact(true);
        setTimeout(() => {

            const el = document.getElementById("contact-section");
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };

    return (
        <section className="hero" id="hero-section">
            <div className="hero__corner-block"></div>

            <div className="hero__content">
                <h1 className="hero__name">omsonar</h1>
                <p className="hero__subtitle">visual artist</p>

                <p className="hero__tag">/visual/</p>
                <p className="hero__text">
                    The origin of everything seen – where thought becomes form,
                    emotion finds shape, and stories come alive.
                </p>

                <button className="hero__button" onClick={handleScrollToContact}>
                    Get in Touch
                </button>
            </div>

            <div className="hero__arrow"><span></span></div>
        </section>
    );
};

export default Hero;
