import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/endpoints';
import { useDebounce } from '../../hooks/useDebounce';
import { usePagination } from '../../hooks/usePagination';
import DataTable from '../../components/ui/DataTable';
import Pagination from '../../components/ui/Pagination';
import Button from '../../components/ui/Button';
import { formatRole } from '../../utils/constants';

export default function AdminUsersPage() {
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const debounced = useDebounce(filters);
  const { page, setPage, reset } = usePagination();
  const [result, setResult] = useState({ users: [], pagination: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reset();
  }, [debounced, reset]);

  useEffect(() => {
    setLoading(true);
    adminApi
      .users({ ...debounced, page, limit: 10 })
      .then((res) => setResult(res.data.data))
      .finally(() => setLoading(false));
  }, [debounced, page]);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address', className: 'max-w-xs truncate' },
    {
      key: 'role',
      label: 'Role',
      render: (row) => (
        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
          {formatRole(row.role)}
        </span>
      ),
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <Link to={`/admin/users/${row.id}`} className="text-brand-600 hover:underline text-sm">
          View
        </Link>
      ),
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h3 className="text-xl font-semibold">Users</h3>
        <Link to="/admin/users/new">
          <Button>Add User</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {['name', 'email', 'address'].map((field) => (
          <input
            key={field}
            placeholder={field === 'name' ? 'Name e.g. Rajesh' : field === 'email' ? 'Email' : 'City or PIN'}
            className="px-3 py-2 rounded-lg border border-stone-200 text-sm"
            value={filters[field]}
            onChange={(e) => setFilters((f) => ({ ...f, [field]: e.target.value }))}
          />
        ))}
        <select
          className="px-3 py-2 rounded-lg border border-stone-200 text-sm"
          value={filters.role}
          onChange={(e) => setFilters((f) => ({ ...f, role: e.target.value }))}
        >
          <option value="">All roles</option>
          <option value="admin">Admin</option>
          <option value="user">Customer</option>
          <option value="store_owner">Dukaan owner</option>
        </select>
      </div>

      <DataTable columns={columns} data={result.users} loading={loading} />
      <Pagination
        page={page}
        totalPages={result.pagination.totalPages || 1}
        onPageChange={setPage}
      />
    </div>
  );
}
