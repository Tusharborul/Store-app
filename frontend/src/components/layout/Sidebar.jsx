import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { formatRole, APP_NAME } from '../../utils/constants';

const navByRole = {
  admin: [
    { to: '/admin', label: 'Home', end: true },
    { to: '/admin/stores', label: 'Stores' },
    { to: '/admin/users', label: 'Users' },
  ],
  user: [
    { to: '/stores', label: 'Shops', end: true },
  ],
  store_owner: [
    { to: '/owner', label: 'My dukaan', end: true },
  ],
};

export default function Sidebar({ mobileOpen, onClose }) {
  const { user } = useAuth();
  const links = navByRole[user?.role] || [];

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-60 bg-sidebar text-white flex flex-col transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b border-white/10">
          <h1 className="text-lg font-bold">{APP_NAME}</h1>
          <p className="text-xs text-stone-400 mt-0.5">shop ratings</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-md text-sm ${
                  isActive
                    ? 'bg-brand-600 text-white font-medium'
                    : 'text-stone-300 hover:bg-sidebar-hover hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-white/10 text-sm">
          <p className="font-medium truncate">{user?.name}</p>
          <p className="text-xs text-stone-400 truncate">{formatRole(user?.role)}</p>
        </div>
      </aside>
    </>
  );
}

export function Topbar({ onMenuClick }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-stone-200 px-4 lg:px-6 py-3 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-md hover:bg-stone-100 text-stone-600 shrink-0"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <p className="text-sm text-stone-500 truncate hidden sm:block">
          {user?.email}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="text-sm text-stone-600 hover:text-brand-600 px-2.5 py-1.5 rounded-md hover:bg-stone-50"
        >
          Profile
        </button>
        <button
          type="button"
          onClick={() => navigate('/change-password')}
          className="text-sm text-stone-600 hover:text-brand-600 px-2.5 py-1.5 rounded-md hover:bg-stone-50 hidden sm:inline"
        >
          Password
        </button>
        <button
          type="button"
          onClick={() => { logout(); navigate('/login'); }}
          className="text-sm text-stone-700 bg-stone-100 hover:bg-stone-200 px-2.5 py-1.5 rounded-md ml-1"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
