import React from 'react';
import { BarChart3, TrendingUp, PieChart, Download, Calendar, ArrowUpRight } from 'lucide-react';
import Card from '../components/shared/Card';
import StatCard from '../components/shared/StatCard';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const Analytics = () => {
  return (
    <div className="module active">
      <div className="flex-b mb20">
        <div className="card-title" style={{ fontSize: '18px' }}>Strategic Analytics Dash</div>
        <div className="flex-r">
          <Button variant="secondary" icon={Calendar}>Last 30 Days</Button>
          <Button variant="primary" icon={Download}>Export BI Report</Button>
        </div>
      </div>

      <div className="stats-row">
        <StatCard label="Monthly Revenue" value="₹1.2 Cr" delta="12.4%" deltaUp={true} icon={BarChart3} color="green" />
        <StatCard label="Avg Patient Stay" value="4.2 Days" delta="0.5" deltaUp={false} icon={TrendingUp} color="blue" />
        <StatCard label="Satisfaction Score" value="4.8/5" delta="2%" deltaUp={true} icon={PieChart} color="purple" />
        <StatCard label="Op Cost (Fuel/Power)" value="₹12.5L" delta="4.1%" deltaUp={true} icon={ArrowUpRight} color="amber" />
      </div>

      <div className="g46 mb20">
        <Card title="Revenue Distribution by Department" extra={<Badge variant="cyan">FY 2026</Badge>}>
          <div style={{ height: '240px', display: 'flex', alignItems: 'flex-end', gap: '20px', padding: '0 20px' }}>
            {[
              { label: 'Surg', val: 95, color: 'var(--accent)' },
              { label: 'Cardio', val: 78, color: 'var(--red)' },
              { label: 'OPD', val: 62, color: 'var(--green)' },
              { label: 'Labs', val: 88, color: 'var(--cyan)' },
              { label: 'Phar', val: 54, color: 'var(--amber)' }
            ].map((bar, i) => (
              <div key={i} className="bar-wrap">
                <div 
                  className="bar-inner" 
                  style={{ height: `${bar.val}%`, background: bar.color }}
                  title={`${bar.label}: ${bar.val}%`}
                ></div>
                <div className="bar-lbl">{bar.label}</div>
              </div>
            ))}
          </div>
          <div className="divider"></div>
          <div className="text3" style={{ fontSize: '11px', textAlign: 'center' }}>Surgery and Laboratory departments are the primary revenue drivers.</div>
        </Card>

        <Card title="Clinical KPI Monitoring">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <div className="flex-b mb16" style={{ marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>Treatment Success Rate</span>
                <span className="mono">98.2%</span>
              </div>
              <div className="progress"><div className="prog-bar prog-green" style={{ width: '98.2%' }}></div></div>
            </div>
            <div>
              <div className="flex-b mb16" style={{ marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>Emergency Response Time (Avg)</span>
                <span className="mono">3.4m</span>
              </div>
              <div className="progress"><div className="prog-bar prog-blue" style={{ width: '85%' }}></div></div>
            </div>
            <div>
              <div className="flex-b mb16" style={{ marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>Staff Utilization</span>
                <span className="mono">76%</span>
              </div>
              <div className="progress"><div className="prog-bar prog-amber" style={{ width: '76%' }}></div></div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Detailed Performance Data">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Metric Name</th><th>Current Period</th><th>Prev Period</th><th>Change</th><th>Confidence</th></tr>
            </thead>
            <tbody>
              <tr><td className="td-main">Bed Turnover Rate</td><td className="mono">1.2</td><td className="mono">1.1</td><td><span className="up">↑ 9.1%</span></td><td><Badge variant="green">High</Badge></td></tr>
              <tr><td className="td-main">Pharmacy Stock Velocity</td><td className="mono">84%</td><td className="mono">79%</td><td><span className="up">↑ 6.3%</span></td><td><Badge variant="blue">Medium</Badge></td></tr>
              <tr><td className="td-main">Mean Readmission Time</td><td className="mono">24 Days</td><td className="mono">22 Days</td><td><span className="dn">↓ 8%</span></td><td><Badge variant="green">High</Badge></td></tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
