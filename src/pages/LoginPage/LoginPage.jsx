import { Mail, Lock, Eye, EyeOff, ShoppingBag } from 'lucide-react';
import { useLoginForm } from '../../hooks/useLoginForm';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import Checkbox from '../../components/Checkbox/Checkbox';
import Divider from '../../components/Divider/Divider';
import SocialButton from '../../components/SocialButton/SocialButton';
import GoogleIcon from '../../components/SocialButton/GoogleIcon';
import HeroSection from '../../components/HeroSection/HeroSection';
import './LoginPage.css';

/**
 * Login page for the SHOPORA e-commerce application.
 * Fully responsive with a split-screen layout on desktop and
 * a stacked layout on tablet / mobile.
 */
function LoginPage() {
  const {
    formData,
    errors,
    isSubmitting,
    showPassword,
    handleChange,
    handleSubmit,
    togglePasswordVisibility,
  } = useLoginForm();

  const handleForgotPassword = () => {
    // Navigate to password recovery page
    console.log('Navigate to: /forgot-password');
    alert('Redirecting to password recovery… (Demo)');
  };

  const handleCreateAccount = () => {
    // Navigate to registration page
    console.log('Navigate to: /register');
    alert('Redirecting to registration… (Demo)');
  };

  const handleGoogleSignIn = () => {
    console.log('Google sign-in triggered');
    alert('Google sign-in flow… (Demo)');
  };

  return (
    <div className="login-page">
      {/* ─── Left: Hero Visual ─── */}
      <section className="login-page__hero">
        <HeroSection />
      </section>

      {/* ─── Right: Login Form ─── */}
      <section className="login-page__form-section">
        <div className="login-card">
          {/* Brand */}
          <div className="login-card__brand">
            <div className="login-card__logo">
              <ShoppingBag size={22} strokeWidth={1.8} />
            </div>
            <span className="login-card__brand-name">SHOPORA</span>
          </div>

          {/* Heading */}
          <div className="login-card__header">
            <h2 className="login-card__title">Welcome Back!</h2>
            <p className="login-card__subtitle">
              Sign in to continue your shopping journey.
            </p>
          </div>

          {/* Form error */}
          {errors.form && (
            <div className="login-card__form-error">
              <span>{errors.form}</span>
            </div>
          )}

          {/* Form */}
          <form className="login-card__form" onSubmit={handleSubmit} noValidate>
            <InputField
              label="Email Address or Username"
              name="email"
              type="text"
              placeholder="Enter your email or username"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon={Mail}
              autoComplete="email"
            />

            <InputField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon={Lock}
              trailingIcon={showPassword ? EyeOff : Eye}
              onTrailingIconClick={togglePasswordVisibility}
              autoComplete="current-password"
            />

            {/* Remember me & Forgot password */}
            <div className="login-card__options">
              <Checkbox
                label="Remember me"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <button
                type="button"
                className="login-card__forgot"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit */}
            <Button type="submit" isLoading={isSubmitting}>
              Sign In
            </Button>
          </form>

          {/* Social login */}
          <div className="login-card__social">
            <Divider text="Or continue with" />
            <SocialButton
              icon={<GoogleIcon />}
              label="Continue with Google"
              onClick={handleGoogleSignIn}
            />
          </div>

          {/* Create account */}
          <p className="login-card__register">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              className="login-card__register-link"
              onClick={handleCreateAccount}
            >
              Create Account
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
