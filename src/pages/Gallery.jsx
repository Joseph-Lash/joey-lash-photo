import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const galleryData = {
  Venice: [
    "/photos/gallery/venice/venice1.JPG",
    "/photos/gallery/venice/venice2.JPG",
    "/photos/gallery/venice/venice3.JPG",
    "/photos/gallery/venice/venice4.JPG",
  ],
  London: [
    "/photos/gallery/london/london1.jpg",
    "/photos/gallery/london/london2.jpg",
    "/photos/gallery/london/london3.jpg",
  ],
  Rome: [
    "/photos/gallery/rome/rome1.jpg",
    "/photos/gallery/rome/rome2.jpg",
    "/photos/gallery/rome/rome3.jpg",
  ],
  Yellowstone: [
    "/photos/gallery/yellowstone/yellowstone1.jpg",
    "/photos/gallery/yellowstone/yellowstone2.jpg",
    "/photos/gallery/yellowstone/yellowstone3.jpg",
  ],
  "Grand Teton": [
    "/photos/gallery/teton/teton1.jpg",
    "/photos/gallery/teton/teton2.jpg",
    "/photos/gallery/teton/teton3.jpg",
    "/photos/gallery/teton/teton4.jpg",
    "/photos/gallery/teton/teton5.jpg",
    "/photos/gallery/teton/teton6.jpg"
  ],
};

export default function Gallery() {
  const categories = Object.keys(galleryData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <motion.section
      className="gallery-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="section-title">Gallery</h1>
      <p className="gallery-subtitle">
        My frames from around the world.
      </p>

      {/* CATEGORY FILTER */}
      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`gallery-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* IMAGE GRID */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          className="gallery"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {galleryData[activeCategory].map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt={`${activeCategory}-${i}`}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
