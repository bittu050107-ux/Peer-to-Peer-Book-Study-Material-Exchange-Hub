import { ArrowRight, BookOpen, Search } from "lucide-react";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">WELCOME TO BOOKSWAP</span>

        <h1>
          Books Are A <span>Uniquely Portable Magic</span>
        </h1>

        <p>
          Discover a world of knowledge. Buy, sell and exchange books with
          fellow students. Share your books and spread knowledge.
        </p>

        <div className="hero-search">
          <Search size={20} />
          <input type="text" placeholder="Search books, notes or subjects..." />
          <button>Search</button>
        </div>

        <a href="#categories" className="explore-btn">
          Explore Books <ArrowRight size={18} />
        </a>
      </div>

      <div className="hero-image">
        <div className="hero-circle"></div>
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
          alt="Beautiful collection of books"
        />
        <div className="floating-book-card">
          <BookOpen size={24} />
          <div>
            <strong>Share Knowledge</strong>
            <span>Learn Together</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
