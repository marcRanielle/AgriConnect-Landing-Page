import { Leaf, Mail } from "lucide-react";
import "../index.css";

const Footer = () => {
  return (
    <footer className="footer-section py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="footer-brand col-span-1">
            <a
              href="#"
              className="flex items-center gap-2 mb-6 footer-logo group"
            >
              <div className="p-2 rounded-lg text-white transition-colors">
                <img
                  src="/assets/images/logo.png"
                  alt="Leaf Icon"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="text-2xl font-bold">AgriConnect</span>
            </a>
            <p className="footer-description mb-6 leading-relaxed">
              A mobile platform that connects businesses and farmers for
              seamless product requests, transactions, and deals. It simplifies
              sourcing for businesses while helping farmers reach new markets
              efficiently.
            </p>
          </div>

          <div>
            <h4 className="footer-heading mb-6">Learn more about our study</h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="footer-link">
                  Publication
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Download Pdf
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <a href="#hero" className="footer-link">
                  Hero
                </a>
              </li>
              <li>
                <a href="#features" className="footer-link">
                  Features
                </a>
              </li>
              <li>
                <a href="#download" className="footer-link">
                  Download
                </a>
              </li>
              <li>
                <a href="#contact" className="footer-link">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading mb-6">Developers & Researchers</h4>
            <ul className="space-y-4">
              <li>
                <p>Glycewin Miguel Bristol</p>
              </li>
              <li>
                <p>Marc Ranielle Rabanillo</p>
              </li>
              <li>
                <p>Chester John Gomba</p>
              </li>
              <li>
                <p>James Carlo Garcia</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} AgriConnect. All rights reserved.
          </p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <div className="flex gap-4">
              {[Leaf, Mail].map((Icon, idx) => (
                <a
                  key={idx}
                  href="mailto:agriconnect.psu@gmail.com"
                  className="footer-social"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
