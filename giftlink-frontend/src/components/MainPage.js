import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { backendUrl } from "../config";

function MainPage() {
  const [gifts, setGifts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${backendUrl}/api/gifts`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load gifts right now.");
        return response.json();
      })
      .then((items) => {
        if (active) setGifts(items);
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page-width page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pass it along</p>
          <h1>Gifts from your community</h1>
        </div>
        <Link className="button button-outline" to="/app/search">Find a gift</Link>
      </div>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {!error && gifts.length === 0 && <p className="empty-state">Loading gifts...</p>}
      <div className="gift-grid">
        {gifts.map((gift) => (
          <Link className="gift-card" key={gift.id} to={`/app/product/${gift.id}`}>
            <img
              className="gift-image"
              src={gift.image}
              alt={gift.name}
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />
            <div className="gift-card-content">
              <div className="gift-card-top">
                <h2>{gift.name}</h2>
                <span className={`badge condition-${gift.condition.toLowerCase().replaceAll(" ", "-")}`}>
                  {gift.condition}
                </span>
              </div>
              <p>{gift.category}</p>
              <time dateTime={new Date(gift.date_added * 1000).toISOString()}>
                Added {new Date(gift.date_added * 1000).toLocaleDateString()}
              </time>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default MainPage;
