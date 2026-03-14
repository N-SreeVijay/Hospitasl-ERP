import React, { useState, useEffect } from 'react';
import { DollarSign, Search, Plus, Filter } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Billing = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/billing/invoices');
        setInvoices(response.data);
      } catch (error) {
        console.error('Error fetching invoices:', error);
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
          <div className="stat-label">Pending Billing</div>
          <div className="stat-val">₹4,28,400</div>
          <div className="stat-delta">12 invoices overdue</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Collected (Today)</div>
          <div className="stat-val" style={{ color: 'var(--green)' }}>₹1,12,000</div>
          <div className="stat-delta">↑ 14% from yesterday</div>
        </div>
      </div>

      <Card title="Patient Invoices" subtitle="Managed billing and payment records">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Patient</th>
                <th>Total Amount</th>
                <th>Paid</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading invoices...</td></tr>
              ) : invoices.map((inv, i) => (
                <tr key={i}>
                  <td className="mono">{inv.invoice_number}</td>
                  <td className="td-main">{inv.patient_name}</td>
                  <td className="mono">₹{inv.total_amount.toLocaleString()}</td>
                  <td className="mono">₹{inv.paid_amount.toLocaleString()}</td>
                  <td>
                    <Badge variant={inv.status === 'Paid' ? 'green' : (inv.status === 'Partial' ? 'amber' : 'red')}>
                      {inv.status}
                    </Badge>
                  </td>
                  <td><Button variant="ghost" size="sm">Details</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Billing;
