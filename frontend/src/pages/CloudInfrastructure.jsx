import React, { useState, useEffect } from 'react';
import { Cloud, Server, Cpu, Database, Activity, Globe } from 'lucide-react';
import Card from '../components/shared/Card';
import StatCard from '../components/shared/StatCard';
import Badge from '../components/shared/Badge';

const CloudInfrastructure = () => {
  return (
    <div className="module active">
      <div className="stats-row">
        <StatCard label="Cloud Status" value="Healthy" icon={Cloud} color="green" />
        <StatCard label="Active Nodes" value="12" icon={Server} color="accent" />
        <StatCard label="CPU Usage" value="42%" delta="2.1%" deltaUp={false} icon={Cpu} color="blue" />
        <StatCard label="Latency" value="24ms" icon={Activity} color="cyan" />
      </div>

      <div className="g64 mb20">
        <Card title="Global Infrastructure Map" subtitle="Distribution of MediCore Cloud Instances">
          <div style={{ height: '300px', background: 'var(--bg3)', borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', justifyCenter: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid"></div>
            <div style={{ textAlign: 'center', zIndex: 1, width: '100%' }}>
              <Globe size={48} color="var(--accent)" style={{ opacity: 0.5, marginBottom: '10px' }} />
              <div className="text3">Dynamic Infrastructure Map Loading...</div>
            </div>
            {/* Mocked nodes */}
            <div style={{ position: 'absolute', top: '20%', left: '30%', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 10px var(--green)' }}></div>
            <div style={{ position: 'absolute', top: '50%', left: '70%', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 10px var(--green)' }}></div>
            <div style={{ position: 'absolute', top: '40%', left: '10%', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--amber)', boxShadow: '0 0 10px var(--amber)' }}></div>
          </div>
        </Card>

        <Card title="Recent Infrastructure Alerts">
          <div className="timeline">
            {[
              { time: '10:45 AM', type: 'info', msg: 'Weekly security patch deployed to West-1 node' },
              { time: '09:20 AM', type: 'warn', msg: 'Backup latency peaked at 150ms in Mumbai-DC' },
              { time: '07:15 AM', type: 'success', msg: 'All database clusters synced successfully' },
              { time: 'Yesterday', type: 'info', msg: 'Auto-scaling triggered: +2 nodes added' }
            ].map((alert, i) => (
              <li key={i} className="tl-item">
                <div className={`tl-dot ${i === 0 ? 'active' : ''}`}></div>
                <div>
                  <div className="td-main" style={{ fontSize: '11px' }}>{alert.time}</div>
                  <div className="text2" style={{ fontSize: '12.5px' }}>{alert.msg}</div>
                </div>
              </li>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Database & Storage Clusters">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Cluster ID</th><th>Region</th><th>Capacity</th><th>Traffic</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td className="mono">db-main-01</td><td>Asia Pacific (Mumbai)</td><td>8TB / 12TB</td><td>1.2k req/s</td><td><Badge variant="green">Healthy</Badge></td></tr>
              <tr><td className="mono">db-replica-01</td><td>Asia Pacific (Singapore)</td><td>8TB / 12TB</td><td>0.8k req/s</td><td><Badge variant="green">Healthy</Badge></td></tr>
              <tr><td className="mono">im-storage-1</td><td>US East (N. Virginia)</td><td>45TB / 100TB</td><td>450 MB/s</td><td><Badge variant="blue">Syncing</Badge></td></tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default CloudInfrastructure;
