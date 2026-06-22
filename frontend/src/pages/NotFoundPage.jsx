import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { APP_NAME } from '../utils/constants';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface">
      <div className="text-center">
        <p className="text-6xl font-bold text-stone-200">404</p>
        <h1 className="text-xl font-semibold text-stone-800 mt-3">Page not found</h1>
        <p className="text-stone-500 text-sm mt-2 mb-6">
          That URL doesn't exist on {APP_NAME}.
        </p>
        <Link to="/login">
          <Button>Back to login</Button>
        </Link>
      </div>
    </div>
  );
}
