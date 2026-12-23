import { Heart, ArrowRight } from "lucide-react";
import { books } from "../../data/books";
import "./BestSellerSection.css";

function BestSellerSection() {
  return (
    <section className="bestseller-section" id="books">
      <div className="section-heading">
        <span>OUR COLLECTION</span>
        <h2>Popular Books</h2>
        <p>Discover books shared by our student community.</p>
      </div>

      <div className="books-grid">
        {books.map((book) => (
          <div className="book-card" key={book.id}>
            <div className="book-image">
              <img src={book.image} alt={book.title} />
              <span className="book-condition">{book.condition}</span>
              <button className="wishlist-btn" aria-label="Add to wishlist">
                <Heart size={19} />
              </button>
            </div>

            <div className="book-info">
              <h3>{book.title}</h3>
              <p>By {book.author}</p>

              <div className="book-bottom">
                <strong>₹{book.price}</strong>
                <button className="view-book-btn">
                  View Details <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSellerSection;
