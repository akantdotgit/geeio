import { useState } from 'react';
import {
  FIELD_IDS,
  INITIAL_FORM_DATA,
  submitContactForm,
  validateContactField,
  validateContactForm,
} from '../utils/contactForm';

/**
 * Manages state, client-side validation, and submission lifecycle for the contact form.
 */
export default function useContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState({});
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [submitError, setSubmitError] = useState('');

  const isSubmitting = status === 'submitting';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: validateContactField(name, value) }));
    }
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setFieldErrors((prev) => ({ ...prev, [name]: validateContactField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const { errors, isValid } = validateContactForm(formData);
    setFieldErrors(errors);

    if (!isValid) {
      const firstInvalidField = Object.keys(INITIAL_FORM_DATA).find((key) => errors[key]);
      if (firstInvalidField) {
        document.getElementById(FIELD_IDS[firstInvalidField])?.focus();
      }
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      await submitContactForm({ ...formData, botcheck });
      setFormData(INITIAL_FORM_DATA);
      setFieldErrors({});
      setBotcheck('');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setSubmitError(
        err?.message || 'Something went wrong. Please check your connection and try again.'
      );
    }
  };

  const handleRetry = () => {
    setSubmitError('');
    setStatus('idle');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setFieldErrors({});
    setBotcheck('');
    setSubmitError('');
    setStatus('idle');
  };

  return {
    formData,
    fieldErrors,
    botcheck,
    setBotcheck,
    status,
    submitError,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    handleRetry,
    handleReset,
  };
}
