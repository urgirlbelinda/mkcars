import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/employees', label: 'Employees' },
  { to: '/employees/new', label: 'Add Employee' },
  { to: '/report', label: 'Dept. Report' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, height: '100%', width: 220,
      background: '#fff', borderRight: '1px solid #000',
      display: 'flex', flexDirection: 'column'
    }}>
      {/* Brand */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #000' }}>
        <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 2 }}>MK Cars</div>
        <div style={{ fontSize: 13, fontWeight: 600 }}>HR Management</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/dashboard'}
            style={({ isActive }) => ({
              display: 'block',
              padding: '10px 20px',
              fontSize: 12,
              letterSpacing: 1,
              textDecoration: 'none',
              background: isActive ? '#000' : 'transparent',
              color: isActive ? '#fff' : '#000',
              borderLeft: isActive ? '3px solid #000' : '3px solid transparent',
            })}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid #000' }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{user?.firstName} {user?.lastName}</div>
        <div style={{ fontSize: 11, color: '#666', marginBottom: 12 }}>{user?.position || user?.userName}</div>
        <button
          onClick={logout}
          style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', background: 'none', border: '1px solid #000', padding: '6px 12px', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
