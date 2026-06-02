import { useEffect, useState } from 'react';
import API from '../utils/api';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, departments: 0 });

  useEffect(() => {
    API.get('/employees').then(res => {
      const e = res.data;
      const depts = [...new Set(e.map(x => x.Department).filter(Boolean))].length;
      setStats({ total: e.length, active: e.filter(x => x.Status === 'Active').length, inactive: e.filter(x => x.Status !== 'Active').length, departments: depts });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Employees', value: stats.total },
    { label: 'Active', value: stats.active },
    { label: 'Inactive / On Leave', value: stats.inactive },
    { label: 'Departments', value: stats.departments },
  ];

  return (
    <div style={{ padding: 40 }}>
      <div style={{ borderBottom: '1px solid #000', paddingBottom: 16, marginBottom: 32 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4, color: '#666' }}>Welcome back</div>
        <div style={{ fontSize: 24, fontWeight: 600 }}>{user?.firstName} {user?.lastName}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, border: '1px solid #000', marginBottom: 40 }}>
        {cards.map((c, i) => (
          <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? '1px solid #000' : 'none', background: '#fff' }}>
            <div style={{ fontSize: 36, fontWeight: 600, marginBottom: 6 }}>{c.value}</div>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: '#666' }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ border: '1px solid #000', padding: '20px 24px' }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>About</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, color: '#444' }}>
          X Company is a car selling company located in Southern Provence, HUYE District. 
          This system manages employee data across all departments.
        </div>
      </div>
    </div>
  );
}
