import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const fetch = () => {
    setLoading(true);
    API.get('/employees').then(res => setEmployees(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    setDeleting(id);
    try { await API.delete(`/employees/${id}`); fetch(); }
    catch { alert('Failed to delete.'); }
    finally { setDeleting(null); }
  };

  const filtered = employees.filter(e =>
    `${e.FirstName} ${e.LastName} ${e.Department} ${e.Position} ${e.Email}`.toLowerCase().includes(search.toLowerCase())
  );

  const th = { padding: '10px 14px', textAlign: 'left', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600, borderBottom: '1px solid #000', background: '#f8f8f8' };
  const td = { padding: '10px 14px', fontSize: 12, borderBottom: '1px solid #eee', verticalAlign: 'middle' };

  return (
    <div style={{ padding: 40 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #000', paddingBottom: 16, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 600 }}>Employees</div>
          <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>{employees.length} records</div>
        </div>
        <Link to="/employees/new" style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', background: '#000', color: '#fff', padding: '8px 16px', textDecoration: 'none' }}>
          + Add Employee
        </Link>
      </div>

      <input
        placeholder="Search name, department, email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', padding: '9px 12px', border: '1px solid #000', fontSize: 12, marginBottom: 20, outline: 'none', fontFamily: 'inherit', background: '#fff' }}
      />

      {loading ? (
        <div style={{ fontSize: 12, color: '#666', padding: '40px 0' }}>Loading...</div>
      ) : filtered.length === 0 ? (
        <div style={{ fontSize: 12, color: '#666', padding: '40px 0' }}>No employees found.</div>
      ) : (
        <div style={{ border: '1px solid #000', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['ID', 'Name', 'Department', 'Position', 'Email', 'Status', ''].map(h => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => (
                <tr key={emp.EmployeeID} style={{ background: '#fff' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f8f8f8'}
                  onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                  <td style={{ ...td, color: '#999', fontFamily: 'monospace' }}>{emp.EmployeeID}</td>
                  <td style={td}><span style={{ fontWeight: 600 }}>{emp.FirstName} {emp.LastName}</span></td>
                  <td style={td}>{emp.Department || '—'}</td>
                  <td style={td}>{emp.Position || '—'}</td>
                  <td style={{ ...td, color: '#555' }}>{emp.Email}</td>
                  <td style={td}>
                    <span style={{ fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', padding: '2px 8px', border: '1px solid #000', background: emp.Status === 'Active' ? '#000' : '#fff', color: emp.Status === 'Active' ? '#fff' : '#000' }}>
                      {emp.Status}
                    </span>
                  </td>
                  <td style={td}>
                    <span style={{ display: 'flex', gap: 12 }}>
                      <Link to={`/employees/${emp.EmployeeID}/edit`} style={{ fontSize: 11, color: '#000', textDecoration: 'underline' }}>Edit</Link>
                      <button onClick={() => handleDelete(emp.EmployeeID, `${emp.FirstName} ${emp.LastName}`)} disabled={deleting === emp.EmployeeID}
                        style={{ fontSize: 11, color: '#000', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontFamily: 'inherit', padding: 0 }}>
                        Delete
                      </button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
