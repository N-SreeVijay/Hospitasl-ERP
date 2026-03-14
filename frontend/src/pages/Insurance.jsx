import React, { useState, useEffect } from 'react';
import { ShieldCheck, Search, Plus } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Insurance = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/insurance/claims');
        setClaims(response.data);
      } catch (error) {
        console.error('Error fetching claims:', error);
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
            <input type="text" placeholder="Search claims..." />
          </div>
        </div>
        <Button variant="primary" icon={Plus}>New Claim</Button>
      </div>

      <Card title="Insurance Claims" subtitle="Tracking and processing status of provider claims">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Claim Code</th>
                <th>Patient</th>
                <th>Provider</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading claims...</td></tr>
              ) : claims.map((c, i) => (
                <tr key={i}>
                  <td className="mono">{c.claim_code}</td>
                  <td className="td-main">{c.patient_name}</td>
                  <td>{c.provider_name}</td>
                  <td className="mono">₹{c.amount.toLocaleString()}</td>
                  <td>
                    <Badge variant={c.status === 'Approved' ? 'green' : (c.status === 'Processing' ? 'blue' : 'amber')}>
                      {c.status}
                    </Badge>
                  </td>
                  <td><Button variant="ghost" size="sm">Review</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Insurance;
