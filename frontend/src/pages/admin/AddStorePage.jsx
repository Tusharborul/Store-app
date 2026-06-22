import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../context/ToastContext';
import FormField, { inputClass } from '../../components/ui/FormField';
import Button from '../../components/ui/Button';

export default function AddStorePage() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [owners, setOwners] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    adminApi.storeOwners().then((res) => setOwners(res.data.data));
  }, []);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await adminApi.createStore({ ...data, ownerId: parseInt(data.ownerId, 10) });
      showToast('Store added', 'success');
      navigate('/admin/stores');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h3 className="text-xl font-semibold mb-6">Add Store</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-slate-200 p-6">
        <FormField label="Store Name" error={errors.name?.message}>
          <input className={inputClass(errors.name)} {...register('name', { required: 'Required' })} />
        </FormField>

        <FormField label="Store Email" error={errors.email?.message}>
          <input
            type="email"
            className={inputClass(errors.email)}
            {...register('email', { required: 'Required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
          />
        </FormField>

        <FormField label="Address" error={errors.address?.message}>
          <textarea rows={2} className={inputClass(errors.address)} {...register('address', { required: 'Required' })} />
        </FormField>

        <FormField label="Store Owner" error={errors.ownerId?.message}>
          <select className={inputClass(errors.ownerId)} {...register('ownerId', { required: 'Select an owner' })}>
            <option value="">Choose owner...</option>
            {owners.map((o) => (
              <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
            ))}
          </select>
        </FormField>

        <div className="flex gap-3 mt-2">
          <Button type="submit" loading={submitting}>Add Store</Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
