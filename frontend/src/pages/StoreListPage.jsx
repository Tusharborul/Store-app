import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storeApi } from '../services/endpoints';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import DataTable from '../components/ui/DataTable';
import Pagination from '../components/ui/Pagination';
import StarRating from '../components/ui/StarRating';

export default function StoreListPage() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const debouncedName = useDebounce(name);
  const debouncedAddress = useDebounce(address);
  const { page, setPage, reset } = usePagination();
  const [result, setResult] = useState({ stores: [], pagination: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reset();
  }, [debouncedName, debouncedAddress, reset]);

  useEffect(() => {
    setLoading(true);
    storeApi
      .list({ name: debouncedName, address: debouncedAddress, page, limit: 10 })
      .then((res) => setResult(res.data.data))
      .finally(() => setLoading(false));
  }, [debouncedName, debouncedAddress, page]);

  const columns = [
    {
      key: 'name',
      label: 'Shop',
      render: (row) => (
        <Link to={`/stores/${row.id}`} className="text-brand-600 hover:underline font-medium">
          {row.name}
        </Link>
      ),
    },
    { key: 'address', label: 'Location', className: 'max-w-sm' },
    {
      key: 'averageRating',
      label: 'Rating',
      render: (row) => (
        <span>
          <span className="font-semibold text-amber-600">{row.averageRating}</span>
          <span className="text-stone-400 text-xs ml-1">({row.ratingCount} votes)</span>
        </span>
      ),
    },
    {
      key: 'myRating',
      label: 'Yours',
      render: (row) =>
        row.myRating ? (
          <StarRating value={row.myRating} readonly size="sm" />
        ) : (
          <span className="text-stone-400 text-xs">—</span>
        ),
    },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold text-stone-800">Shops</h3>
      <p className="text-sm text-stone-500 mt-1 mb-5">
        Search by name or city — you can change your rating anytime
      </p>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          placeholder="e.g. Patel Kirana"
          className="flex-1 px-3 py-2 rounded-md border border-stone-200 text-sm bg-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="e.g. Surat, Bengaluru, Jaipur"
          className="flex-1 px-3 py-2 rounded-md border border-stone-200 text-sm bg-white"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <DataTable
        columns={columns}
        data={result.stores}
        loading={loading}
        emptyMessage="No shops found for that search"
      />
      <Pagination
        page={page}
        totalPages={result.pagination.totalPages || 1}
        onPageChange={setPage}
      />
    </div>
  );
}
