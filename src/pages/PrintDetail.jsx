import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { prints } from "../data/prints";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export default function PrintDetail() {
  const { slug } = useParams();
  const print = prints.find(p => p.slug === slug);

  const [selectedSize, setSelectedSize] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!print) return <p>Print not found.</p>;

  function handleCheckout() {
  if (!selectedSize) {
    alert("Please select a size");
    return;
  }

  window.location.href = selectedSize.paymentLink;
}

  return (
    <section className="print-page">
      <Link to="/store" className="back-link">
        ← Back to Print Store
      </Link>

      <div className="print-layout">
        {/* Image */}
        <div className="print-image">
          <img src={print.image} alt={print.title} />
        </div>

        {/* Details */}
        <div className="print-details">
          <h1>{print.title}</h1>
          <p className="print-price">from ${print.sizes[0].price}.00</p>

          <p className="print-description">{print.description}</p>

          <p className="print-meta">
            Printed on archival fine art paper.<br />
            Ships within 7 business days.<br />
            Certificate of authenticity included.
          </p>

          {/* Size selector */}
          <div className="option-group">
            <label>Size</label>
            <div className="size-grid">
              {print.sizes.map(size => (
                <button
                  key={size.label}
                  className={`size-button ${
                    selectedSize?.label === size.label ? "selected" : ""
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            className="add-to-cart"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? "Redirecting…" : "Add to Cart"}
          </button>

          {print.limited && (
            <p className="edition-note">
              Limited edition of {print.edition}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
