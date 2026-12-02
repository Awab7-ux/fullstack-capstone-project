import React from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import MainPage from "./components/MainPage";
import DetailsPage from "./components/DetailsPage";
import SearchPage from "./components/SearchPage";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import Profile from "./components/Profile";

function HomePage() {
  return (
    <main className="hero page-width">
      <p className="eyebrow">Good things deserve another home</p>
      <h1>GiftLink</h1>
      <p className="hero-tagline">Give what you no longer need. Find what you do.</p>
      <p className="hero-copy">
        Connect with your community to pass useful household items along and discover something
        you can use. Less waste, more neighborly giving.
      </p>
      <Link className="button button-primary hero-button" to="/app">Get Started</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/app" element={<MainPage />} />
        <Route path="/app/product/:productId" element={<DetailsPage />} />
        <Route path="/app/search" element={<SearchPage />} />
        <Route path="/app/login" element={<LoginPage />} />
        <Route path="/app/register" element={<RegisterPage />} />
        <Route path="/app/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
