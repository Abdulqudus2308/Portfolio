import "./Projects.css";
import cartImg from "../assets/cart.png";
import quizImg from "../assets/quiz.png";
import ecommerceImg from "../assets/ecommerce.png";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Frontend Quiz App",
    description: "An interactive quiz application built with React. Users can select a topic, answer questions, and get their final score at the end.",
    image: quizImg,
    tech: ["React", "CSS", "Fetch API"],
    live: "https://quiz-app-ofw6.vercel.app/",
    github: "https://github.com/Abdulqudus2308/Quiz_app",
  },
  {
    id: 2,
    title: "Ecommerce Product Page",
    description: "A product page for a sneaker brand with an image gallery, quantity selector, and a fully functional add to cart feature.",
    image: ecommerceImg,
    tech: ["HTML", "CSS", "JavaScript", "Fetch API"],
    live: "https://ecommerce-product-page-two-indol.vercel.app/",
    github: "https://github.com/Abdulqudus2308/Ecommerce-product-page-",
  },
  {
    id: 3,
    title: "Product List with Cart",
    description: "A dessert product listing page with a dynamic cart. Built with vanilla JavaScript and the Fetch API for data loading.",
    image: cartImg,
    tech: ["HTML", "CSS", "JavaScript", "Fetch API"],
    live: "https://product-list-with-cart-main-6qny.vercel.app/",
    github: "https://github.com/Abdulqudus2308/Product-list-with-cart-main",
  },
]

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-header">
        <h2 className="projects-heading">My <span>Projects</span></h2>
        <p className="projects-subheading">A few things I've built so far</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <a href={project.live} target="_blank" rel="noreferrer" className="overlay-btn">
                  <FaExternalLinkAlt /> Live
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="overlay-btn">
                  <FaGithub /> Code
                </a>
              </div>
            </div>

            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, index) => (
                  <span className="tech-tag" key={index}>{tech}</span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects;