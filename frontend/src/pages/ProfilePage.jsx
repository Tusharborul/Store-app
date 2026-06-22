import { useEffect, useState } from 'react';
import { userApi } from '../services/endpoints';
import Spinner from '../components/ui/Spinner';
import { formatRole, DATE_FMT } from '../utils/constants';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userApi
      .profile()
      .then((res) => setProfile(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const rows = [
    ['Name', profile.name],
    ['Email', profile.email],
    ['Address', profile.address],
    ['Account type', formatRole(profile.role)],
    [
      'Joined',
      new Date(profile.createdAt).toLocaleDateString('en-IN', DATE_FMT),
    ],
  ];

  return (
    <div className="max-w-lg">
      <h3 className="text-xl font-semibold text-stone-800 mb-4">Profile</h3>

      <dl className="bg-white rounded-lg border border-stone-200 divide-y divide-stone-100">
        {rows.map(([label, value]) => (
          <div key={label} className="px-5 py-3.5 flex gap-4">
            <dt className="text-sm text-stone-500 w-28 shrink-0">{label}</dt>
            <dd className="text-sm text-stone-800">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
