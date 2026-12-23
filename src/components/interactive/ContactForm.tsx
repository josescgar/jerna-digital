import type * as React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';

/**
 * Form state types
 */
type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Translations for the contact form
 */
export interface ContactFormTranslations {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  success: string;
  successSubtitle: string;
  error: string;
  errorSubtitle: string;
  tryAgain: string;
  validation: {
    nameRequired: string;
    nameMinLength: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    messageMinLength: string;
  };
}

interface ContactFormProps {
  translations: ContactFormTranslations;
}

/**
 * Web3Forms API configuration
 * Access key should be set via environment variable
 */
const WEB3FORMS_ACCESS_KEY: string =
  (import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as string | undefined) ?? '';

/**
 * Validates email format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * ContactForm component with Web3Forms integration.
 * Includes client-side validation, honeypot spam protection,
 * and accessible form controls.
 */
export default function ContactForm({
  translations: t,
}: ContactFormProps): React.ReactElement {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [website, setWebsite] = useState('');

  /**
   * Validates form data and returns errors object
   */
  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t.validation.nameRequired;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t.validation.nameMinLength;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.validation.emailRequired;
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = t.validation.emailInvalid;
    }

    if (!formData.message.trim()) {
      newErrors.message = t.validation.messageRequired;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t.validation.messageMinLength;
    }

    return newErrors;
  }

  /**
   * Handles input changes
   */
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  /**
   * Handles form submission via Web3Forms API
   */
  async function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();

    // Check honeypot (spam protection)
    if (website.trim()) {
      setStatus('error');
      return;
    }

    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrors({});

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New contact from ${formData.name} via Jerna Digital`,
          from_name: 'Jerna Digital Contact Form',
        }),
      });

      const result = (await response.json()) as { success: boolean };

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setWebsite('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="space-y-6"
      noValidate
    >
      {/* Name field */}
      <div className="space-y-2">
        <Label htmlFor="name" required>
          {t.name}
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder={t.namePlaceholder}
          value={formData.name}
          onChange={handleChange}
          error={!!errors.name}
          disabled={status === 'submitting'}
          autoComplete="name"
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="appear font-bold" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email field */}
      <div className="space-y-2">
        <Label htmlFor="email" required>
          {t.email}
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder={t.emailPlaceholder}
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          disabled={status === 'submitting'}
          autoComplete="email"
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="appear font-bold" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Message field */}
      <div className="space-y-2">
        <Label htmlFor="message" required>
          {t.message}
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder={t.messagePlaceholder}
          value={formData.message}
          onChange={handleChange}
          error={!!errors.message}
          disabled={status === 'submitting'}
          rows={5}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="appear font-bold" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="form-helper">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Submit button */}
      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <span className="flex items-center gap-2">
            <svg
              className="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {t.sending}
          </span>
        ) : (
          t.submit
        )}
      </Button>

      {/* Status messages */}
      {status === 'success' && (
        <div
          className="appear bg-foreground text-background rounded-2xl p-5"
          role="status"
        >
          <p className="font-bold">{t.success}</p>
          <p className="mt-1">{t.successSubtitle}</p>
        </div>
      )}

      {status === 'error' && (
        <div
          className="appear border-foreground rounded-2xl border-3 p-5"
          role="alert"
        >
          <p className="font-bold">{t.error}</p>
          <p className="mt-1">{t.errorSubtitle}</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="link mt-3"
          >
            {t.tryAgain}
          </button>
        </div>
      )}
    </form>
  );
}
