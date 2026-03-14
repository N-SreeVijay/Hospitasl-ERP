import React, { useState, useEffect } from 'react';
import { Zap, Search, Plus, AlertCircle } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Emergency = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/emergency/cases');
        setCases(response.data);
      } catch (error) {
        console.error('Error fetching emergency cases:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="module active">
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Critical Cases</div>
          <div className="stat-val" style={{ color: 'var(--red)' }}>3</div>
          <div className="stat-delta">Requires Surgeon attention</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Available Ambulances</div>
          <div className="stat-val" style={{ color: 'var(--green)' }}>5</div>
          <div className="stat-delta">All regions active</div>
        </div>
      </div>

      <Card title="Active Emergency Cases" subtitle="Triage and immediate response management">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Triage Priority</th>
                <th>Injury Type</th>
                <th>Time (Mins)</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading cases...</td></tr>
              ) : cases.map((c, i) => (
                <tr key={i}>
                  <td className="td-main">{c.patient_name}</td>
                  <td>
                    <Badge variant={c.priority === 'Critical' ? 'red' : (c.priority === 'Urgent' ? 'amber' : 'blue')}>
                      {c.priority}
                    </Badge>
                  </td>
                  <td>{c.injury_type}</td>
                  <td className="mono">{c.arrival_time}</td>
                  <td><Badge variant="blue">{c.status}</Badge></td>
                  <td><Button variant="danger" size="sm">Triage</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Emergency;
