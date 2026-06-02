import { useEffect, useState } from 'react';
import API from '../utils/api';

export default function DepartmentReport() {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/employees/report/by-department').then(res => setReport(res.data)).finally(() => setLoading(false));
  }, []);

  const max = Math.max(...report.map(r => r.TotalEmployees), 1);

  return (
    <div style={{ padding: 40 }}>
      <div style={{ borderBottom: '1px solid #000', paddingBottom: 16, marginBottom: 32 }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>Department Report</div>
        <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>Employees grouped by department</div>
      </div>

      {loading ? (
        <div style={{ fontSize: 12, color: '#666' }}>Loading...</div>
      ) : (
        <div style={{ border: '1px solid #000' }}>
          {report.map((dept, i) => (
            <div key={i} style={{ padding: '20px 24px', borderBottom: i < report.length - 1 ? '1px solid #000' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{dept.Department || 'Unassigned'}</div>
                  <div style={{ fontSize: 11, color: '#666' }}>{dept.EmployeeNames}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 24 }}>
                  <div style={{ fontSize: 28, fontWeight: 600 }}>{dept.TotalEmployees}</div>
                  <div style={{ fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: '#666' }}>employees</div>
                  <div style={{ fontSize: 12, marginTop: 4 }}>{Number(dept.AvgSalary).toLocaleString()} RWF avg</div>
                </div>
              </div>
              {/* Progress bar */}
              <div style={{ height: 2, background: '#eee' }}>
                <div style={{ height: '100%', background: '#000', width: `${(dept.TotalEmployees / max) * 100}%`, transition: 'width 0.5s ease' }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
