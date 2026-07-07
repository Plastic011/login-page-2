import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import { FaGoogle, FaFacebookF, FaGithub } from "react-icons/fa";
import "./App.css";

export default function App() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="page">
      <div className={`auth-container ${isSignUp ? "right-panel-active" : ""}`}>
        {/* Sign Up Form */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSubmit}>
            <h1>Create Account</h1>
            <div className="social-row">
              <button type="button" className="social-btn" aria-label="Sign up with Google">
                <FaGoogle />
              </button>
              <button type="button" className="social-btn" aria-label="Sign up with Facebook">
                <FaFacebookF />
              </button>
              <button type="button" className="social-btn" aria-label="Sign up with GitHub">
                <FaGithub />
              </button>
            </div>
            <span className="divider-text">or use your email for registration</span>

            <div className="input-group">
              <FiUser className="input-icon" />
              <input type="text" placeholder="Full Name" required />
            </div>
            <div className="input-group">
              <FiMail className="input-icon" />
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input-group">
              <FiLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <button type="submit" className="primary-btn">
              Sign Up
            </button>

            <p className="toggle-mobile">
              Already have an account?{" "}
              <button type="button" onClick={() => setIsSignUp(false)}>
                Sign In
              </button>
            </p>
          </form>
        </div>

        {/* Sign In Form */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleSubmit}>
            <h1>Sign In</h1>
            <div className="social-row">
              <button type="button" className="social-btn" aria-label="Sign in with Google">
                <FaGoogle />
              </button>
              <button type="button" className="social-btn" aria-label="Sign in with Facebook">
                <FaFacebookF />
              </button>
              <button type="button" className="social-btn" aria-label="Sign in with GitHub">
                <FaGithub />
              </button>
            </div>
            <span className="divider-text">or use your account</span>

            <div className="input-group">
              <FiMail className="input-icon" />
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input-group">
              <FiLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <a href="#forgot" className="forgot-link">
              Forgot your password?
            </a>

            <button type="submit" className="primary-btn">
              Sign In
            </button>

            <p className="toggle-mobile">
              Don&apos;t have an account?{" "}
              <button type="button" onClick={() => setIsSignUp(true)}>
                Sign Up
              </button>
            </p>
          </form>
        </div>

        {/* Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>Already have an account? Sign in to keep exploring.</p>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setIsSignUp(false)}
              >
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, Friend!</h1>
              <p>New here? Create an account and start your journey with us.</p>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setIsSignUp(true)}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
