import React from 'react';
import { FileText, Search, Plus, ExternalLink, Calendar, Heart, Beaker } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const EMR = () => {
  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="flex-r">
          <div className="search-bar" style={{ width: '320px' }}>
            <Search size={13} />
            <input type="text" placeholder="Search by Patient ID (e.g. P-00482)..." />
          </div>
          <Button variant="secondary" icon={Heart}>Vitals Filter</Button>
        </div>
        <Button variant="primary" icon={Plus}>New Clinical Note</Button>
      </div>

      <div className="g64 mb20">
        <Card title="Patient Profile Explorer" subtitle="Unified View of Clinical History">
          <div className="flex-r" style={{ alignItems: 'flex-start', gap: '20px' }}>
            <div className="user-av" style={{ width: '64px', height: '64px', fontSize: '24px', borderRadius: '16px' }}>RM</div>
            <div style={{ flex: 1 }}>
              <div className="flex-b">
                <div style={{ fontSize: '18px', fontWeight: 800 }}>Rahul Mehta</div>
                <Badge variant="blue">P-00482</Badge>
              </div>
              <div className="text3" style={{ marginBottom: '10px' }}>Male, 34 yrs · B+ Positive · No Known Allergies</div>
              <div className="vital-grid">
                <div className="vital-card">
                  <div className="vital-label">Heart Rate</div>
                  <div className="vital-val">72</div>
                  <div className="vital-unit">bpm</div>
                </div>
                <div className="vital-card">
                  <div className="vital-label">SpO₂</div>
                  <div className="vital-val">98</div>
                  <div className="vital-unit">%</div>
                </div>
                <div className="vital-card">
                  <div className="vital-label">Temp</div>
                  <div className="vital-val">98.6</div>
                  <div className="vital-unit">°F</div>
                </div>
                <div className="vital-card">
                  <div className="vital-label">BP</div>
                  <div className="vital-val">120/80</div>
                  <div className="vital-unit">mmHg</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Quick Medical Summary">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="alert a-info">
              <FileText size={14} />
              <div>
                <div className="alert-title">Chief Complaint</div>
                <div className="alert-text">Persistent chest pain during physical exertion.</div>
              </div>
            </div>
            <div className="alert a-success">
              <Beaker size={14} />
              <div>
                <div className="alert-title">Last Lab Result</div>
                <div className="alert-text">Lipid Profile: Borderline high LDL (132 mg/dL)</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Clinical Timeline" subtitle="Chronological medical history and interactions">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Date</th><th>Encounter Type</th><th>Physician</th><th>Diagnosis / Note</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono">Mar 12, 2026</td>
                <td>OPD Consultation</td>
                <td>Dr. Rajan</td>
                <td>Suspected Angina, referred for ECG</td>
                <td><Badge variant="green">Finalized</Badge></td>
                <td><Button variant="ghost" size="sm" icon={ExternalLink} /></td>
              </tr>
              <tr>
                <td className="mono">Feb 15, 2026</td>
                <td>General Checkup</td>
                <td>Dr. Mala</td>
                <td>Normal follow up, lifestyle advice given</td>
                <td><Badge variant="green">Finalized</Badge></td>
                <td><Button variant="ghost" size="sm" icon={ExternalLink} /></td>
              </tr>
              <tr>
                <td className="mono">Jan 02, 2026</td>
                <td>Laboratory</td>
                <td>System-AI</td>
                <td>Auto-generated summary from Blood Panel</td>
                <td><Badge variant="blue">Automated</Badge></td>
                <td><Button variant="ghost" size="sm" icon={ExternalLink} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default EMR;
