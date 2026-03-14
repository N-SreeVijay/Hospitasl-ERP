import React, { useState, useEffect } from 'react';
import { Beaker, Search, Filter, Plus } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Lab = () => {
  const [orders, setOrders] = useState([
    { order_code: 'L-8801', patient_name: 'Rahul Mehta', test_name: 'Lipid Profile', time: '09:45', status: 'Completed', result_flag: 'Normal' },
    { order_code: 'L-8802', patient_name: 'Anita Verma', test_name: 'Full Blood Count', time: '10:12', status: 'Processing', result_flag: 'Normal' },
    { order_code: 'L-8803', patient_name: 'Suresh Kumar', test_name: 'HBA1C', time: '11:05', status: 'Pending', result_flag: 'High' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await client.get('/lab/orders');
        if (response.data && response.data.length > 0) {
          setOrders(response.data);
        }
      } catch (error) {
        console.error('Error fetching lab orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'green';
      case 'processing': return 'blue';
      case 'pending': return 'amber';
      case 'flagged': return 'red';
      default: return 'blue';
    }
  };

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <div className="search-bar" style={{ width: '240px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search orders..." style={{ background: 'transparent', border: 'none', padding: 0 }} />
          </div>
          <Button variant="secondary" icon={Filter}>Filter</Button>
        </div>
        <Button variant="primary" icon={Plus}>New Lab Order</Button>
      </div>

      <Card title="Lab Orders" subtitle="Real-time clinical laboratory requests">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order Code</th>
                <th>Patient</th>
                <th>Test Name</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading lab orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No lab orders found.</td></tr>
              ) : (
                orders.map((order, i) => (
                  <tr key={i}>
                    <td className="mono">{order.order_code}</td>
                    <td className="td-main">{order.patient_name}</td>
                    <td>{order.test_name}</td>
                    <td className="mono">{order.time}</td>
                    <td>
                      <Badge variant={order.result_flag === 'High' ? 'red' : getStatusVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </td>
                    <td>
                      <Button variant="ghost" size="sm">Results</Button>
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

export default Lab;
