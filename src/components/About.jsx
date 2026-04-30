import "./About.css";
import profileImg from "../assets/abdulqudus.jpg";

const About = () => {
    return (
        <section className="about" id="about">
            <div className="about-image">
                <img src={profileImg} alt="Qudus Sakiru - Frontend Developer" />
            </div>
            <div className="about-text">
                <h2 className="about-heading">About <span>Me</span></h2>
                <p>
                    I'm Qudus Sakiru, a frontend developer.
                    I specialize in building responsive and user-friendly web
                    applications using React and modern web technologies.
                    I enjoy turning ideas into clean, usable web interfaces.
                </p>
                <p>
                    I started web development out of curiosity, and quickly became obsessed with building real, functional web apps and building real projects along the way
                    to sharpen my skills.
                </p>
                <p>
                    My long-term goal is to build a global tech product that solves
                    real problems for people — starting from Africa and reaching the world.
                </p>

                <a href="/resume.pdf" className="btn btn-primary" target="_blank" rel="noreferrer">Download my Resume</a>
            </div>
        </section>
    )
}

export default About