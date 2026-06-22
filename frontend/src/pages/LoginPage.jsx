import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import FormField, { inputClass } from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { APP_NAME, getDefaultRoute } from '../utils/constants';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const user = await login(data.email, data.password);
      const firstName = user.name.split(' ')[0];
      showToast(`Welcome back, ${firstName}`, 'success');
      navigate(getDefaultRoute(user.role));
    } catch (err) {
      showToast(err.message || 'Could not sign in', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-surface">
      <div className="hidden lg:flex lg:w-[42%] bg-sidebar text-white flex-col justify-between p-10">
        <div>
          <p className="text-brand-100 text-sm font-medium tracking-wide uppercase">India</p>
          <h1 className="text-3xl font-bold mt-2">{APP_NAME}</h1>
        </div>

        <div className="space-y-4">
          <p className="text-stone-300 text-lg leading-relaxed max-w-sm">
            Rate the kirana, electronics shop, and medical store down your lane. One login for customers, owners, and admins.
          </p>
          <p className="text-stone-500 text-sm">
            Built for neighbourhood stores across Delhi, Gujarat, Karnataka, and more.
          </p>
        </div>

        <p className="text-stone-600 text-xs">v1.0 · internal build</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[400px]">
          <div className="lg:hidden mb-8">
            <h1 className="text-2xl font-bold text-stone-800">{APP_NAME}</h1>
            <p className="text-stone-500 text-sm mt-1">Sign in to continue</p>
          </div>

          <h2 className="text-xl font-semibold text-stone-800 hidden lg:block">Sign in</h2>
          <p className="text-stone-500 text-sm mt-1 mb-6">
            New here?{' '}
            <Link to="/register" className="text-brand-600 hover:underline">
              Create an account
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <FormField label="Email" error={errors.email?.message}>
              <input
                type="email"
                placeholder="you@gmail.com"
                className={inputClass(errors.email)}
                {...register('email', { required: 'Email is required' })}
              />
            </FormField>

            <FormField label="Password" error={errors.password?.message}>
              <input
                type="password"
                className={inputClass(errors.password)}
                {...register('password', { required: 'Password is required' })}
              />
            </FormField>

            <Button type="submit" loading={submitting} className="w-full mt-1">
              Sign in
            </Button>
          </form>

          <details className="mt-8 text-xs text-stone-500">
            <summary className="cursor-pointer text-stone-600 font-medium">Test logins</summary>
            <div className="mt-3 space-y-1.5 pl-1 border-l-2 border-stone-200 ml-1 pl-3">
              <p><span className="text-stone-700">Admin</span> — vikram.sharma@localdukaan.in / Admin@123</p>
              <p><span className="text-stone-700">Owner</span> — rajesh.patel@gmail.com / Owner@123</p>
              <p><span className="text-stone-700">Customer</span> — arjun.nair@gmail.com / User@12345</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
