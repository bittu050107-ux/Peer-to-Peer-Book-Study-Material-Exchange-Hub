import { BookOpen, Mail, MapPin, Phone } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-about">
          <div className="footer-logo">
            <BookOpen size={30} />
            <h2>BookSwap</h2>
          </div>

          <p>
            Share your books, exchange knowledge and connect with students.
            Let's make learning affordable for everyone.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#books">Popular Books</a>
          <a href="#footer">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>
            <Mail size={17} /> support@bookswap.com
          </p>
          <p>
            <Phone size={17} /> +91 9876543210
          </p>
          <p>
            <MapPin size={17} /> India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 BookSwap. All rights reserved.</p>
        <p>Made with care for students ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;
