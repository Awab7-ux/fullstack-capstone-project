import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { backendUrl } from "../config";

function getNameParts() {
  const name = sessionStorage.getItem("user-name") || "";
  const firstSpace = name.indexOf(" ");
  if (firstSpace < 0) return { firstName: name, lastName: "" };
  return { firstName: name.slice(0, firstSpace), lastName: name.slice(firstSpace + 1) };
}

function Profile() {
  const token = sessionStorage.getItem("bearer-token");
  const email = sessionStorage.getItem("user-email");
  const [form, setForm] = useState(getNameParts);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!token || !email) return <Navigate to="/app/login" replace />;

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const response = await fetch(`${backendUrl}/api/auth/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "email": email,
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Profile update failed.");
      sessionStorage.setItem("bearer-token", data.authtoken);
      sessionStorage.setItem("user-name", data.userName);
      setMessage("Your profile has been updated.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="auth-page">
      <form className="panel auth-form" onSubmit={submit}>
        <p className="eyebrow">Your account</p>
        <h1>Profile</h1>
        <p className="profile-email">{email}</p>
        {message && <p className="notice notice-success" role="status">{message}</p>}
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <label>First name<input name="firstName" required value={form.firstName} onChange={updateField} /></label>
        <label>Last name<input name="lastName" required value={form.lastName} onChange={updateField} /></label>
        <button className="button button-primary button-full" type="submit">Save changes</button>
      </form>
    </main>
  );
}

export default Profile;
