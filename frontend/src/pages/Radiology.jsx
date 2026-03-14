import React, { useState, useEffect } from 'react';
import { Radius, Search, Plus } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Radiology = () => {
  const [queue, setQueue] = useState([
    { patient_name: 'Rahul Mehta', scan_type: 'Chest X-Ray', urgency: 'Routine', ordered_by: 'Dr. Rajan', status: 'Pending' },
    { patient_name: 'Anita Verma', scan_type: 'Brain MRI', urgency: 'Urgent', ordered_by: 'Dr. Mala', status: 'In Progress' },
    { patient_name: 'Suresh Kumar', scan_type: 'Abdominal CT', urgency: 'Emergency', ordered_by: 'Dr. Rajan', status: 'Ready' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const response = await client.get('/radiology/queue');
        if (response.data && response.data.length > 0) {
          setQueue(response.data);
        }
      } catch (error) {
        console.error('Error fetching radiology queue:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQueue();
  }, []);

  const getUrgencyVariant = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'emergency': return 'red';
      case 'urgent': return 'amber';
      case 'routine': return 'blue';
      default: return 'blue';
    }
  };

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <div className="search-bar" style={{ width: '240px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search Radiology..." style={{ background: 'transparent', border: 'none', padding: 0 }} />
          </div>
        </div>
        <Button variant="primary" icon={Plus}>Order Scan</Button>
      </div>

      <Card title="Radiology Queue" subtitle="Imaging schedule and processing status">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Scan Type</th>
                <th>Urgency</th>
                <th>Ordered By</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading queue...</td></tr>
              ) : queue.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No scans in queue.</td></tr>
              ) : (
                queue.map((item, i) => (
                  <tr key={i}>
                    <td className="td-main">{item.patient_name}</td>
                    <td>{item.scan_type}</td>
                    <td><Badge variant={getUrgencyVariant(item.urgency)}>{item.urgency}</Badge></td>
                    <td>{item.ordered_by}</td>
                    <td><Badge variant="blue">{item.status}</Badge></td>
                    <td>
                      <Button variant="ghost" size="sm">PACS</Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Radiology;
