import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storeApi, ratingApi } from '../services/endpoints';
import { useToast } from '../context/ToastContext';
import Spinner from '../components/ui/Spinner';
import StarRating from '../components/ui/StarRating';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

export default function StoreDetailPage() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRating, setSelectedRating] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadStore = () => {
    setLoading(true);
    storeApi
      .get(id)
      .then((res) => {
        const s = res.data.data;
        setStore(s);
        setSelectedRating(s.myRating || 0);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStore();
  }, [id]);

  const handleSubmitRating = async () => {
    if (!selectedRating) {
      showToast('Pick somewhere between 1 and 5', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await ratingApi.submit(id, selectedRating);
      showToast(store.myRating ? 'Rating updated' : 'Thanks for rating', 'success');
      setModalOpen(false);
      loadStore();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!store) {
    return <p className="text-stone-500">Shop not found</p>;
  }

  return (
    <div className="max-w-2xl">
      <Link to="/stores" className="text-sm text-brand-600 hover:underline mb-4 inline-block">
        ← Back to shops
      </Link>

      <div className="bg-white rounded-lg border border-stone-200 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-stone-800">{store.name}</h3>
            <p className="text-stone-600 mt-2 text-sm leading-relaxed">{store.address}</p>
            <p className="text-stone-400 text-sm mt-1">{store.email}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-bold text-amber-600">{store.averageRating}</p>
            <p className="text-xs text-stone-400">{store.ratingCount} ratings</p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-stone-100">
          {store.myRating ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-stone-600">You rated:</span>
              <StarRating value={store.myRating} readonly />
              <Button variant="secondary" onClick={() => setModalOpen(true)}>
                Change rating
              </Button>
            </div>
          ) : (
            <Button onClick={() => setModalOpen(true)}>Rate this shop</Button>
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={store.myRating ? 'Update rating' : 'Rate this shop'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button loading={submitting} onClick={handleSubmitRating}>Save</Button>
          </>
        }
      >
        <p className="text-sm text-stone-600 mb-4">{store.name}</p>
        <StarRating value={selectedRating} onChange={setSelectedRating} size="lg" />
      </Modal>
    </div>
  );
}
