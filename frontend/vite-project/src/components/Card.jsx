import { motion } from "framer-motion";

export default function Card({ color, title,  image, zIndex }) {
  return (
    <motion.div
      style={{
        background: color,
        zIndex,
      }}
      className="perkcard"
      layout
    >
      <div className="perkcard-content">
        <div className="perkcard-text">
          <h2>{title}</h2>
        </div>
        <div className="perkcard-image">
          <img src={image} alt={title} />
        </div>
      </div>
    </motion.div>
  );
}
