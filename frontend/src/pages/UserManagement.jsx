import React, { useState } from 'react';
import { Users, UserPlus, Search, Filter, Mail, Shield, Trash2, Edit2 } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { name: 'Dr. Sameer Ahmed', email: 'sameer.a@medicore.ai', role: 'Chief Medical Officer', status: 'Active', variant: 'green', lastSeen: '2m ago' },
    { name: 'Dr. Anjali Rao', email: 'anjali.r@medicore.ai', role: 'Head Surgeon', status: 'On Break', variant: 'amber', lastSeen: '1h ago' },
    { name: 'Mary Joseph', email: 'mary.j@medicore.ai', role: 'Head Nurse', status: 'Active', variant: 'green', lastSeen: 'Now' },
    { name: 'Eswar Kumar', email: 'eswar.k@medicore.ai', role: 'System Admin', status: 'Active', variant: 'purple', lastSeen: '1m ago' },
    { name: 'Rajesh Gupta', email: 'rajesh.g@medicore.ai', role: 'Pharmacist', status: 'Offline', variant: 'blue', lastSeen: 'Yesterday' }
  ]);

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <div className="search-bar" style={{ width: '280px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search by name, role, email..." />
          </div>
          <Button variant="secondary" icon={Filter}>Department</Button>
        </div>
        <Button variant="primary" icon={UserPlus}>Onboard New Staff</Button>
      </div>

      <Card title="Personnel & Staff Management" subtitle="Manage hospital staff access, credentials and status">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>Contact</th><th>Designation / Role</th><th>Status</th><th>Last Activity</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={i}>
                  <td>
                    <div className="flex-r">
                      <div className="user-av" style={{ width: '32px', height: '32px', fontSize: '11px' }}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="td-main">{user.name}</div>
                    </div>
                  </td>
                  <td>
                    <div className="flex-r text3" style={{ fontSize: '11px' }}>
                      <Mail size={12} /> {user.email}
                    </div>
                  </td>
                  <td>
                    <div className="flex-r">
                      <Shield size={12} color="var(--accent2)" />
                      <span className="text2">{user.role}</span>
                    </div>
                  </td>
                  <td><Badge variant={user.variant}>{user.status}</Badge></td>
                  <td className="mono text3">{user.lastSeen}</td>
                  <td>
                    <div className="flex-r">
                      <Button variant="ghost" size="sm" icon={Edit2} />
                      <Button variant="ghost" size="sm" icon={Trash2} style={{ color: 'var(--red)' }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="g2 mt20" style={{ marginTop: '20px' }}>
        <Card title="Department Statistics">
          <div className="stats-row" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            <div className="stat-card">
              <div className="stat-label">Medical Staff</div>
              <div className="stat-val">142</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Admin & Ops</div>
              <div className="stat-val">45</div>
            </div>
          </div>
        </Card>
        <Card title="Quick Actions">
          <div className="quick-actions">
            <span className="qa-chip">Reset Password</span>
            <span className="qa-chip">Export Staff List</span>
            <span className="qa-chip">Duty Roster</span>
            <span className="qa-chip">Training Portal</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UserManagement;
