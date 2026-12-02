import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { backendUrl } from "../config";

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${backendUrl}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": sessionStorage.getItem("bearer-token")
            ? `Bearer ${sessionStorage.getItem("bearer-token")}`
            : "",
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed.");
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
        <p className="eyebrow">Welcome back</p>
        <h1>Log in</h1>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required value={form.password} onChange={updateField} /></label>
        <button className="button button-primary button-full" type="submit">Log in</button>
        <p className="form-footnote">New to GiftLink? <Link to="/app/register">Create an account</Link></p>
      </form>
    </main>
  );
}

export default LoginPage;
