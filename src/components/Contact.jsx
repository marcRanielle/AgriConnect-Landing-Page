import { motion } from "framer-motion";
import { Send, Mail, Phone } from "lucide-react";
import "../index.css";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [messageSent, setMessageSent] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_3ibvgls",  
        "template_5f5yrxg", 
        formRef.current,
        "-nuPXPJxlLvO6ie7-"   
      )
      .then(
        (result) => {
          console.log(result.text);
          setLoading(false);
          setMessageSent(true);
          formRef.current.reset();
        },
        (error) => {
          console.log(error.text);
          setLoading(false);
          setMessageSent(false);
        }
      );
  };

  return (
    <section id="contact" className="contact-section py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="contact-title text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="contact-subtitle">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info p-8 rounded-2xl shadow-sm border"
          >
            <h3 className="contact-info-title text-2xl font-bold mb-8">
              Contact Information
            </h3>
            <div className="space-y-6">
              <div className="contact-item flex items-start gap-4">
                <div className="contact-icon bg-contact-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="contact-item-title">Email Us</h4>
                  <p>agriconnect.psu@gmail.com</p>
                  <p>marcnavy.web@gmail.com</p>
                </div>
              </div>

              <div className="contact-item flex items-start gap-4">
                <div className="contact-icon bg-contact-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="contact-item-title">Call Us</h4>
                  <p>+63 981-289-7199</p>
                  <p>Mon-Fri, 9am - 3pm</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form p-8 rounded-2xl shadow-lg border-t-4 border-form-primary"
          >
            <div className="space-y-6">
              <div>
                <label className="contact-label">Your Name</label>
                <input
                  type="text"
                  name="user_name"
                  className="contact-input"
                  placeholder="Juan Dela Cruz"
                  required
                />
              </div>
              <div>
                <label className="contact-label">Email Address</label>
                <input
                  type="email"
                  name="user_email"
                  className="contact-input"
                  placeholder="juan@example.com"
                  required
                />
              </div>
              <div>
                <label className="contact-label">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  className="contact-input contact-textarea"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="contact-btn flex items-center justify-center gap-2"
                disabled={loading}
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                <Send size={18} />
              </button>
              {messageSent === true && (
                <p className="text-green-600 mt-2">Message sent successfully!</p>
              )}
              {messageSent === false && (
                <p className="text-red-600 mt-2">Failed to send message. Try again.</p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
