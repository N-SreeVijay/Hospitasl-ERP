import React from 'react';
import { Briefcase, Calendar, DollarSign, Award, Plus, FileText } from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import StatCard from '../components/shared/StatCard';

const HR = () => {
  return (
    <div className="module active">
      <div className="stats-row">
        <StatCard label="Total Headcount" value="187" icon={Briefcase} color="accent" />
        <StatCard label="On Leave" value="5" icon={Calendar} color="amber" />
        <StatCard label="Payroll Status" value="Processing" icon={DollarSign} color="green" />
        <StatCard label="Peer Recognition" value="12" icon={Award} color="purple" />
      </div>

      <div className="g64 mb20">
        <Card title="Recruitment Pipeline" subtitle="Current job openings and candidate status">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Position</th><th>Dept</th><th>Applicants</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td className="td-main">Resident Cardiologist</td><td>Cardiology</td><td>14</td><td><Badge variant="blue">Interviewing</Badge></td></tr>
                <tr><td className="td-main">ICU Nurse (Lead)</td><td>ICU</td><td>8</td><td><Badge variant="amber">Reviewing</Badge></td></tr>
                <tr><td className="td-main">Medical Lab Tech</td><td>Pathology</td><td>22</td><td><Badge variant="blue">Screening</Badge></td></tr>
              </tbody>
            </table>
          </div>
          <div className="divider"></div>
          <Button variant="ghost" style={{ width: '100%', border: '1px dashed var(--border2)' }}>Post New Opening</Button>
        </Card>

        <Card title="Upcoming Work Anniversaries">
          <div className="timeline">
            {[
              { name: 'Dr. Rajan K.', years: '12 Years', date: 'Mar 15' },
              { name: 'Nurse Anita V.', years: '5 Years', date: 'Mar 18' },
              { name: 'Mary Joseph', years: '3 Years', date: 'Mar 22' }
            ].map((ev, i) => (
              <li key={i} className="tl-item">
                <div className="tl-dot"></div>
                <div className="flex-b" style={{ width: '100%' }}>
                  <div>
                    <div className="td-main">{ev.name}</div>
                    <div className="text3" style={{ fontSize: '11px' }}>Work Anniversary ({ev.years})</div>
                  </div>
                  <Badge variant="purple">{ev.date}</Badge>
                </div>
              </li>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Payroll & Employee Records" extra={<Button variant="primary" icon={Plus} size="sm">Add Employee</Button>}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Employee ID</th><th>Full Name</th><th>Department</th><th>Joining Date</th><th>Rating</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {[
                { id: 'E-1024', name: 'Dr. Sameer Ahmed', dept: 'Administration', date: 'Jan 2012', rate: '4.9' },
                { id: 'E-1455', name: 'Dr. Anjali Rao', dept: 'Surgery', date: 'Aug 2018', rate: '4.8' },
                { id: 'E-2088', name: 'Mary Joseph', dept: 'Nursing', date: 'Mar 2023', rate: '4.7' }
              ].map((emp, i) => (
                <tr key={i}>
                  <td className="mono">{emp.id}</td>
                  <td className="td-main">{emp.name}</td>
                  <td>{emp.dept}</td>
                  <td className="mono">{emp.date}</td>
                  <td><Badge variant="green">{emp.rate} ★</Badge></td>
                  <td><Button variant="ghost" size="sm" icon={FileText} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default HR;
