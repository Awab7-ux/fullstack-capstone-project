import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { backendUrl } from "../config";

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${backendUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        const validationMessage = data.errors?.map((item) => item.msg).join(", ");
        throw new Error(validationMessage || data.error || "Registration failed.");
      }
      sessionStorage.setItem("bearer-token", data.authtoken);
      sessionStorage.setItem("user-name", data.userName);
      sessionStorage.setItem("user-email", data.userEmail);
      navigate("/app");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="auth-page">
      <form className="panel auth-form" onSubmit={submit}>
        <p className="eyebrow">Join your community</p>
        <h1>Create an account</h1>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <label>First name<input name="firstName" autoComplete="given-name" required value={form.firstName} onChange={updateField} /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" required value={form.lastName} onChange={updateField} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} /></label>
        <label>Password<input name="password" type="password" autoComplete="new-password" minLength="8" required value={form.password} onChange={updateField} /></label>
        <button className="button button-primary button-full" type="submit">Register</button>
        <p className="form-footnote">Already a member? <Link to="/app/login">Log in</Link></p>
      </form>
    </main>
  );
}

export default RegisterPage;
