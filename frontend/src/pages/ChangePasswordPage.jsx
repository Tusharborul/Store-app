import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authApi } from '../services/endpoints';
import { useToast } from '../context/ToastContext';
import FormField, { inputClass } from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { validationRules } from '../utils/validation';

export default function ChangePasswordPage() {
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await authApi.changePassword({
        currentPassword: data.currentPassword,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });
      showToast('Password updated', 'success');
      reset();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md">
      <h3 className="text-xl font-semibold text-stone-800 mb-4">Change password</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg border border-stone-200 p-5">
        <FormField label="Current password" error={errors.currentPassword?.message}>
          <input
            type="password"
            className={inputClass(errors.currentPassword)}
            {...register('currentPassword', { required: 'Required' })}
          />
        </FormField>

        <FormField label="New password" error={errors.password?.message}>
          <input
            type="password"
            className={inputClass(errors.password)}
            {...register('password', validationRules.password)}
          />
        </FormField>

        <FormField label="Confirm new password" error={errors.confirmPassword?.message}>
          <input
            type="password"
            className={inputClass(errors.confirmPassword)}
            {...register('confirmPassword', {
              required: 'Required',
              validate: (val) => val === watch('password') || 'Passwords do not match',
            })}
          />
        </FormField>

        <Button type="submit" loading={submitting} className="mt-1">
          Save
        </Button>
      </form>
    </div>
  );
}
