import { useState } from 'react';

/**
 * Custom hook for managing login form state, validation, and submission.
 * Ready for backend API integration.
 */
export function useLoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email or username is required.';
    } else if (
      formData.email.includes('@') &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear error for the field being edited
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // ──────────────────────────────────────────────
      // Backend API integration point
      // Replace the simulated call below with your
      // actual authentication API request, e.g.:
      //
      //   const response = await fetch('/api/auth/login', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify({
      //       email: formData.email,
      //       password: formData.password,
      //       rememberMe: formData.rememberMe,
      //     }),
      //   });
      //   const data = await response.json();
      //   if (!response.ok) throw new Error(data.message);
      //   // Handle successful login (redirect, store token, etc.)
      // ──────────────────────────────────────────────

      // Simulated API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulated success – replace with real logic
      console.log('Login successful:', {
        email: formData.email,
        rememberMe: formData.rememberMe,
      });

      alert('Login successful! (Demo)');
    } catch (error) {
      setErrors({ form: error.message || 'Login failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return {
    formData,
    errors,
    isSubmitting,
    showPassword,
    handleChange,
    handleSubmit,
    togglePasswordVisibility,
  };
}
