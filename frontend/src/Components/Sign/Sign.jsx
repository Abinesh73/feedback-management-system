import React, { useState, useRef } from "react";
import "./Sign.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Sign = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  // 🔹 Login states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // 🔹 SignUp states
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState(""); // optional
  const [signupAvatar, setSignupAvatar] = useState(""); // optional
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  // 🔹 Reset password states
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetMessage, setResetMessage] = useState("");
  const [resetOtpSent, setResetOtpSent] = useState(false);

  const navigate = useNavigate();

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8000/auth/login", {
        email: loginEmail,
        password: loginPassword,
      });

      alert("Login successful ✅");
      if (response.data.access_token) {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("user_id", response.data.user_id);
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("email", response.data.email);
        localStorage.setItem("phone", response.data.phone || "");
        localStorage.setItem("avatar", response.data.avatar || "");

        navigate("/home");
      }
    } catch (error) {
      alert(error.response?.data?.detail || "Login failed ❌");
    }
  };

  // ---------------- OTP Handling ----------------
  const handleGenerateOtp = async () => {
  try {
    await axios.post("http://localhost:8000/auth/request-signup-otp", {
      email: signupEmail,
    });
    setOtpSent(true);
    alert("OTP sent to your email ✅");
  } catch (err) {
    alert(err.response?.data?.detail || "Failed to send OTP ❌");
  }
};

  const handleOtpChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // ---------------- SIGNUP ----------------
const handleVerifyOtp = async () => {
  try {
    const enteredOtp = otp.join("");
    await axios.post("http://localhost:8000/auth/verify-signup-otp", {
       email: signupEmail,
  otp: enteredOtp,
 
    });
    alert("OTP verified ✅ Now complete signup");
    setOtpSent(false); // hide OTP input after verification
  } catch (err) {
    alert(err.response?.data?.detail || "OTP verification failed ❌");
  }
};

// ---------------- SIGNUP ----------------
const handleRegister = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post("http://localhost:8000/auth/signup", {
      username: signupUsername,
      email: signupEmail,
      password: signupPassword,
      phone: signupPhone || null,
      avatar: signupAvatar || null,
    });

    alert("Signup successful 🎉");
    console.log("Signup response:", response.data);

    // Reset fields
    setSignupUsername("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupPhone("");
    setSignupAvatar("");
    setOtp(["", "", "", "", "", ""]);
    setIsSignUp(false);
  } catch (error) {
    alert(error.response?.data?.detail || "Signup failed ❌");
  }
};
  // ---------------- RESET PASSWORD ----------------
  const handleSendOtp = async () => {
    try {
      await axios.post("http://localhost:8000/auth/request-reset", { email: resetEmail });
      setResetOtpSent(true);
      setResetMessage("OTP sent to your email ✅");
    } catch (err) {
      setResetMessage(err.response?.data?.detail || "Failed to send OTP ❌");
    }
  };

  const handleResetPassword = async () => {
    try {
      await axios.post("http://localhost:8000/auth/reset-password", {
        email: resetEmail,
        otp: resetOtp,
        new_password: newPassword,
      });
      setResetMessage("Password reset successfully ✅");
      setShowReset(false);
      setResetOtpSent(false);
      setResetEmail("");
      setResetOtp("");
      setNewPassword("");
    } catch (err) {
      setResetMessage(err.response?.data?.detail || "Failed to reset password ❌");
    }
  };

  return (
    <div className={`container ${isSignUp ? "sign-up-mode" : ""}`}>
      <div className="forms-container">
        <div className="signin-signup">
          {/* ----------- LOGIN FORM ----------- */}
          <form onSubmit={handleLogin} className="sign-in-form">
            <h2 className="title">Sign in</h2>
            <div className="input-field">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <input type="submit" value="Login" className="btn solid" />
            <p
              className="forgot-password-text"
              style={{ cursor: "pointer", marginTop: "10px", color: "#5995fd" }}
              onClick={() => setShowReset(true)}
            >
              Forgot Password?
            </p>
          </form>

          {/* ----------- SIGNUP FORM ----------- */}
          <form onSubmit={handleRegister} className="sign-up-form">
            <h2 className="title">Sign up</h2>
            <div className="input-field">
              <i className="fas fa-user"></i>
              <input
                type="text"
                placeholder="Username"
                value={signupUsername}
                onChange={(e) => setSignupUsername(e.target.value)}
                required
              />
            </div>

            {/* Email + Generate OTP */}
            <div className="input-field" style={{ display: "flex", alignItems: "center" }}>
            <div className="input-field otp-email">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
              </div>
              <button
                type="button"
                onClick={handleGenerateOtp}
                className="btn"
                style={{ marginLeft: "10px", padding: "0 12px", height: "40px" }}
              >
                Generate OTP
              </button>
            </div>
            
            {/* OTP Field */}
            {otpSent && (
              <div className="otp-container">
                <div className="otp-row">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    ref={(el) => (inputRefs.current[index] = el)}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="otp-box"
                  />
                ))}
                </div>
                  <button type="button" className="btn" onClick={handleVerifyOtp}>
      Verify OTP
    </button>
              </div>
            )}

            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn">Sign up</button>
          </form>
        </div>
      </div>

      {/* ----------- RESET PASSWORD MODAL ----------- */}
      {showReset && (
        <div className="reset-password-box">
          <h3>Reset Password</h3>
          {!resetOtpSent ? (
            <>
              <input
                type="email"
                placeholder="Enter your email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
              <button className="btn" onClick={handleSendOtp}>Send OTP</button>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={resetOtp}
                onChange={(e) => setResetOtp(e.target.value)}
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button className="btn" onClick={handleResetPassword}>Reset Password</button>
            </>
          )}
          {resetMessage && <p style={{ marginTop: "10px", color: "#5995fd" }}>{resetMessage}</p>}
          <p
            style={{ cursor: "pointer", marginTop: "10px", color: "red" }}
            onClick={() => {
              setShowReset(false);
              setResetOtpSent(false);
              setResetEmail("");
              setResetOtp("");
              setNewPassword("");
              setResetMessage("");
            }}
          >
            Cancel
          </p>
        </div>
      )}

      {/* ----------- PANELS ----------- */}
      <div className="panels-container">
        <div className="panel left-panel">
          <div className="content">
            <h3>Hello, Welcome!</h3>
            <p>Sign up to share your feedback and suggestions, and help us build something better together.</p>
            <button className="btn transparent" onClick={() => setIsSignUp(true)}>Sign up</button>
          </div>
          <img src="/log.svg" className="image" alt="Login" />
        </div>

        <div className="panel right-panel">
          <div className="content">
            <h3>Welcome Back</h3>
            <p>Sign in to share your ideas, give feedback, and stay connected with us.</p>
            <button className="btn transparent" onClick={() => setIsSignUp(false)}>Sign in</button>
          </div>
          <img src="/register.svg" className="image" alt="Register" />
        </div>
      </div>
    </div>
  );
};

export default Sign;
