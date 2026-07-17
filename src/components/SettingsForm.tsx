import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

const settingsFormSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  portfolioUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((value) => (value ?? '') === '' || /^(https?:\/\/).+/i.test(value ?? ''), {
      message: 'Enter a valid URL',
    }),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;

type SettingsFormProps = {
  onSubmit?: (values: SettingsFormValues) => Promise<void> | void;
  initialValues?: Partial<SettingsFormValues>;
};

function SettingsForm({ onSubmit, initialValues }: SettingsFormProps) {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      portfolioUrl: '',
      ...initialValues,
    },
  });

  const onSubmitHandler: SubmitHandler<SettingsFormValues> = async (values) => {
    setShowSuccessMessage(false);

    if (onSubmit) {
      await onSubmit(values);
    }

    setShowSuccessMessage(true);
    reset(values);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit(onSubmitHandler)} noValidate>
      <div className="form-field">
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'full-name-error' : undefined}
          {...register('fullName')}
        />
        {errors.fullName ? (
          <p className="error-text" id="full-name-error" role="alert">
            {errors.fullName.message}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p className="error-text" id="email-error" role="alert">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="portfolioUrl">Portfolio URL</label>
        <input
          id="portfolioUrl"
          type="url"
          autoComplete="url"
          placeholder="https://example.com"
          aria-invalid={Boolean(errors.portfolioUrl)}
          aria-describedby={errors.portfolioUrl ? 'portfolio-url-error' : undefined}
          {...register('portfolioUrl')}
        />
        {errors.portfolioUrl ? (
          <p className="error-text" id="portfolio-url-error" role="alert">
            {errors.portfolioUrl.message}
          </p>
        ) : null}
      </div>

      <button className="submit-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Settings'}
      </button>

      {showSuccessMessage ? (
        <div className="success-banner" role="status">
          Settings Saved Successfully
        </div>
      ) : null}
    </form>
  );
}

export default SettingsForm;
