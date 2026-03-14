import React, { useState, useEffect } from 'react';
import { Tablet, Search, Plus } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Pharmacy = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/pharmacy/prescriptions');
        setPrescriptions(response.data);
      } catch (error) {
        console.error('Error fetching prescriptions:', error);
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
          <div className="search-bar" style={{ width: '240px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search prescriptions..." />
          </div>
        </div>
        <Button variant="primary" icon={Plus}>New Prescription</Button>
      </div>

      <Card title="Pharmacy Prescriptions" subtitle="Active medication orders and dispensing queue">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Medication</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Status</th>
                <th>Dispensed</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '40px' }}>Loading prescriptions...</td></tr>
              ) : prescriptions.map((p, i) => (
                <tr key={i}>
                  <td className="td-main">{p.patient_name}</td>
                  <td>{p.medication}</td>
                  <td className="mono">{p.dosage}</td>
                  <td>{p.frequency}</td>
                  <td><Badge variant={p.status === 'Active' ? 'blue' : 'green'}>{p.status}</Badge></td>
                  <td>{p.dispensed ? '✅' : '⏳'}</td>
                  <td><Button variant="ghost" size="sm">Dispense</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Pharmacy;
