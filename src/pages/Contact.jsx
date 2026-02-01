import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";

export default function Contact() {
  const [state, handleSubmit] = useForm("mwvqeoll"); 

  return (
    <motion.section
      className="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="section-title">Contact</h1>
      <p className="text-center text-neutral-500 mb-10">
        For collaborations or other inquiries, reach out below.
      </p>

      {state.succeeded ? (
        <p className="text-center text-green-600 text-lg">
          Thanks! Your message has been sent.
        </p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Name"
            required
          />

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            required
          />

          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
          />

          <textarea
            id="message"
            name="message"
            placeholder="Message"
            required
          />

          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />

          <button type="submit" disabled={state.submitting}>
            {state.submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </motion.section>
  );
}
