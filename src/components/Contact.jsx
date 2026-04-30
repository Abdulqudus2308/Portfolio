import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Contact = () => {
        const [formData, setFormData] = useState({
            from_name: "",
            from_email: "",
            message: "",
        })
        const [status, setStatus] = useState("")
        const [loading, setLoading] = useState(false)

        const handleChange = (e) => {
            setFormData({...formData, [e.target.name]: e.target.value })
        }

        const handleSubmit = (e) => {
            e.preventDefault()
            setLoading(true)

            emailjs.send(
                "service _azxdvva",
                "template_jue666q",
                formData,
                "Vw7stI6ojEpXvsVUg"
            )
            .then(() => {
                setStatus("success")
                setFormData({ from_name: "", from_email: "", message: "" })
                setLoading(false)
            })
            .catch(() => {
                setStatus("error")
                setLoading(false)
            })
        }

        return (
            <section className="contact" id="contact">
                <div className="contact-header">
                    <h2 className="contact-heading">Get In <span>Touch</span></h2>
                    <p className="contact-subheading">
                        Have a project in mind or want to work together? Send me a message.
                    </p>
                </div>

                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Let's talk</h3>
                        <p>
                            I'm currently open to freelance work and exciting opportunities in web development.
                        </p>
                    </div>
                    <div className="contact-socials">
                        <a href="https://github.com/Abdulqudus2308" target="_blank" rel="noreferrer">
                            <FaGithub />
                        </a>
                        <a href="https://https://www.linkedin.com/in/sakiru-qudus-ayomide-7498693bb?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                            <FaLinkedin />
                        </a>
                        <a href="https://x.com/abdulqudus2308" target="_blank" rel="noreferrer">
                            <FaTwitter />
                        </a>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="from_name">Name</label>
                        <input type="text" id="from_name" name="from_name" value={formData.from_name} onChange={handleChange} placeholder="Your name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="from_email">Email</label>
                        <input type="email" id="from_email" name="from_email" value={formData.from_email} onChange={handleChange} placeholder="your@email.com" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea name="message" id="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." rows="6" required />
                    </div>
                    <button type="submit"  className="btn-submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                    </button>

                    {status === "success" && (
                        <p className="form-success">Message sent Successfully!</p>
                    )}
                    {status === "error" && (
                        <p className="form-eror">Something went wrong. Please try again.</p>
                    )}
                </form>
                
            </section>
        )
}

export default Contact
