import React, { useState, useEffect } from 'react';
import { Package, Search, Plus, AlertCircle } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const Inventory = () => {
  const [items, setItems] = useState([
    { name: 'Paracetamol 500mg', category: 'Medication', stock_quantity: 450, min_stock: 100, unit: 'Tabs', status: 'In Stock' },
    { name: 'Surgical Gloves (M)', category: 'Disposables', stock_quantity: 120, min_stock: 200, unit: 'Pairs', status: 'Low Stock' },
    { name: 'Normal Saline 500ml', category: 'Fluids', stock_quantity: 85, min_stock: 50, unit: 'Units', status: 'In Stock' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await client.get('/inventory');
        if (response.data && response.data.length > 0) {
          setItems(response.data);
        }
      } catch (error) {
        console.error('Error fetching inventory:', error);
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
          <div className="stat-label">Total SKUs</div>
          <div className="stat-val">1,204</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Low Stock</div>
          <div className="stat-val" style={{ color: 'var(--red)' }}>14</div>
          <div className="stat-delta">Requires restock</div>
        </div>
      </div>

      <Card title="Medical Supplies & Inventory" subtitle="Real-time stock monitoring and supply chain management">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>In Stock</th>
                <th>Min Level</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>Loading inventory...</td></tr>
              ) : items.map((item, i) => (
                <tr key={i}>
                  <td className="td-main">{item.name}</td>
                  <td>{item.category}</td>
                  <td className="mono">{item.stock_quantity} {item.unit}</td>
                  <td className="mono">{item.min_stock}</td>
                  <td>
                    <Badge variant={item.stock_quantity <= item.min_stock ? 'red' : 'green'}>
                      {item.status}
                    </Badge>
                  </td>
                  <td><Button variant="ghost" size="sm">Adjust</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Inventory;
