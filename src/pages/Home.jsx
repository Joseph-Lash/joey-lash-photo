import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <motion.main
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Parallax Hero */}
      <section
        className="hero"
        style={{
          backgroundImage: "url('/photos/home/hero.JPG')",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-overlay"></div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="hero-title"
        >
          Joey Lash Photo
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="hero-subtitle"
        >
          Photography Content Creator
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="hero-scroll"
        >
          <span>↓ Explore</span>
        </motion.div>
      </section>

      {/* Category Grid */}
      <section className="categories">
        {[
          { title: "About", path: "/about" },
          { title: "Gallery", path: "/gallery" },
          { title: "Print Store", path: "/store" },
          { title: "Contact", path: "/contact" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="category-card"
          >
            <Link to={item.path} className="category-link">
              <h2>{item.title}</h2>
              <p>→</p>
            </Link>
          </motion.div>
        ))}
      </section>
    </motion.main>
  );
}
