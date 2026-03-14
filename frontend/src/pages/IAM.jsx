import React from 'react';
import { ShieldCheck, Lock, UserCheck, Key, Plus, MoreVertical } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const IAM = () => {
  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="card-title" style={{ fontSize: '18px' }}>Identity & Access Management</div>
        <div className="flex-r">
          <Button variant="secondary" icon={Lock}>Security Policies</Button>
          <Button variant="primary" icon={Plus}>Create Custom Role</Button>
        </div>
      </div>

      <div className="g3 mb20">
        <div className="stat-card">
          <div className="stat-label">System Admin Roles</div>
          <div className="stat-val">4</div>
          <div className="stat-delta">Root level access</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Policies</div>
          <div className="stat-val">28</div>
          <div className="stat-delta">Compliant with HIPAA</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">MFA Adoption</div>
          <div className="stat-val">100%</div>
          <div className="stat-delta" style={{ color: 'var(--green)' }}>Enforced for all staff</div>
        </div>
      </div>

      <Card title="System Roles & Permissions" subtitle="Global RBAC (Role-Based Access Control) configuration">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Role Name</th><th>Type</th><th>Users</th><th>Main Permissions</th><th>Security Level</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {[
                { name: 'Super Admin', type: 'System', users: 2, perms: 'Full Control', level: 'Level 5', variant: 'purple' },
                { name: 'Hospital Director', type: 'Administrative', users: 1, perms: 'Clinical Review, Financials', level: 'Level 4', variant: 'accent' },
                { name: 'Head Surgeon', type: 'Clinical', users: 8, perms: 'OT Mgmt, EMR Write', level: 'Level 4', variant: 'red' },
                { name: 'Clinical Nurse', type: 'Clinical', users: 45, perms: 'EMR Read, Vitals Write', level: 'Level 2', variant: 'cyan' },
                { name: 'Receptionist', type: 'Operational', users: 12, perms: 'Appointments, Billing Read', level: 'Level 1', variant: 'green' }
              ].map((role, i) => (
                <tr key={i}>
                  <td className="td-main">{role.name}</td>
                  <td><div className="tag">{role.type}</div></td>
                  <td className="mono">{role.users}</td>
                  <td style={{ fontSize: '11px' }}>{role.perms}</td>
                  <td><Badge variant={role.variant}>{role.level}</Badge></td>
                  <td><Button variant="ghost" size="sm"><MoreVertical size={14}/></Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="g2 mt20" style={{ marginTop: '20px' }}>
        <Card title="Access Logs (Real-time)" extra={<Badge variant="red">Live Feed</Badge>}>
          <div className="timeline">
            <li className="tl-item">
              <div className="tl-dot active"></div>
              <div>
                <div className="td-main">11:02 AM — Admin Login</div>
                <div className="text3">User: eswar_admin · IP: 192.168.1.45 · MFA: Success</div>
              </div>
            </li>
            <li className="tl-item">
              <div className="tl-dot"></div>
              <div>
                <div className="td-main">10:55 AM — Role Updated</div>
                <div className="text3">Dr. Anjali role modified: added 'Pharmacy_Audit'</div>
              </div>
            </li>
          </div>
        </Card>
        <Card title="Security Hardening">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="flex-b">
              <div>
                <div className="td-main" style={{ fontSize: '12px' }}>Auto-Session Timeout</div>
                <div className="text3" style={{ fontSize: '11px' }}>Lock screen after 15 mins of inactivity</div>
              </div>
              <div className="toggle on"></div>
            </div>
            <div className="flex-b">
              <div>
                <div className="td-main" style={{ fontSize: '12px' }}>Strict IP Range</div>
                <div className="text3" style={{ fontSize: '11px' }}>Restrict clinical data access to Hospital Wi-Fi</div>
              </div>
              <div className="toggle"></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default IAM;
