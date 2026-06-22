import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../context/ToastContext';
import FormField, { inputClass } from '../../components/ui/FormField';
import Button from '../../components/ui/Button';
import { validationRules } from '../../utils/validation';

export default function AddUserPage() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { role: 'user' },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await adminApi.createUser(data);
      showToast('User created', 'success');
      navigate('/admin/users');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h3 className="text-xl font-semibold mb-6">Add User</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-slate-200 p-6">
        <FormField label="Name" error={errors.name?.message}>
          <input className={inputClass(errors.name)} {...register('name', validationRules.name)} />
        </FormField>

        <FormField label="Email" error={errors.email?.message}>
          <input type="email" className={inputClass(errors.email)} {...register('email', validationRules.email)} />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <input type="password" className={inputClass(errors.password)} {...register('password', validationRules.password)} />
        </FormField>

        <FormField label="Address" error={errors.address?.message}>
          <textarea rows={2} className={inputClass(errors.address)} {...register('address', validationRules.address)} />
        </FormField>

        <FormField label="Role" error={errors.role?.message}>
          <select className={inputClass(errors.role)} {...register('role', { required: true })}>
            <option value="user">Normal User</option>
            <option value="store_owner">Store Owner</option>
            <option value="admin">Administrator</option>
          </select>
        </FormField>

        <div className="flex gap-3 mt-2">
          <Button type="submit" loading={submitting}>Create User</Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
