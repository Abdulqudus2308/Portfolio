import "./Skills.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import {VscVscode} from "react-icons/vsc";

const skills = [
    { id: 1, name: "HTML5", icon: <FaHtml5 />, color: "#e34f26" },
    { id: 2, name: "CSS3", icon: <FaCss3Alt />, color: "#1572b6" },
    { id: 3, name: "JavaScript", icon: <FaJs />, color: "#f7df1e" },
    { id: 4, name: "React", icon: <FaReact />, color: "#61dafb" },
    { id: 5, name: "Git", icon: <FaGitAlt />, color: "#f05032" },
    { id: 6, name: "VS Code", icon: <VscVscode />, color: "#007acc" },
]

const Skills = () => {
    return (
        <section className="skills" id="skills">
            <div className="skills-header">
                <h2 className="skills-heading">My <span>Skills</span></h2>
                <p className="skills-subheading">Technologies and tools I work with</p>
            </div>

            <div className="skills-grid">
                {skills.map((skill) => (
                    <div className="skill-card" key={skill.id}>
                        <div className="skill-icon" style={{color: skill.color}}>
                            {skill.icon}
                        </div>
                        <p className="skill-name">{skill.name}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills;