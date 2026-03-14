import React from 'react';
import { ClipboardCheck, ShieldCheck, FileText, CheckCircle, Search, Filter } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const Audit = () => {
  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="card-title" style={{ fontSize: '18px' }}>Security Audit & Compliance</div>
        <div className="flex-r">
          <Button variant="secondary" icon={ClipboardCheck}>Compliance Checklist</Button>
          <Button variant="primary">Generate Audit Report</Button>
        </div>
      </div>

      <div className="g3 mb20">
        <Card title="Compliance Health">
          <div style={{ textAlign: 'center', padding: '10px' }}>
            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--green)' }}>96%</div>
            <div className="text3">Overall Compliance Score</div>
            <div className="progress mt20" style={{ marginTop: '15px' }}><div className="prog-bar prog-green" style={{ width: '96%' }}></div></div>
          </div>
        </Card>
        <Card title="Open Findings">
          <div style={{ textAlign: 'center', padding: '10px' }}>
            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--red)' }}>3</div>
            <div className="text3">Critical Findings Pending</div>
            <Button variant="danger" size="sm" style={{ marginTop: '15px' }}>Resolve Now</Button>
          </div>
        </Card>
        <Card title="Last Global Audit">
          <div style={{ textAlign: 'center', padding: '10px' }}>
            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--accent2)' }}>14d</div>
            <div className="text3">Days since last audit</div>
            <div className="text2" style={{ fontSize: '11px', marginTop: '15px' }}>Scheduled: Mar 21, 2026</div>
          </div>
        </Card>
      </div>

      <Card title="System Activity Audit Log" subtitle="Verifiable blockchain-anchored interaction logs">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Timestamp</th><th>Initiator</th><th>Action</th><th>Target Reference</th><th>Security Status</th></tr>
            </thead>
            <tbody>
              {[
                { time: '2026-03-14 11:15', user: 'eswar_admin', action: 'DB_SCHEMA_MOD', target: 'OT_Schedules', status: 'Verified', variant: 'green' },
                { time: '2026-03-14 10:48', user: 'system', action: 'AUTO_BACKUP', target: 'EMR_Archive_V2', status: 'Verified', variant: 'green' },
                { time: '2026-03-14 09:22', user: 'dr_anjali', action: 'RECORD_ACCESS', target: 'P-00482', status: 'Authorized', variant: 'blue' },
                { time: '2026-03-13 23:10', user: 'anonymous', action: 'LOGIN_FAILURE', target: 'Auth_Gateway', status: 'Blocked', variant: 'red' }
              ].map((log, i) => (
                <tr key={i}>
                  <td className="mono text3" style={{ fontSize: '11px' }}>{log.time}</td>
                  <td className="td-main">{log.user}</td>
                  <td><div className="tag">{log.action}</div></td>
                  <td className="mono">{log.target}</td>
                  <td><Badge variant={log.variant}>{log.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt20" style={{ marginTop: '20px' }}>
        <Card title="Regulatory Certifications">
          <div className="flex-r" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <div className="flex-r" style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--bg3)' }}>
              <ShieldCheck color="var(--green)" size={24} />
              <div>
                <div className="td-main">HIPAA Compliant</div>
                <div className="text3" style={{ fontSize: '10px' }}>Valid until Dec 2026</div>
              </div>
            </div>
            <div className="flex-r" style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--bg3)' }}>
              <CheckCircle color="var(--green)" size={24} />
              <div>
                <div className="td-main">ISO 27001:2022</div>
                <div className="text3" style={{ fontSize: '10px' }}>Information Security Mgmt</div>
              </div>
            </div>
            <div className="flex-r" style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--bg3)' }}>
              <FileText color="var(--accent2)" size={24} />
              <div>
                <div className="td-main">GDPR Data Privacy</div>
                <div className="text3" style={{ fontSize: '10px' }}>Regional Compliance Active</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Audit;
