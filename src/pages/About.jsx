import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      className="about"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="section-title">About Me</h1>

      <div className="about-container">
        <motion.img
          src="/photos/about/about1.jpg"
          alt="Joey Lash"
          className="about-photo"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
        <div className="about-text">
          <p>
            Hi I'm <strong>Joey Lash</strong> — a photographer from Rochester, MN but currently in Lynchburg VA. I love traveling around the world taking pictures of things I find cool.
          </p>
          <p>You can see my work in the gallery.</p>
        </div>
      </div>
    </motion.section>
  );
}
