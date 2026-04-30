import "./hero.css";
import profileImg from "../assets/abdulqudus.jpg"

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-text">
                <p className="hero-greeting">Hi, I'm</p>
                <h1 className="hero-name">Qudus <span>Sakiru</span></h1>
                <h2 className="hero-title">Frontend Developer</h2>
                <p className="hero-bio">
                    I specialize in building responsive web applications using React, focused on performance and clean user experience.
                </p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>

            <div className="hero-image">
                <img src={profileImg} alt="Sakiru Qudus - Frontend Developer" />
            </div>
        </section>
    )
}

export default Hero;
