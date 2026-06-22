import { useEffect, useState } from 'react';
import { storeApi } from '../services/endpoints';
import Spinner from '../components/ui/Spinner';
import DataTable from '../components/ui/DataTable';
import StarRating from '../components/ui/StarRating';
import EmptyState from '../components/ui/EmptyState';
import { DATE_FMT } from '../utils/constants';

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storeApi
      .ownerDashboard()
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!data?.store) {
    return (
      <EmptyState
        title="No shop linked yet"
        description="Ask Vikram (admin) to assign your dukaan to this account."
      />
    );
  }

  const columns = [
    { key: 'user', label: 'Customer', render: (row) => row.user?.name },
    {
      key: 'ratingValue',
      label: 'Stars',
      render: (row) => <StarRating value={row.ratingValue} readonly size="sm" />,
    },
    {
      key: 'updatedAt',
      label: 'When',
      render: (row) => new Date(row.updatedAt).toLocaleDateString('en-IN', DATE_FMT),
    },
  ];

  return (
    <div>
      <div className="bg-white rounded-lg border border-stone-200 p-5 mb-5">
        <p className="text-xs text-stone-500 uppercase tracking-wide">Your shop</p>
        <h3 className="text-xl font-bold text-stone-800 mt-1">{data.store.name}</h3>
        <p className="text-stone-600 text-sm mt-2">{data.store.address}</p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-amber-600">{data.averageRating}</span>
          <span className="text-sm text-stone-500">
            avg · {data.ratings.length} rating{data.ratings.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      <h4 className="font-semibold text-stone-800 mb-3">Who rated you</h4>
      <DataTable
        columns={columns}
        data={data.ratings}
        loading={false}
        emptyMessage="No ratings yet — tell regulars to sign up and rate"
      />
    </div>
  );
}
