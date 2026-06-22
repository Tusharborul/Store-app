import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/endpoints';
import { useDebounce } from '../../hooks/useDebounce';
import { usePagination } from '../../hooks/usePagination';
import DataTable from '../../components/ui/DataTable';
import Pagination from '../../components/ui/Pagination';
import Button from '../../components/ui/Button';

export default function AdminStoresPage() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const debouncedName = useDebounce(name);
  const debouncedAddress = useDebounce(address);
  const { page, setPage, reset } = usePagination();
  const [result, setResult] = useState({ stores: [], pagination: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reset();
  }, [debouncedName, debouncedAddress, sortBy, sortDir, reset]);

  useEffect(() => {
    setLoading(true);
    adminApi
      .stores({
        name: debouncedName,
        address: debouncedAddress,
        sortBy,
        sortDir,
        page,
        limit: 10,
      })
      .then((res) => setResult(res.data.data))
      .finally(() => setLoading(false));
  }, [debouncedName, debouncedAddress, sortBy, sortDir, page]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };

  const columns = [
    { key: 'name', label: 'Store Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address', className: 'max-w-xs' },
    {
      key: 'averageRating',
      label: 'Avg Rating',
      render: (row) => (
        <span className="font-medium text-amber-600">{row.averageRating}</span>
      ),
    },
    {
      key: 'owner',
      label: 'Owner',
      render: (row) => row.owner?.name || '—',
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h3 className="text-xl font-semibold">Stores</h3>
        <Link to="/admin/stores/new">
          <Button>Add Store</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          placeholder="Search shop name"
          className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="City, state or PIN"
          className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => toggleSort('name')}>
            Name {sortBy === 'name' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
          </Button>
          <Button variant="secondary" onClick={() => toggleSort('address')}>
            Address {sortBy === 'address' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
          </Button>
        </div>
      </div>

      <DataTable columns={columns} data={result.stores} loading={loading} />
      <Pagination
        page={page}
        totalPages={result.pagination.totalPages || 1}
        onPageChange={setPage}
      />
    </div>
  );
}
