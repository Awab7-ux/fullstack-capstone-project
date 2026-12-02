import React, { useState } from "react";
import { Link } from "react-router-dom";
import { backendUrl } from "../config";

const categories = ["Living", "Bedroom", "Bathroom", "Kitchen", "Office"];
const conditions = ["New", "Like New", "Older"];

function SearchPage() {
  const [filters, setFilters] = useState({ name: "", category: "", condition: "", age_years: "" });
  const [gifts, setGifts] = useState([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function search(event) {
    event.preventDefault();
    setError("");
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== "") params.set(key, value);
    });

    try {
      const response = await fetch(`${backendUrl}/api/search?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Search failed.");
      setGifts(data);
      setSearched(true);
    } catch (searchError) {
      setError(searchError.message);
    }
  }

  return (
    <main className="page-width page-section">
      <p className="eyebrow">Make a match</p>
      <h1>Search gifts</h1>
      <form className="search-form panel" onSubmit={search}>
        <label>Gift name<input name="name" value={filters.name} onChange={updateField} placeholder="e.g. lamp" /></label>
        <label>Category
          <select name="category" value={filters.category} onChange={updateField}>
            <option value="">Any category</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label>Condition
          <select name="condition" value={filters.condition} onChange={updateField}>
            <option value="">Any condition</option>
            {conditions.map((condition) => <option key={condition}>{condition}</option>)}
          </select>
        </label>
        <label>Maximum age (years)
          <input name="age_years" type="number" min="0" step="0.1" value={filters.age_years} onChange={updateField} />
        </label>
        <button className="button button-primary" type="submit">Search</button>
      </form>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {searched && !error && (
        <section className="search-results">
          <h2>{gifts.length} {gifts.length === 1 ? "gift" : "gifts"} found</h2>
          <div className="gift-grid">
            {gifts.map((gift) => (
              <Link className="gift-card" key={gift.id} to={`/app/product/${gift.id}`}>
                <img className="gift-image" src={gift.image} alt={gift.name} />
                <div className="gift-card-content"><h2>{gift.name}</h2><p>{gift.category} · {gift.condition}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default SearchPage;
