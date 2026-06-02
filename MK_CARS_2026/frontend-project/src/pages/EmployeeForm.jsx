import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../utils/api';

const field = { width: '100%', padding: '9px 12px', border: '1px solid #000', fontSize: 12, outline: 'none', fontFamily: 'inherit', background: '#fff' };
const label = { display: 'block', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 };

const INITIAL = {
  PostID: '', FirstName: '', LastName: '', Gender: 'Male',
  DateOfBirth: '', Email: '', PhoneNumber: '', Position: '',
  HireDate: '', Salary: '', Status: 'Active', Department: '', Address: '',
};

export default function EmployeeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/posts').then(res => setPosts(res.data)).catch(() => {});
    if (isEdit) {
      setLoading(true);
      API.get(`/employees/${id}`).then(res => {
        const e = res.data;
        setForm({ PostID: e.PostID || '', FirstName: e.FirstName || '', LastName: e.LastName || '', Gender: e.Gender || 'Male', DateOfBirth: e.DateOfBirth ? e.DateOfBirth.split('T')[0] : '', Email: e.Email || '', PhoneNumber: e.PhoneNumber || '', Position: e.Position || '', HireDate: e.HireDate ? e.HireDate.split('T')[0] : '', Salary: e.Salary || '', Status: e.Status || 'Active', Department: e.Department || '', Address: e.Address || '' });
      }).catch(() => setError('Failed to load employee.')).finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) await API.put(`/employees/${id}`, form);
      else await API.post('/employees', form);
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save.');
    } finally { setSaving(false); }
  };

  if (loading) return <div style={{ padding: 40, fontSize: 12 }}>Loading...</div>;

  const Section = ({ title }) => (
    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', padding: '8px 0', borderBottom: '1px solid #000', marginBottom: 20, marginTop: 8 }}>{title}</div>
  );

  return (
    <div style={{ padding: 40, maxWidth: 760 }}>
      <button onClick={() => navigate('/employees')} style={{ fontSize: 11, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginBottom: 24, textDecoration: 'underline', fontFamily: 'inherit' }}>
        ← Back
      </button>

      <div style={{ borderBottom: '1px solid #000', paddingBottom: 16, marginBottom: 32 }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>{isEdit ? 'Edit Employee' : 'Register Employee'}</div>
      </div>

      <form onSubmit={handleSubmit}>
        <Section title="Personal Information" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          {[['FirstName','First Name',true], ['LastName','Last Name',true], ['Email','Email *',true,'email'], ['PhoneNumber','Phone Number']].map(([name, lbl, req, type]) => (
            <div key={name}>
              <label style={label}>{lbl}</label>
              <input name={name} type={type || 'text'} value={form[name]} onChange={handleChange} required={!!req} style={field} />
            </div>
          ))}
          <div>
            <label style={label}>Gender</label>
            <select name="Gender" value={form.Gender} onChange={handleChange} style={field}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
          <div>
            <label style={label}>Date of Birth *</label>
            <input name="DateOfBirth" type="date" value={form.DateOfBirth} onChange={handleChange} required style={field} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={label}>Address</label>
            <textarea name="Address" value={form.Address} onChange={handleChange} rows={2} style={{ ...field, resize: 'vertical' }} />
          </div>
        </div>

        <Section title="Employment Details" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
          <div>
            <label style={label}>Post</label>
            <select name="PostID" value={form.PostID} onChange={handleChange} style={field}>
              <option value="">— Select —</option>
              {posts.map(p => <option key={p.PostID} value={p.PostID}>{p.PostName}</option>)}
            </select>
          </div>
          {[['Position','Position'], ['Department','Department'], ['Salary','Salary (RWF)','number']].map(([name, lbl, type]) => (
            <div key={name}>
              <label style={label}>{lbl}</label>
              <input name={name} type={type || 'text'} value={form[name]} onChange={handleChange} style={field} />
            </div>
          ))}
          <div>
            <label style={label}>Hire Date *</label>
            <input name="HireDate" type="date" value={form.HireDate} onChange={handleChange} required style={field} />
          </div>
          <div>
            <label style={label}>Status</label>
            <select name="Status" value={form.Status} onChange={handleChange} style={field}>
              <option>Active</option><option>Inactive</option><option>On Leave</option>
            </select>
          </div>
        </div>

        {error && <div style={{ border: '1px solid #000', padding: '8px 12px', fontSize: 12, marginBottom: 16 }}>{error}</div>}

        <div style={{ display: 'flex', gap: 12 }}>
          <button type="submit" disabled={saving}
            style={{ padding: '10px 24px', background: '#000', color: '#fff', border: 'none', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer', fontFamily: 'inherit', opacity: saving ? 0.6 : 1 }}>
            {saving ? 'Saving...' : isEdit ? 'Update' : 'Register'}
          </button>
          <button type="button" onClick={() => navigate('/employees')}
            style={{ padding: '10px 24px', background: '#fff', color: '#000', border: '1px solid #000', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'inherit' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
