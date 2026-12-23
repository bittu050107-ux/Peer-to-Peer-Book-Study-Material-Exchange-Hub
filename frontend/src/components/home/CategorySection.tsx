import {
  Atom,
  Palette,
  BookHeart,
  Baby,
  Landmark,
  FlaskConical,
} from "lucide-react";

import "./CategorySection.css";

const categories = [
  { name: "Science", icon: Atom },
  { name: "Technology", icon: FlaskConical },
  { name: "Art", icon: Palette },
  { name: "History", icon: Landmark },
  { name: "Romance", icon: BookHeart },
  { name: "Children", icon: Baby },
];

function CategorySection() {
  return (
    <section className="category-section" id="categories">
      <div className="section-heading">
        <span>EXPLORE OUR COLLECTION</span>
        <h2>Popular Categories</h2>
        <p>Find the right books for your learning journey.</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div className="category-card" key={category.name}>
              <div className="category-icon">
                <Icon size={34} strokeWidth={1.6} />
              </div>
              <h3>{category.name}</h3>
              <span>Explore Books</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CategorySection;
