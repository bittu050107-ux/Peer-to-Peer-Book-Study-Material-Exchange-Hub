import { Search, MessageCircle, BookOpen } from "lucide-react";
import "./HowItWorksSection.css";

const steps = [
  {
    number: "01",
    title: "Find Your Books",
    description:
      "Search for books and study materials shared by other students.",
    icon: Search,
  },
  {
    number: "02",
    title: "Connect with Students",
    description: "Connect with book owners and discuss the exchange details.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Exchange & Learn",
    description: "Exchange books and share knowledge with your community.",
    icon: BookOpen,
  },
];

function HowItWorksSection() {
  return (
    <section className="how-section">
      <div className="section-heading">
        <span>START YOUR JOURNEY</span>
        <h2>How BookSwap Works</h2>
        <p>Three simple steps to share books and spread knowledge.</p>
      </div>

      <div className="how-grid">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div className="how-card" key={step.number}>
              <span className="how-number">{step.number}</span>

              <div className="how-icon">
                <Icon size={32} />
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorksSection;
