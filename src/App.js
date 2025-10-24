import { useState } from "react";
import "./App.css";

function App() {
  const [showSignup, setShowSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  // ---------- LOGIN ----------
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/user/user-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      console.log("Login Response:", data);
      alert(data.message || "Login request sent successfully");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Login failed. Please try again.");
    }
  };

  // ---------- SIGNUP ----------
  const handleSignup = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/user/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          dob: "2000-01-01",
          gender: "male",
          phone_number: "03000000000",
          adress: "Lahore",
        }),
      });

      const data = await res.json();
      console.log("Register Response:", data);
      alert(data.message || "Registration successful");
      if (data.success) setShowSignup(false);
    } catch (error) {
      console.error("Register Error:", error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="main-div">
      <div className="login-container">
        <div className="login-box">
          <p className="logo">Your Logo</p>
          <h3>{showSignup ? "Sign Up" : "Login"}</h3>

          {!showSignup ? (
            // ---------- LOGIN FORM ----------
            <form onSubmit={handleLogin}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="username@gmail.com"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
              />

              <label htmlFor="password">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                id="password"
                required
                value={formData.password}
                onChange={handleChange}
              />

              <div className="text-end mb-3">
                <a href="/" className="link">
                  Forgot Password?
                </a>
              </div>

              <button type="submit" className="btn btn-danger btn-login mb-3">
                Sign In
              </button>

              <p className="text-center text-muted mb-2">or Continue With</p>
              <div className="d-flex justify-content-center social-icons mb-3">
                <button type="button">
                  <img src="assets/images/search.png" width={20} alt="google" />
                </button>
                <button type="button">
                  <img src="assets/images/github.png" width={20} alt="github" />
                </button>
                <button type="button">
                  <img src="assets/images/facebook.png" width={20} alt="facebook" />
                </button>
              </div>

              <p className="text-center text-muted">
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="link"
                  onClick={() => setShowSignup(true)}
                >
                  Register for free
                </button>
              </p>
            </form>
          ) : (
            // ---------- SIGNUP FORM ----------
            <form onSubmit={handleSignup}>
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                id="name"
                required
                value={formData.name}
                onChange={handleChange}
              />

              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="username@gmail.com"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
              />

              <label htmlFor="password">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                id="password"
                required
                value={formData.password}
                onChange={handleChange}
              />

              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                id="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
              />

              <button type="submit" className="btn btn-danger btn-login mb-3">
                Register
              </button>

              <p className="text-center text-muted">
                Already have an account?{" "}
                <button
                  type="button"
                  className="link"
                  onClick={() => setShowSignup(false)}
                >
                  Back to Login
                </button>
              </p>
            </form>
          )}
        </div>

        <div className="illustration">
          <img src="assets/images/main img.png" alt="3D Character" />
        </div>
      </div>
    </div>
  );
}

export default App;