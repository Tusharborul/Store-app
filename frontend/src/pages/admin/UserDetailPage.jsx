import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminApi } from '../../services/endpoints';
import Spinner from '../../components/ui/Spinner';
import { formatRole } from '../../utils/constants';
export default function UserDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .user(id)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!data?.user) {
    return <p className="text-slate-500">User not found</p>;
  }

  const { user, store, averageRating } = data;

  return (
    <div className="max-w-2xl">
      <Link to="/admin/users" className="text-sm text-brand-600 hover:underline mb-4 inline-block">
        ← Back to users
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-xl font-semibold mb-4">{user.name}</h3>

        <dl className="space-y-3 text-sm">
          <div className="flex gap-2">
            <dt className="text-slate-500 w-24">Email</dt>
            <dd className="text-slate-800">{user.email}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-slate-500 w-24">Address</dt>
            <dd className="text-slate-800">{user.address}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-slate-500 w-24">Role</dt>
            <dd className="text-slate-800">{formatRole(user.role)}</dd>
          </div>
        </dl>

        {user.role === 'store_owner' && store && (
          <div className="mt-6 pt-6 border-t border-slate-100">
            <h4 className="font-medium text-slate-800 mb-2">Owned Store</h4>
            <p className="text-sm text-slate-600">{store.name}</p>
            <p className="text-sm text-slate-500">{store.address}</p>
            <p className="mt-2 text-lg font-semibold text-amber-600">
              Avg Rating: {averageRating ?? 'N/A'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
