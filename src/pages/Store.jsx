import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { prints } from "../data/prints";

export default function Store() {
  return (
    <motion.section
      className="gallery-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="section-title">Print Store</h1>
      <p className="text-center text-neutral-500 mb-12 max-w-xl mx-auto">
        Fine art prints available in multiple sizes. Printed on archival paper.
      </p>

      <div className="gallery">
        {prints.map((print, i) => (
          <motion.div
            key={print.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="print-card"
          >
            <Link to={`/store/${print.id}`}>
              <img src={print.image} alt={print.title} />
              <div className="print-overlay">
                <h3>{print.title}</h3>
                <p>{print.location}</p>
                {print.limited && <span>Limited Edition</span>}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
