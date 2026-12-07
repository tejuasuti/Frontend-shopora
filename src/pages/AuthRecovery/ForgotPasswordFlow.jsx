import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  RefreshCw,
  ShieldCheck,
  User
} from "lucide-react";
import { motion } from "framer-motion";

function AuthVisualPanel() {
  return (
    <section className="visual-panel">
      <div className="visual-noise" />
      <div className="visual-topline">
        <span>EST. 2024</span>
        <span>CURATED DAILY</span>
      </div>
      <motion.div
        className="hero-photo-wrap"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.15, ease: [0.77, 0, 0.18, 1], delay: 0.15 }}
      >
        <motion.img
          src="https://images.pexels.com/photos/13131123/pexels-photo-13131123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1000"
          alt="Curated handbags in a modern boutique"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8 }}
        />
        <div className="photo-wash" />
      </motion.div>
      <div className="visual-copy">
        <p className="eyebrow">SHOP THE FEELING</p>
        <h1>
          Your Style,<br />
          <em>Your Story.</em>
        </h1>
        <p className="visual-subtitle">
          Discover products you love.<br />
          Shop smarter, live better.
        </p>
      </div>
      <div className="visual-footer">
        <span>SECURE ACCOUNT RECOVERY</span>
        <ArrowRight size={16} />
      </div>
    </section>
  );
}

function AuthLogo() {
  return (
    <Link to="/shop" className="logo" data-testid="shopora-logo">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <span>SHOPORA</span>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Forgot Password Page (/forgot-password)
// ─────────────────────────────────────────────────────────────
export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid registered email address.");
      return;
    }

    setError("");
    setStatusMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unable to send verification code. Please try again.");
        setLoading(false);
        return;
      }

      const msg = data.message || "A verification code has been sent to your registered email.";
      setStatusMessage(msg);
      sessionStorage.setItem("shopora_recovery_email", trimmed.toLowerCase());
      sessionStorage.setItem("shopora_otp_sent_at", String(Date.now()));

      setTimeout(() => {
        navigate("/verify-otp", {
          state: {
            email: trimmed.toLowerCase(),
            infoMessage: msg
          }
        });
      }, 900);
    } catch {
      setError("Network error while connecting to authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-shell" data-testid="forgot-password-page">
      <AuthVisualPanel />
      <section className="form-panel">
        <div className="form-inner">
          <AuthLogo />
          <div className="form-heading">
            <p className="eyebrow dark-eyebrow">ACCOUNT RECOVERY</p>
            <h2>
              Forgot Your Password<span>?</span>
            </h2>
            <p>
              Don&apos;t worry! Enter your registered email address and we will send you a verification code.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate data-testid="forgot-password-form">
            <label className="field-label" htmlFor="recovery-email">
              Registered Email Address
            </label>
            <div className="input-wrap">
              <Mail size={17} />
              <input
                id="recovery-email"
                type="email"
                data-testid="forgot-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                autoComplete="email"
              />
            </div>

            {error && (
              <p className="form-message error" data-testid="forgot-error-message">
                {error}
              </p>
            )}
            {statusMessage && (
              <p className="form-message success" data-testid="forgot-success-message">
                {statusMessage}
              </p>
            )}

            <button
              className="primary-button"
              type="submit"
              disabled={loading}
              data-testid="send-otp-button"
            >
              {loading ? "Sending Code..." : "Send OTP"} <ArrowUpRight size={18} />
            </button>
          </form>

          <div className="auth-back-row">
            <Link to="/" className="auth-back-link" data-testid="back-to-login-link">
              <ArrowLeft size={15} /> Back to Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. OTP Verification Page (/verify-otp)
// ─────────────────────────────────────────────────────────────
export function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email =
    location.state?.email || sessionStorage.getItem("shopora_recovery_email") || "";
  const initialNotice =
    location.state?.infoMessage || "A verification code has been sent to your registered email.";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(initialNotice);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [expirySeconds, setExpirySeconds] = useState(300); // 5 minutes
  const [resendCooldown, setResendCooldown] = useState(60); // 60 seconds
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setExpirySeconds((prev) => (prev > 0 ? prev - 1 : 0));
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleDigitChange = (index, value) => {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    // Handle multi-digit paste
    if (clean.length > 1) {
      const pasted = clean.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      pasted.forEach((ch, idx) => {
        next[idx] = ch;
      });
      setDigits(next);
      const focusIdx = Math.min(pasted.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = clean[0];
    setDigits(next);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otp = digits.join("");
    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }
    if (expirySeconds === 0) {
      setError("This verification code has expired. Please click Resend OTP.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid verification code.");
        setLoading(false);
        return;
      }

      sessionStorage.setItem("shopora_reset_token", data.resetToken);
      navigate("/reset-password", {
        state: {
          email,
          resetToken: data.resetToken
        }
      });
    } catch {
      setError("Network error while verifying OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || resending) return;
    setError("");
    setResending(true);

    try {
      const res = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unable to resend OTP right now.");
        if (data.retryAfterSeconds) {
          setResendCooldown(data.retryAfterSeconds);
        }
      } else {
        setDigits(["", "", "", "", "", ""]);
        setExpirySeconds(data.expiresInSeconds || 300);
        setResendCooldown(data.resendCooldownSeconds || 60);
        setNotice(data.message || "A new verification code has been sent to your registered email.");
        inputRefs.current[0]?.focus();
      }
    } catch {
      setError("Network error while resending OTP.");
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="login-shell" data-testid="verify-otp-page">
      <AuthVisualPanel />
      <section className="form-panel">
        <div className="form-inner">
          <AuthLogo />
          <div className="form-heading">
            <p className="eyebrow dark-eyebrow">EMAIL VERIFICATION</p>
            <h2>
              Verify Your Email<span>.</span>
            </h2>
            <p>Enter the six-digit code sent to your email ({email}).</p>
          </div>

          {notice && (
            <p className="form-message success" style={{ marginBottom: 16 }}>
              {notice}
            </p>
          )}

          <form onSubmit={handleVerify} noValidate data-testid="verify-otp-form">
            <label className="field-label">6-Digit Verification Code</label>
            <div className="otp-grid" data-testid="otp-input-group">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  className="otp-box"
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  data-testid={`otp-digit-${idx}`}
                  aria-label={`OTP digit ${idx + 1}`}
                />
              ))}
            </div>

            <div className="otp-meta-row">
              <span className={expirySeconds <= 30 ? "otp-timer urgent" : "otp-timer"} data-testid="otp-expiry-timer">
                {expirySeconds > 0
                  ? `Code expires in ${formatTimer(expirySeconds)}`
                  : "Code expired"}
              </span>

              <button
                type="button"
                className="otp-resend-btn"
                disabled={resendCooldown > 0 || resending}
                onClick={handleResend}
                data-testid="resend-otp-button"
              >
                <RefreshCw size={13} />
                {resendCooldown > 0
                  ? `Resend OTP in ${resendCooldown}s`
                  : resending
                  ? "Sending..."
                  : "Resend OTP"}
              </button>
            </div>

            {error && (
              <p className="form-message error" data-testid="otp-error-message">
                {error}
              </p>
            )}

            <button
              className="primary-button"
              type="submit"
              disabled={loading || expirySeconds === 0}
              data-testid="verify-otp-button"
            >
              {loading ? "Verifying..." : "Verify OTP"} <ShieldCheck size={18} />
            </button>
          </form>

          <div className="auth-back-row">
            <Link to="/forgot-password" className="auth-back-link" data-testid="otp-back-link">
              <ArrowLeft size={15} /> Back
            </Link>
            <Link to="/" className="auth-back-link">
              Back to Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Reset Password Page (/reset-password)
// ─────────────────────────────────────────────────────────────
function evaluatePasswordStrength(pw) {
  const checks = {
    length: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw)
  };
  const score = Object.values(checks).filter(Boolean).length;
  let label = "Too Weak";
  let level = 0;
  if (score <= 2) {
    label = "Weak";
    level = 1;
  } else if (score === 3) {
    label = "Fair";
    level = 2;
  } else if (score === 4) {
    label = "Good";
    level = 3;
  } else if (score === 5) {
    label = "Strong";
    level = 4;
  }
  return { checks, score, label, level };
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email =
    location.state?.email || sessionStorage.getItem("shopora_recovery_email") || "";
  const resetToken =
    location.state?.resetToken || sessionStorage.getItem("shopora_reset_token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email || !resetToken) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, resetToken, navigate]);

  const strength = evaluatePasswordStrength(newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (strength.score < 5) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Confirm Password must match New Password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          resetToken,
          newPassword,
          confirmPassword
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unable to update password.");
        setLoading(false);
        return;
      }

      sessionStorage.removeItem("shopora_reset_token");
      sessionStorage.removeItem("shopora_recovery_email");
      sessionStorage.removeItem("shopora_otp_sent_at");

      const msg = data.message || "Your password has been changed successfully.";
      setSuccessMsg(msg);

      setTimeout(() => {
        navigate("/", { state: { passwordResetSuccess: msg } });
      }, 1500);
    } catch {
      setError("Network error while updating password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-shell" data-testid="reset-password-page">
      <AuthVisualPanel />
      <section className="form-panel">
        <div className="form-inner">
          <AuthLogo />
          <div className="form-heading">
            <p className="eyebrow dark-eyebrow">NEW CREDENTIALS</p>
            <h2>
              Create New Password<span>.</span>
            </h2>
            <p>Choose a strong password to secure your SHOPORA account.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate data-testid="reset-password-form">
            <label className="field-label" htmlFor="new-password">
              New Password
            </label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                id="new-password"
                type={showNew ? "text" : "password"}
                data-testid="new-password-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowNew(!showNew)}
                data-testid="toggle-new-password"
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {newPassword && (
              <div className="pw-strength-box" data-testid="password-strength-indicator">
                <div className="pw-bars">
                  {[1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className={`pw-bar ${strength.level >= bar ? `lvl-${strength.level}` : ""}`}
                    />
                  ))}
                  <small className={`pw-label lvl-${strength.level}`}>{strength.label}</small>
                </div>
                <div className="pw-criteria">
                  <span className={strength.checks.length ? "ok" : ""}>✓ 8+ chars</span>
                  <span className={strength.checks.upper ? "ok" : ""}>✓ Uppercase</span>
                  <span className={strength.checks.lower ? "ok" : ""}>✓ Lowercase</span>
                  <span className={strength.checks.number ? "ok" : ""}>✓ Number</span>
                  <span className={strength.checks.special ? "ok" : ""}>✓ Special</span>
                </div>
              </div>
            )}

            <label className="field-label" htmlFor="confirm-password">
              Confirm Password
            </label>
            <div className="input-wrap">
              <KeyRound size={17} />
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                data-testid="confirm-password-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowConfirm(!showConfirm)}
                data-testid="toggle-confirm-password"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p className="form-message error" data-testid="reset-error-message">
                {error}
              </p>
            )}
            {successMsg && (
              <p className="form-message success" data-testid="reset-success-message">
                {successMsg}
              </p>
            )}

            <button
              className="primary-button"
              type="submit"
              disabled={loading || Boolean(successMsg)}
              data-testid="update-password-button"
            >
              {loading ? "Updating Password..." : "Update Password"} <Check size={18} />
            </button>
          </form>

          <div className="auth-back-row">
            <Link to="/" className="auth-back-link">
              <ArrowLeft size={15} /> Back to Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Create Account Page (/create-account)
// ─────────────────────────────────────────────────────────────
export function CreateAccountPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = evaluatePasswordStrength(password);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail || !password) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/register", {
        name: normalizedName,
        email: normalizedEmail,
        password
      });
      localStorage.removeItem("shopora_token");
      localStorage.removeItem("shopora_user_session");
      sessionStorage.removeItem("shopora_token");
      sessionStorage.removeItem("shopora_user_session");
      if (data.token) {
        localStorage.setItem("shopora_token", data.token);
      }
      localStorage.setItem("shopora_user_session", JSON.stringify(data.user));
      navigate("/shop");
    } catch (err) {
      setError(
        err.response?.data?.error || "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-shell" data-testid="create-account-page">
      <AuthVisualPanel />
      <section className="form-panel">
        <div className="form-inner">
          <AuthLogo />
          <div className="form-heading">
            <p className="eyebrow dark-eyebrow">NEW MEMBER</p>
            <h2>
              Make it yours<span>.</span>
            </h2>
            <p>Create your SHOPORA account to start shopping.</p>
          </div>

          <form onSubmit={handleRegister} noValidate data-testid="register-form">
            <label className="field-label" htmlFor="reg-name">
              Full Name
            </label>
            <div className="input-wrap">
              <User size={17} />
              <input
                id="reg-name"
                data-testid="register-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
              />
            </div>

            <label className="field-label" htmlFor="reg-email">
              Email Address
            </label>
            <div className="input-wrap">
              <Mail size={17} />
              <input
                id="reg-email"
                type="email"
                data-testid="register-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <label className="field-label" htmlFor="reg-password">
              Password
            </label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                id="reg-password"
                data-testid="register-password-input"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 chars (A-z, 0-9, symbol)"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {password && (
              <div className="pw-strength-box">
                <div className="pw-bars">
                  {[1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className={`pw-bar ${strength.level >= bar ? `lvl-${strength.level}` : ""}`}
                    />
                  ))}
                  <small className={`pw-label lvl-${strength.level}`}>{strength.label}</small>
                </div>
                <div className="pw-criteria">
                  <span className={strength.checks.length ? "ok" : ""}>✓ 8+ chars</span>
                  <span className={strength.checks.upper ? "ok" : ""}>✓ Uppercase</span>
                  <span className={strength.checks.lower ? "ok" : ""}>✓ Lowercase</span>
                  <span className={strength.checks.number ? "ok" : ""}>✓ Number</span>
                  <span className={strength.checks.special ? "ok" : ""}>✓ Special</span>
                </div>
              </div>
            )}

            {error && (
              <p className="form-message error" data-testid="register-error-message">
                {error}
              </p>
            )}

            <button className="primary-button" type="submit" disabled={loading} data-testid="register-submit-button">
              {loading ? "Creating Account..." : "Create Account"} <ArrowUpRight size={18} />
            </button>
          </form>

          <p className="register-prompt">
            Already have an account? <Link to="/">Sign In</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
