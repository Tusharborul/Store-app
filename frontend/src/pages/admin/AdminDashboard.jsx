import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/endpoints';
import Spinner from '../../components/ui/Spinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .stats()
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-semibold text-stone-800">Dashboard</h3>
      <p className="text-sm text-stone-500 mt-1 mb-6">Today's numbers from the database</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <p className="text-xs text-stone-500 uppercase tracking-wide">Users</p>
          <p className="text-2xl font-bold text-stone-800 mt-1">{stats?.users ?? 0}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <p className="text-xs text-stone-500 uppercase tracking-wide">Stores</p>
          <p className="text-2xl font-bold text-brand-600 mt-1">{stats?.stores ?? 0}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <p className="text-xs text-stone-500 uppercase tracking-wide">Ratings</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{stats?.ratings ?? 0}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/admin/users/new"
          className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-lg px-4 py-3 text-sm hover:border-brand-300 transition-colors"
        >
          <span className="font-medium text-stone-800">+ Add user</span>
          <span className="text-stone-400">admin / customer / owner</span>
        </Link>
        <Link
          to="/admin/stores/new"
          className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-lg px-4 py-3 text-sm hover:border-brand-300 transition-colors"
        >
          <span className="font-medium text-stone-800">+ Add store</span>
          <span className="text-stone-400">assign to owner</span>
        </Link>
      </div>
    </div>
  );
}
