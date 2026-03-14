import React, { useState } from 'react';
import { Radio, Megaphone, Send, Users, Clock, AlertTriangle, Plus, Trash2 } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const Broadcasts = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'Urgent', title: 'Hospital-Wide Fire Drill', sender: 'Safety Dept', target: 'All Staff', time: '10m ago', status: 'Sent' },
    { id: 2, type: 'Info', title: 'Lunch Hours Modified for Lab Staff', sender: 'Admin', target: 'Lab Dept', time: '2h ago', status: 'Delivered' },
    { id: 3, type: 'Crit', title: 'Power Maintenance - Wing B', sender: 'Facilities', target: 'Wing B Nurses', time: 'Yesterday', status: 'Expired' }
  ]);

  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="card-title" style={{ fontSize: '18px' }}>Broadcasting Center</div>
        <Button variant="primary" icon={Plus}>Create New Broadcast</Button>
      </div>

      <div className="g46 mb20">
        <Card title="Compose Broadcast" subtitle="Push instant messages to specific departments or all staff">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div className="form-group">
              <label>Broadcast Title</label>
              <input type="text" placeholder="e.g. Urgent: Emergency Wing Maintenance" />
            </div>
            <div className="form-group">
              <label>Target Audience</label>
              <select>
                <option>All Staff</option>
                <option>Doctors Only</option>
                <option>Nursing Staff</option>
                <option>Administrative</option>
                <option>On-Duty Only</option>
              </select>
            </div>
            <div className="form-group">
              <label>Message Type</label>
              <div className="flex-r" style={{ gap: '10px' }}>
                <span className="qa-chip active" style={{ background: 'var(--accent-glow)', borderColor: 'var(--accent)' }}>Information</span>
                <span className="qa-chip">Urgent Alert</span>
                <span className="qa-chip">System Notification</span>
              </div>
            </div>
            <div className="form-group">
              <label>Message Content</label>
              <textarea placeholder="Type your broadcast message here..."></textarea>
            </div>
            <div className="flex-b">
              <span className="text3" style={{ fontSize: '11px' }}>Approx Reach: 187 active users</span>
              <Button variant="primary" icon={Send}>Deploy Broadcast</Button>
            </div>
          </div>
        </Card>

        <Card title="Active Pushes & History">
          <div className="scroll-list" style={{ maxHeight: '380px' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ padding: '12px', borderBottom: i !== messages.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div className="flex-b mb16" style={{ marginBottom: '8px' }}>
                  <div className="flex-r">
                    {m.type === 'Urgent' ? <AlertTriangle size={14} color="var(--red)" /> : <Megaphone size={14} color="var(--accent2)" />}
                    <div className="td-main" style={{ fontSize: '13px' }}>{m.title}</div>
                  </div>
                  <Badge variant={m.type === 'Urgent' ? 'red' : 'blue'}>{m.type}</Badge>
                </div>
                <div className="flex-b text3" style={{ fontSize: '11px' }}>
                  <div className="flex-r"><Users size={12} /> {m.target}</div>
                  <div className="flex-r"><Clock size={12} /> {m.time}</div>
                </div>
                <div className="flex-b mt20" style={{ marginTop: '10px' }}>
                  <span className="mono text2" style={{ fontSize: '10px' }}>Status: {m.status}</span>
                  <Button variant="ghost" size="sm" icon={Trash2} style={{ color: 'var(--red)' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Broadcasting Metrics">
        <div className="stats-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="stat-label">Delivery Rate</div>
            <div className="stat-val">99.2%</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg. Open Time</div>
            <div className="stat-val">1.2m</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Device Coverage</div>
            <div className="stat-val">Desktop/Mobile</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Broadcasts;
