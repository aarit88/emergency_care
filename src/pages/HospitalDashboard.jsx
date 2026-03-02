import { useState } from 'react';
import {
    Hospital, AlertTriangle, Clock, MapPin, User,
    CheckCircle, XCircle, ChevronDown, ChevronRight,
    BedDouble, Stethoscope, ShieldCheck, Siren,
    FileText, Activity, ArrowUpRight, Info
} from 'lucide-react';
import './HospitalDashboard.css';

// ─── DEMO DATA ───
const initialRecords = [
    {
        id: 1,
        patient: 'Ramesh Kumar',
        age: 58,
        gender: 'Male',
        risk: 92,
        severity: 'CRITICAL',
        symptoms: 'Severe chest pain, breathlessness, sweating',
        doctorNotes: 'Suspected acute MI. ECG shows ST elevation. Needs immediate catheterization lab.',
        vitals: { hr: 120, spo2: 85, temp: 99.1, bp: '170/100' },
        location: 'MG Road, Bangalore',
        ambulanceStatus: 'En-route',
        time: '2 min ago',
        status: 'pending',
        requiredFacilities: ['ICU', 'Cardiac Cath Lab', 'Blood Bank'],
    },
    {
        id: 2,
        patient: 'Priya Sharma',
        age: 34,
        gender: 'Female',
        risk: 78,
        severity: 'HIGH',
        symptoms: 'Difficulty breathing, low SpO2, coughing blood',
        doctorNotes: 'Possible pulmonary embolism. Needs CT pulmonary angiography and ICU.',
        vitals: { hr: 108, spo2: 88, temp: 100.4, bp: '140/90' },
        location: 'Jayanagar 4th Block',
        ambulanceStatus: 'En-route',
        time: '4 min ago',
        status: 'pending',
        requiredFacilities: ['ICU', 'CT Scan', 'Pulmonology'],
    },
    {
        id: 3,
        patient: 'Anil Verma',
        age: 72,
        gender: 'Male',
        risk: 65,
        severity: 'HIGH',
        symptoms: 'Sudden weakness on left side, slurred speech',
        doctorNotes: 'Suspected stroke. Needs immediate CT scan and neurology consult.',
        vitals: { hr: 92, spo2: 94, temp: 98.6, bp: '160/95' },
        location: 'Koramangala 1st Block',
        ambulanceStatus: 'Dispatched',
        time: '6 min ago',
        status: 'pending',
        requiredFacilities: ['Neurology', 'CT Scan', 'ICU'],
    },
    {
        id: 4,
        patient: 'Meena Devi',
        age: 45,
        gender: 'Female',
        risk: 52,
        severity: 'MODERATE',
        symptoms: 'High fever, severe headache, body pain',
        doctorNotes: 'Possible dengue or viral infection. Needs blood work and monitoring.',
        vitals: { hr: 98, spo2: 96, temp: 103.2, bp: '110/70' },
        location: 'Whitefield Main Road',
        ambulanceStatus: 'Dispatched',
        time: '8 min ago',
        status: 'pending',
        requiredFacilities: ['General Ward', 'Pathology Lab'],
    },
    {
        id: 5,
        patient: 'Suresh Reddy',
        age: 60,
        gender: 'Male',
        risk: 45,
        severity: 'MODERATE',
        symptoms: 'Persistent abdominal pain, vomiting',
        doctorNotes: 'Suspected appendicitis or bowel obstruction. Needs ultrasound and surgical consult.',
        vitals: { hr: 88, spo2: 97, temp: 100.8, bp: '130/85' },
        location: 'HSR Layout',
        ambulanceStatus: 'Pending',
        time: '12 min ago',
        status: 'pending',
        requiredFacilities: ['Surgery', 'Ultrasound', 'General Ward'],
    },
];

// Hospital's available facilities
const hospitalFacilities = [
    'ICU', 'Cardiac Cath Lab', 'CT Scan', 'Blood Bank',
    'Neurology', 'General Ward', 'Pathology Lab', 'Surgery', 'Ultrasound'
];
// What's NOT available in this hospital
const unavailableFacilities = ['Pulmonology'];

function getRiskColor(risk) {
    if (risk >= 80) return '#DC2626';
    if (risk >= 60) return '#EF4444';
    if (risk >= 40) return '#F59E0B';
    return '#22C55E';
}

export default function HospitalDashboard() {
    const [records, setRecords] = useState(initialRecords);
    const [expandedId, setExpandedId] = useState(null);

    const handleAccept = (id) => {
        setRecords(prev =>
            prev.map(r => r.id === id ? { ...r, status: 'accepted' } : r)
        );
    };

    const handleRefer = (id) => {
        setRecords(prev =>
            prev.map(r => r.id === id ? { ...r, status: 'referred' } : r)
        );
    };

    const toggleExpand = (id) => {
        setExpandedId(prev => prev === id ? null : id);
    };

    const total = records.length;
    const accepted = records.filter(r => r.status === 'accepted').length;
    const referred = records.filter(r => r.status === 'referred').length;
    const pending = records.filter(r => r.status === 'pending').length;

    return (
        <div className="hospital-dashboard">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Hospital Command Center</h2>
                    <p>Real-time SOS management, facility assessment & ambulance coordination</p>
                </div>

                {/* ─── Stats ─── */}
                <div className="hosp-stats-row">
                    <div className="hosp-stat-card animate-fadeInUp delay-1">
                        <div className="hosp-stat-top">
                            <div className="card-icon red"><Siren size={20} /></div>
                        </div>
                        <div className="hosp-stat-value" style={{ color: 'var(--color-high)' }}>{total}</div>
                        <div className="hosp-stat-label">Total SOS Alerts</div>
                    </div>
                    <div className="hosp-stat-card animate-fadeInUp delay-2">
                        <div className="hosp-stat-top">
                            <div className="card-icon amber"><Clock size={20} /></div>
                        </div>
                        <div className="hosp-stat-value" style={{ color: 'var(--color-moderate)' }}>{pending}</div>
                        <div className="hosp-stat-label">Pending Review</div>
                    </div>
                    <div className="hosp-stat-card animate-fadeInUp delay-3">
                        <div className="hosp-stat-top">
                            <div className="card-icon green"><CheckCircle size={20} /></div>
                        </div>
                        <div className="hosp-stat-value" style={{ color: 'var(--color-low)' }}>{accepted}</div>
                        <div className="hosp-stat-label">Accepted</div>
                    </div>
                    <div className="hosp-stat-card animate-fadeInUp delay-4">
                        <div className="hosp-stat-top">
                            <div className="card-icon blue"><ArrowUpRight size={20} /></div>
                        </div>
                        <div className="hosp-stat-value" style={{ color: 'var(--color-accent)' }}>{referred}</div>
                        <div className="hosp-stat-label">Referred Out</div>
                    </div>
                </div>

                {/* ─── Records Table ─── */}
                <div className="card hosp-table-card animate-fadeInUp delay-2">
                    <div className="hosp-table-header">
                        <div className="left">
                            <div className="card-icon red"><FileText size={20} /></div>
                            <h4>SOS Alert Records</h4>
                        </div>
                        <span className="badge badge-info">{total} records</span>
                    </div>
                    <div className="hosp-table-wrapper">
                        <table className="hosp-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Patient</th>
                                    <th>Risk</th>
                                    <th>Severity</th>
                                    <th>Ambulance</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.map(record => (
                                    <>
                                        <tr key={record.id}>
                                            <td>
                                                <button
                                                    className="detail-toggle"
                                                    onClick={() => toggleExpand(record.id)}
                                                >
                                                    {expandedId === record.id
                                                        ? <ChevronDown size={16} />
                                                        : <ChevronRight size={16} />
                                                    }
                                                </button>
                                            </td>
                                            <td>
                                                <div className="patient-cell">
                                                    <span className="name">{record.patient}</span>
                                                    <span className="age-gender">{record.age}y, {record.gender}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="risk-cell">
                                                    <span className="risk-num" style={{ color: getRiskColor(record.risk) }}>
                                                        {record.risk}%
                                                    </span>
                                                    <div className="risk-mini-bar">
                                                        <div
                                                            className="risk-mini-fill"
                                                            style={{
                                                                width: `${record.risk}%`,
                                                                background: getRiskColor(record.risk)
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`badge ${record.risk >= 70 ? 'badge-high' :
                                                        record.risk >= 50 ? 'badge-moderate' : 'badge-low'
                                                    }`}>
                                                    {record.severity}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`status-pill dispatched`}>
                                                    {record.ambulanceStatus}
                                                </span>
                                            </td>
                                            <td style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-xs)' }}>
                                                {record.time}
                                            </td>
                                            <td>
                                                <span className={`status-pill ${record.status}`}>
                                                    {record.status === 'pending' && <><Clock size={12} /> Pending</>}
                                                    {record.status === 'accepted' && <><CheckCircle size={12} /> Accepted</>}
                                                    {record.status === 'referred' && <><ArrowUpRight size={12} /> Referred</>}
                                                </span>
                                            </td>
                                            <td>
                                                {record.status === 'pending' ? (
                                                    <div className="table-actions">
                                                        <button
                                                            className="btn btn-success"
                                                            onClick={() => handleAccept(record.id)}
                                                        >
                                                            <CheckCircle size={13} /> Accept
                                                        </button>
                                                        <button
                                                            className="btn btn-refer"
                                                            onClick={() => handleRefer(record.id)}
                                                        >
                                                            <ArrowUpRight size={13} /> Refer
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className="btn btn-done">
                                                        {record.status === 'accepted' ? '✓ Accepted' : '↗ Referred'}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>

                                        {/* Expandable Detail Row */}
                                        {expandedId === record.id && (
                                            <tr key={`detail-${record.id}`} className="detail-row">
                                                <td colSpan={8}>
                                                    <div className="detail-content">
                                                        <div className="detail-section">
                                                            <h5><Stethoscope size={13} /> Symptoms & Doctor Notes</h5>
                                                            <p><strong>Symptoms:</strong> {record.symptoms}</p>
                                                            <p style={{ marginTop: '8px' }}>
                                                                <strong>Doctor Assessment:</strong> {record.doctorNotes}
                                                            </p>
                                                        </div>
                                                        <div className="detail-section">
                                                            <h5><Activity size={13} /> Vitals (from ambulance)</h5>
                                                            <p>
                                                                HR: {record.vitals.hr} bpm &nbsp;|&nbsp;
                                                                SpO2: {record.vitals.spo2}% &nbsp;|&nbsp;
                                                                Temp: {record.vitals.temp}°F &nbsp;|&nbsp;
                                                                BP: {record.vitals.bp}
                                                            </p>
                                                        </div>
                                                        <div className="detail-section" style={{ gridColumn: '1 / -1' }}>
                                                            <h5><BedDouble size={13} /> Facility Capability Check</h5>
                                                            <div className="facility-tags">
                                                                {record.requiredFacilities.map(f => {
                                                                    const isAvailable = !unavailableFacilities.includes(f);
                                                                    return (
                                                                        <span
                                                                            key={f}
                                                                            className={`facility-tag ${isAvailable ? 'available' : 'unavailable'}`}
                                                                        >
                                                                            {isAvailable
                                                                                ? <CheckCircle size={12} />
                                                                                : <XCircle size={12} />
                                                                            }
                                                                            {f}
                                                                        </span>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ─── Auto-Dispatch Card ─── */}
                <div className="card auto-dispatch-card animate-fadeInUp delay-3">
                    <div className="card-header">
                        <div className="card-icon teal"><ShieldCheck size={20} /></div>
                        <h4>Automated Ambulance Dispatch Approval</h4>
                    </div>
                    <div className="auto-dispatch-content">
                        <Info size={20} style={{ flexShrink: 0, color: 'var(--color-primary)', marginTop: '2px' }} />
                        <p>
                            <strong>Zero human intervention in emergency booking:</strong> When a user sends an SOS alert,
                            the request is routed directly to this hospital command center for instant review and approval.
                            This eliminates the traditional process of patients calling an ambulance through intermediaries.
                            The hospital can assess the patient's risk score, verify facility capability, and either accept
                            (dispatching the closest ambulance) or refer to a better-equipped hospital — all within seconds.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
