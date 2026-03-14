import React, { useState, useEffect } from 'react';
import { Activity, Search, Plus, Clock } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const OTManagement = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/ot/schedule');
        setSchedule(response.data);
      } catch (error) {
        console.error('Error fetching OT schedule:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <Badge variant="blue">March 14, 2026</Badge>
          <Badge variant="green">4 OTs Active</Badge>
        </div>
        <Button variant="primary" icon={Plus}>Schedule Surgery</Button>
      </div>

      <Card title="Operation Theater Schedule" subtitle="Daily surgery roster and theater availability">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Theater</th>
                <th>Patient</th>
                <th>Procedure</th>
                <th>Surgeon</th>
                <th>Time (Est)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading schedule...</td></tr>
              ) : schedule.map((s, i) => (
                <tr key={i}>
                  <td className="mono" style={{ fontWeight: 700 }}>{s.ot_room}</td>
                  <td className="td-main">{s.patient_name}</td>
                  <td>{s.procedure_name}</td>
                  <td>{s.surgeon_name}</td>
                  <td className="mono"><Clock size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {s.start_time} - {s.end_time}</td>
                  <td>
                    <Badge variant={s.status === 'Completed' ? 'green' : (s.status === 'Ongoing' ? 'red' : 'blue')}>
                      {s.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default OTManagement;
