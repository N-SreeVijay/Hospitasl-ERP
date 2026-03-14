import React from 'react';
import { Lock, Shield, ShieldAlert, Key, Globe, Eye, Zap } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import StatCard from '../components/shared/StatCard';

const SecurityPage = () => {
  return (
    <div className="module active">
      <div className="stats-row">
        <StatCard label="Security Posture" value="Strong" icon={Shield} color="green" />
        <StatCard label="Threats Blocked" value="1,429" delta="12" deltaUp={true} icon={ShieldAlert} color="red" />
        <StatCard label="Admin Logins" value="14" icon={Lock} color="purple" />
        <StatCard label="Data Encryption" value="256-bit" icon={Key} color="blue" />
      </div>

      <div className="g64 mb20">
        <Card title="Traffic & Intrusion Detection" subtitle="Live external request monitoring">
          <div style={{ height: '200px', background: 'var(--bg3)', borderRadius: 'var(--r-sm)', position: 'relative', overflow: 'hidden' }}>
            <div className="bg-grid"></div>
            {/* Visual simulation of scan */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent 40%, rgba(109,131,113,.1) 50%, transparent 60%)', backgroundSize: '200% 100%', animation: 'sweep 4s linear infinite' }}></div>
            <style>{`@keyframes sweep { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
            <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
              <div className="live-chip"><span className="ld"></span>IDS Monitoring Active</div>
            </div>
          </div>
        </Card>

        <Card title="Critical Vulnerabilities">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="alert a-success">
              <ShieldCheck size={14} style={{ color: 'var(--green)' }} />
              <div>
                <div className="alert-title">No Critical Issues</div>
                <div className="alert-text">All internal systems are up to date and patched.</div>
              </div>
            </div>
            <div className="divider"></div>
            <div className="flex-b">
              <span className="text3" style={{ fontSize: '11px' }}>DDoS Protection</span>
              <Badge variant="green">Enabled</Badge>
            </div>
            <div className="flex-b">
              <span className="text3" style={{ fontSize: '11px' }}>Web Application Firewall (WAF)</span>
              <Badge variant="green">Active</Badge>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Recent Security Incidents">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Inc-ID</th><th>Severity</th><th>Source IP</th><th>Type</th><th>Mitigation</th><th>Resolved</th></tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono">SEC-8822</td>
                <td><Badge variant="amber">Medium</Badge></td>
                <td className="mono">45.2.14.99</td>
                <td>Brute Force Attempt</td>
                <td>IP Auto-Banned for 24h</td>
                <td>✅</td>
              </tr>
              <tr>
                <td className="mono">SEC-8821</td>
                <td><Badge variant="red">High</Badge></td>
                <td className="mono">Internal</td>
                <td>Unauthorized File Access</td>
                <td>Service Account Revoked</td>
                <td>✅</td>
              </tr>
              <tr>
                <td className="mono">SEC-8820</td>
                <td><Badge variant="blue">Low</Badge></td>
                <td className="mono">8.8.8.8</td>
                <td>Port Scan Detected</td>
                <td>Packets Dropped</td>
                <td>✅</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const ShieldCheck = ({ size, style }) => <Shield size={size} style={style} />;

export default SecurityPage;
