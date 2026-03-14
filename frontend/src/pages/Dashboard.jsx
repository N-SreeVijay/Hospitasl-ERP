import React, { useState, useEffect } from 'react';
import { Users, Activity, Calendar, Zap, AlertTriangle, Clock, ChevronRight } from 'lucide-react';
import StatCard from '../components/shared/StatCard';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import client from '../api/client';

const ProgressBar = ({ value, color = 'blue' }) => (
  <div className="progress">
    <div className={`prog-bar prog-${color}`} style={{ width: `${value}%` }}></div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    patients: '4,827',
    beds: '78%',
    appts: '143',
    em: '7'
  });

  useEffect(() => {
    // In a real app, fetch from /api/dashboard/stats
  }, []);

  return (
    <div className="module active">
      <div className="stats-row">
        <StatCard 
          label="Total Patients" 
          value={stats.patients} 
          delta="8.2%" 
          deltaUp={true} 
          icon={Users} 
          color="accent" 
        />
        <StatCard 
          label="Bed Occupancy" 
          value={stats.beds} 
          delta="3.1%" 
          deltaUp={true} 
          icon={Activity} 
          color="green" 
        />
        <StatCard 
          label="Appointments Today" 
          value={stats.appts} 
          delta="2.4%" 
          deltaUp={false} 
          icon={Calendar} 
          color="amber" 
        />
        <StatCard 
          label="Emergency Cases" 
          value={stats.em} 
          delta="2" 
          deltaUp={true} 
          icon={Zap} 
          color="red" 
        />
      </div>

      <div className="g64 mb20">
        <Card 
          title="Patient Admissions — This Week" 
          subtitle="Admissions vs discharges per day"
          extra={<Badge variant="cyan">Live Data</Badge>}
        >
          <div className="bar-chart" style={{ height: '130px' }}>
            {[
              { day: 'Mon', val: 65 },
              { day: 'Tue', val: 82 },
              { day: 'Wed', val: 54 },
              { day: 'Thu', val: 91, highlighted: true },
              { day: 'Fri', val: 72 },
              { day: 'Sat', val: 48, muted: true },
              { day: 'Sun', val: 32, muted: true }
            ].map((item, i) => (
              <div className="bar-wrap" key={i}>
                <div 
                  className="bar-inner" 
                  style={{ 
                    height: `${item.val}%`, 
                    background: item.muted ? 'rgba(255,255,255,.08)' : (item.highlighted ? 'var(--green)' : 'var(--accent)')
                  }}
                ></div>
                <div className="bar-lbl">{item.day}</div>
              </div>
            ))}
          </div>
          <div className="divider"></div>
          <div className="flex-r">
            <div className="flex-r" style={{ fontSize: '11px', color: 'var(--text2)' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--accent)' }}></div>
              Admissions
            </div>
            <div className="flex-r" style={{ fontSize: '11px', color: 'var(--text2)' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'rgba(255,255,255,.1)' }}></div>
              Discharges
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <Badge variant="green">AI Forecast: +6% next week</Badge>
            </div>
          </div>
        </Card>

        <Card title="Department Load">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { name: 'Cardiology', load: 92, color: 'red' },
              { name: 'General Surgery', load: 81, color: 'amber' },
              { name: 'Orthopedics', load: 74, color: 'blue' },
              { name: 'Neurology', load: 68, color: 'blue' },
              { name: 'Pediatrics', load: 55, color: 'green' }
            ].map((dept, i) => (
              <div key={i}>
                <div className="flex-b mb16" style={{ marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{dept.name}</span>
                  <span className="mono">{dept.load}%</span>
                </div>
                <ProgressBar value={dept.load} color={dept.color} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="g2">
        <Card 
          title="Recent Admissions" 
          extra={<Button variant="secondary" size="sm">View All</Button>}
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Patient</th><th>Dept</th><th>Time</th><th>Status</th></tr>
              </thead>
              <tbody>
                {[
                  { name: 'Rahul Mehta', id: 'P-00482', dept: 'Cardiology', time: '09:14', status: 'Active', variant: 'blue' },
                  { name: 'Priya Sharma', id: 'P-00481', dept: 'Ortho', time: '08:52', status: 'Active', variant: 'blue' },
                  { name: 'Anita Verma', id: 'P-00480', dept: 'ICU', time: '07:30', status: 'Critical', variant: 'red' },
                  { name: 'Suresh Kumar', id: 'P-00479', dept: 'General', time: 'Yesterday', status: 'Stable', variant: 'green' },
                  { name: 'Kavitha Nair', id: 'P-00478', dept: 'Neuro', time: 'Yesterday', status: 'Obs.', variant: 'amber' }
                ].map((row, i) => (
                  <tr key={i}>
                    <td>
                      <div className="td-main">{row.name}</div>
                      <div className="mono text3">{row.id}</div>
                    </td>
                    <td>{row.dept}</td>
                    <td className="mono">{row.time}</td>
                    <td><Badge variant={row.variant}>{row.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Live Alerts" extra={<Badge variant="red">Live</Badge>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="alert a-danger">
              <Zap size={15} />
              <div>
                <div className="alert-title">Critical: ICU Ward 3 — P-00480</div>
                <div className="alert-text">Vitals unstable · HR 112 · SpO₂ 94%</div>
              </div>
            </div>
            <div className="alert a-warn">
              <AlertTriangle size={15} />
              <div>
                <div className="alert-title">Drug expiry: 12 items in 7 days</div>
                <div className="alert-text">Pharmacy requires immediate review</div>
              </div>
            </div>
            <div className="alert a-success">
              <Clock size={15} />
              <div>
                <div className="alert-title">14 Lab results uploaded & notified</div>
                <div className="alert-text">Doctors auto-notified via cloud</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
