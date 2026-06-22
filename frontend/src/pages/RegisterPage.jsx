import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import FormField, { inputClass } from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { validationRules } from '../utils/validation';
import { APP_NAME } from '../utils/constants';

export default function RegisterPage() {
  const { register: signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await signup(data);
      showToast('Account created — you can start rating shops', 'success');
      navigate('/stores');
    } catch (err) {
      showToast(err.message || 'Registration failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface">
      <div className="w-full max-w-lg">
        <p className="text-sm text-stone-500 mb-2">{APP_NAME}</p>
        <div className="bg-white rounded-xl border border-stone-200 p-7 shadow-sm">
          <h2 className="text-xl font-semibold text-stone-800">Register as customer</h2>
          <p className="text-stone-500 text-sm mt-1 mb-6">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 hover:underline">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <FormField label="Full name" error={errors.name?.message} hint="At least 20 characters">
              <input
                placeholder="e.g. Rahul Verma"
                className={inputClass(errors.name)}
                {...register('name', validationRules.name)}
              />
            </FormField>

            <FormField label="Email" error={errors.email?.message}>
              <input
                type="email"
                placeholder="rahul.verma@gmail.com"
                className={inputClass(errors.email)}
                {...register('email', validationRules.email)}
              />
            </FormField>

            <FormField label="Password" error={errors.password?.message} hint="8–16 chars, one uppercase, one special">
              <input
                type="password"
                className={inputClass(errors.password)}
                {...register('password', validationRules.password)}
              />
            </FormField>

            <FormField label="Address" error={errors.address?.message}>
              <textarea
                rows={3}
                placeholder="House/flat no., street, area, city, state, PIN"
                className={inputClass(errors.address)}
                {...register('address', validationRules.address)}
              />
            </FormField>

            <Button type="submit" loading={submitting} className="w-full mt-1">
              Create account
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
