import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { backendUrl } from "../config";

function DetailsPage() {
  const { productId } = useParams();
  const [gift, setGift] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${backendUrl}/api/gifts/${encodeURIComponent(productId)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load this gift.");
        return data;
      })
      .then((item) => {
        if (active) setGift(item);
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message);
      });
    return () => {
      active = false;
    };
  }, [productId]);

  if (error) {
    return <main className="page-width page-section"><p className="notice notice-error">{error}</p><Link to="/app">Back to gifts</Link></main>;
  }
  if (!gift) {
    return <main className="page-width page-section"><p>Loading gift...</p></main>;
  }

  return (
    <main className="page-width page-section">
      <Link className="back-link" to="/app">← All gifts</Link>
      <article className="detail-layout">
        <img className="detail-image" src={gift.image} alt={gift.name} />
        <div>
          <span className="badge">{gift.condition}</span>
          <h1>{gift.name}</h1>
          <p className="detail-description">{gift.description}</p>
          <dl className="detail-facts">
            <div><dt>Category</dt><dd>{gift.category}</dd></div>
            <div><dt>Age</dt><dd>{gift.age_years} years</dd></div>
            <div><dt>Location</dt><dd>{gift.zipcode}</dd></div>
            <div><dt>Posted</dt><dd>{new Date(gift.date_added * 1000).toLocaleDateString()}</dd></div>
          </dl>
          <p className="contact-line">Posted by {gift.posted_by}</p>
          <section className="comments">
            <h2>Comments</h2>
            {gift.comments && gift.comments.length > 0 ? (
              <ul>{gift.comments.map((comment, index) => <li key={comment.id || index}>{comment.text || comment}</li>)}</ul>
            ) : <p>No comments yet.</p>}
          </section>
        </div>
      </article>
    </main>
  );
}

export default DetailsPage;
