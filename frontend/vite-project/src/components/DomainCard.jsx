//import { motion } from "framer-motion";

export default function DomainCard({  title,  description, image }) {
  return (
    <div
      className="domaincard"
      layout
    >
      <div className="domaincard-content">
      <div className="domaincard-image">
          <img src={image} alt={title} />
        </div>
        <div className="domaincard-text">
          <h2>{title}</h2>
        </div>
        <div className="domaincard-desc">
          <h2>{description}</h2>
        </div>
        
      </div>
    </div>
  );
}
