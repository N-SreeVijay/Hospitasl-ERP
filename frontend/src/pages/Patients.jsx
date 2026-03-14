import React, { useState, useEffect } from 'react';
import { UserRound, Search, Plus, Filter } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Patients = () => {
  const [patients, setPatients] = useState([
    { name: 'Rahul Mehta', id: 'P-00482', age: 34, ward: 'Cardiology', doctor: 'Dr. Rajan', status: 'Admitted', variant: 'blue' },
    { name: 'Priya Sharma', id: 'P-00481', age: 28, ward: 'Ortho/B2', doctor: 'Dr. Anil', status: 'Admitted', variant: 'blue' },
    { name: 'Anita Verma', id: 'P-00480', age: 62, ward: 'ICU', doctor: 'Dr. Mala', status: 'Critical', variant: 'red' },
    { name: 'Suresh Kumar', id: 'P-00479', age: 45, ward: 'General/C4', doctor: 'Dr. Rajan', status: 'Stable', variant: 'green' },
    { name: 'Kavitha Nair', id: 'P-00478', age: 51, ward: 'Neurology', doctor: 'Dr. Anil', status: 'Obs.', variant: 'amber' }
  ]);

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <div className="search-bar" style={{ width: '220px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search patients..." />
          </div>
          <select style={{ width: '150px' }}>
            <option>All Status</option>
            <option>Admitted</option>
            <option>Outpatient</option>
            <option>Discharged</option>
          </select>
        </div>
        <Button variant="primary" icon={Plus}>Register Patient</Button>
      </div>

      <div className="g64">
        <Card>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Patient</th><th>ID</th><th>Age</th><th>Ward</th><th>Doctor</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {patients.map((p, i) => (
                  <tr key={i}>
                    <td>
                      <div className="flex-r">
                        <div className="av" style={{ background: 'var(--accent-glow)', color: 'var(--accent2)' }}>
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="td-main">{p.name}</div>
                      </div>
                    </td>
                    <td className="mono">{p.id}</td>
                    <td>{p.age}</td>
                    <td>{p.ward}</td>
                    <td>{p.doctor}</td>
                    <td><Badge variant={p.variant}>{p.status}</Badge></td>
                    <td>
                      <Button variant="ai" size="sm">View EMR</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Infrastructure Bed Maps" extra={<Badge variant="blue">Floor 1</Badge>}>
          <div className="flex-r" style={{ gap: '8px', marginBottom: '12px' }}>
            <button className="floor-tab active">Floor 1</button>
            <button className="floor-tab">Floor 2</button>
            <button className="floor-tab">Floor 3</button>
            <button className="floor-tab">ICU</button>
          </div>
          <div className="bed-grid">
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className={`bed ${i % 5 === 0 ? 'free' : (i % 7 === 0 ? 'rsv' : 'occ')}`}>
                {i + 101}
              </div>
            ))}
          </div>
          <div className="divider"></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
            <span className="text2">Total: 32</span>
            <span style={{ color: 'var(--accent2)' }}>Occupied: 22</span>
            <span style={{ color: 'var(--green)' }}>Free: 8</span>
            <span style={{ color: 'var(--amber)' }}>Reserved: 2</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Patients;
