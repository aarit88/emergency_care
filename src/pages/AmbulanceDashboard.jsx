import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import {
    Ambulance, AlertTriangle, Clock, MapPin, User,
    CheckCircle, Stethoscope, HeartPulse, Activity,
    Siren, ArrowUpRight, Thermometer, Droplets, Info,
    Navigation, Hospital, Route
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './AmbulanceDashboard.css';

// Fix Leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ─── DEMO DATA ───
const initialAlerts = [
    {
        id: 1, name: 'Ramesh Kumar', age: 58, gender: 'Male', risk: 92, severity: 'CRITICAL',
        symptoms: 'Severe chest pain, breathlessness, sweating',
        location: 'MG Road, Bangalore', lat: 12.9750, lng: 77.6000, time: '2 min ago', status: 'pending',
    },
    {
        id: 2, name: 'Priya Sharma', age: 34, gender: 'Female', risk: 78, severity: 'HIGH',
        symptoms: 'Difficulty breathing, low SpO2, coughing blood',
        location: 'Jayanagar 4th Block', lat: 12.9250, lng: 77.5830, time: '4 min ago', status: 'pending',
    },
    {
        id: 3, name: 'Anil Verma', age: 72, gender: 'Male', risk: 65, severity: 'HIGH',
        symptoms: 'Sudden weakness on left side, slurred speech',
        location: 'Koramangala 1st Block', lat: 12.9350, lng: 77.6120, time: '6 min ago', status: 'pending',
    },
    {
        id: 4, name: 'Meena Devi', age: 45, gender: 'Female', risk: 52, severity: 'MODERATE',
        symptoms: 'High fever, severe headache, body pain',
        location: 'Whitefield Main Road', lat: 12.9698, lng: 77.7500, time: '8 min ago', status: 'pending',
    },
];

const ambulancePos = [12.9716, 77.5946];

const nearbyHospitals = [
    { name: 'City General Hospital', lat: 12.9756, lng: 77.6010, distance: '2.3 km', eta: '8 min' },
    { name: 'National Medical Center', lat: 12.9680, lng: 77.5880, distance: '3.1 km', eta: '12 min' },
    { name: 'Apollo Emergency Care', lat: 12.9790, lng: 77.5990, distance: '4.5 km', eta: '15 min' },
];

function getRiskColor(risk) {
    if (risk >= 80) return '#DC2626';
    if (risk >= 60) return '#EF4444';
    if (risk >= 40) return '#F59E0B';
    return '#22C55E';
}

function getPriorityClass(index) {
    if (index === 0) return 'p1';
    if (index === 1) return 'p2';
    if (index === 2) return 'p3';
    return 'p4';
}

export default function AmbulanceDashboard() {
    const [alerts, setAlerts] = useState(
        [...initialAlerts].sort((a, b) => b.risk - a.risk)
    );
    const [selectedAlert, setSelectedAlert] = useState(null);

    const handleDispatch = (id) => {
        setAlerts(prev =>
            prev.map(a => a.id === id ? { ...a, status: 'dispatched' } : a)
        );
        const alert = alerts.find(a => a.id === id);
        if (alert) setSelectedAlert(alert);
    };

    const pending = alerts.filter(a => a.status === 'pending').length;
    const dispatched = alerts.filter(a => a.status === 'dispatched').length;
    const critical = alerts.filter(a => a.risk >= 70).length;

    // Optimized route: ambulance → patient → nearest hospital
    const getOptimizedRoute = (alert) => {
        const patientPos = [alert.lat, alert.lng];
        // Find nearest hospital
        let nearest = nearbyHospitals[0];
        let minDist = Infinity;
        nearbyHospitals.forEach(h => {
            const d = Math.sqrt(Math.pow(h.lat - alert.lat, 2) + Math.pow(h.lng - alert.lng, 2));
            if (d < minDist) { minDist = d; nearest = h; }
        });
        return {
            ambulanceToPatient: [ambulancePos, patientPos],
            patientToHospital: [patientPos, [nearest.lat, nearest.lng]],
            hospital: nearest,
            patientPos,
        };
    };

    const activeRoute = selectedAlert ? getOptimizedRoute(selectedAlert) : null;

    return (
        <div className="ambulance-dashboard">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Ambulance Dispatch Center</h2>
                    <p>AI-prioritized emergency alerts — most optimized route to nearest hospital</p>
                </div>

                {/* ─── Stats ─── */}
                <div className="amb-stats-row">
                    <div className="amb-stat-card animate-fadeInUp delay-1">
                        <div className="card-icon red"><Siren size={20} /></div>
                        <div>
                            <div className="amb-stat-value" style={{ color: 'var(--color-high)' }}>{alerts.length}</div>
                            <div className="amb-stat-label">Total Alerts</div>
                        </div>
                    </div>
                    <div className="amb-stat-card animate-fadeInUp delay-2">
                        <div className="card-icon amber"><AlertTriangle size={20} /></div>
                        <div>
                            <div className="amb-stat-value" style={{ color: 'var(--color-moderate)' }}>{pending}</div>
                            <div className="amb-stat-label">Pending</div>
                        </div>
                    </div>
                    <div className="amb-stat-card animate-fadeInUp delay-3">
                        <div className="card-icon teal"><CheckCircle size={20} /></div>
                        <div>
                            <div className="amb-stat-value" style={{ color: 'var(--color-primary)' }}>{dispatched}</div>
                            <div className="amb-stat-label">Dispatched</div>
                        </div>
                    </div>
                    <div className="amb-stat-card animate-fadeInUp delay-4">
                        <div className="card-icon red"><HeartPulse size={20} /></div>
                        <div>
                            <div className="amb-stat-value" style={{ color: '#DC2626' }}>{critical}</div>
                            <div className="amb-stat-label">Critical (≥70%)</div>
                        </div>
                    </div>
                </div>

                {/* ─── Alert Queue ─── */}
                <div className="card alert-queue-card animate-fadeInUp delay-2">
                    <div className="alert-queue-header">
                        <div className="left">
                            <div className="card-icon red"><Siren size={20} /></div>
                            <h4>Incoming SOS Alerts</h4>
                        </div>
                        <div className="alert-queue-badge">
                            <span className="pulse-dot"></span>
                            {pending} LIVE
                        </div>
                    </div>

                    {alerts.map((alert, index) => (
                        <div
                            key={alert.id}
                            className={`alert-item ${alert.status === 'dispatched' ? 'dispatched' : ''} ${selectedAlert?.id === alert.id ? 'selected' : ''}`}
                        >
                            <div className={`priority-badge ${getPriorityClass(index)}`}>
                                P{index + 1}
                            </div>
                            <div className="alert-info">
                                <div className="alert-info-top">
                                    <span className="alert-patient-name">{alert.name}</span>
                                    <span className={`badge ${alert.risk >= 70 ? 'badge-high' :
                                            alert.risk >= 50 ? 'badge-moderate' : 'badge-low'
                                        }`}>
                                        {alert.severity}
                                    </span>
                                </div>
                                <div className="alert-symptoms">{alert.symptoms}</div>
                                <div className="alert-meta">
                                    <span><User size={12} /> {alert.age}, {alert.gender}</span>
                                    <span><MapPin size={12} /> {alert.location}</span>
                                    <span><Clock size={12} /> {alert.time}</span>
                                </div>
                            </div>
                            <div className="alert-risk-col">
                                <span className="alert-risk-value" style={{ color: getRiskColor(alert.risk) }}>
                                    {alert.risk}%
                                </span>
                                <div className="alert-risk-bar">
                                    <div className="alert-risk-fill" style={{
                                        width: `${alert.risk}%`,
                                        background: getRiskColor(alert.risk)
                                    }} />
                                </div>
                            </div>
                            <div className="alert-actions">
                                {alert.status === 'pending' ? (
                                    <button className="btn btn-accept" onClick={() => handleDispatch(alert.id)}>
                                        <Ambulance size={16} /> Dispatch
                                    </button>
                                ) : (
                                    <button className="btn btn-dispatched" disabled>
                                        <CheckCircle size={16} /> Dispatched
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ─── Optimized Route Map ─── */}
                <div className="card amb-route-card animate-fadeInUp delay-3">
                    <div className="card-header">
                        <div className="card-icon teal"><Navigation size={20} /></div>
                        <h4>Optimized Route to Nearest Hospital</h4>
                        {selectedAlert && (
                            <div className="live-badge-amb">
                                <span className="live-dot-amb"></span>
                                Route for: {selectedAlert.name}
                            </div>
                        )}
                    </div>

                    {!selectedAlert ? (
                        <div className="route-placeholder">
                            <Navigation size={48} />
                            <h4>Dispatch a patient to see the optimized route</h4>
                            <p>Click "Dispatch" on any alert above. The system will calculate the most efficient route from your ambulance → patient → nearest hospital.</p>
                        </div>
                    ) : (
                        <>
                            <div className="route-info-bar">
                                <div className="route-info-item">
                                    <Ambulance size={16} />
                                    <span>Ambulance → <strong>{selectedAlert.name}</strong></span>
                                </div>
                                <div className="route-arrow">→</div>
                                <div className="route-info-item">
                                    <MapPin size={16} />
                                    <span>{selectedAlert.location}</span>
                                </div>
                                <div className="route-arrow">→</div>
                                <div className="route-info-item hospital-dest">
                                    <Hospital size={16} />
                                    <span><strong>{activeRoute?.hospital.name}</strong></span>
                                </div>
                            </div>
                            <div className="amb-map-container">
                                <MapContainer
                                    center={activeRoute?.patientPos || ambulancePos}
                                    zoom={13}
                                    scrollWheelZoom={false}
                                    style={{ height: '100%', width: '100%', borderRadius: '10px' }}
                                    key={selectedAlert.id}
                                >
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution='&copy; OpenStreetMap'
                                    />
                                    {/* Ambulance */}
                                    <Marker position={ambulancePos}>
                                        <Popup>🚑 Ambulance Location</Popup>
                                    </Marker>
                                    {/* Patient */}
                                    <Marker position={activeRoute.patientPos}>
                                        <Popup>📍 {selectedAlert.name} — {selectedAlert.location}</Popup>
                                    </Marker>
                                    {/* Hospital */}
                                    <Marker position={[activeRoute.hospital.lat, activeRoute.hospital.lng]}>
                                        <Popup>🏥 {activeRoute.hospital.name} (Nearest)</Popup>
                                    </Marker>
                                    {/* All other hospitals */}
                                    {nearbyHospitals.filter(h => h.name !== activeRoute.hospital.name).map((h, i) => (
                                        <Marker key={i} position={[h.lat, h.lng]}>
                                            <Popup>🏥 {h.name}</Popup>
                                        </Marker>
                                    ))}
                                    {/* Route: ambulance → patient (red dashed) */}
                                    <Polyline
                                        positions={activeRoute.ambulanceToPatient}
                                        color="#EF4444"
                                        weight={4}
                                        dashArray="8 6"
                                    />
                                    {/* Route: patient → hospital (teal solid) */}
                                    <Polyline
                                        positions={activeRoute.patientToHospital}
                                        color="#0D9488"
                                        weight={5}
                                    />
                                </MapContainer>
                            </div>
                            <div className="route-footer">
                                <div className="route-footer-stat">
                                    <div className="route-legend-dot red"></div>
                                    <span>Ambulance → Patient</span>
                                </div>
                                <div className="route-footer-stat">
                                    <div className="route-legend-dot teal"></div>
                                    <span>Patient → Hospital (optimized)</span>
                                </div>
                                <div className="route-footer-stat">
                                    <Clock size={14} />
                                    <span>ETA to hospital: <strong>{activeRoute.hospital.eta}</strong></span>
                                </div>
                                <div className="route-footer-stat">
                                    <Navigation size={14} />
                                    <span>Distance: <strong>{activeRoute.hospital.distance}</strong></span>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* ─── In-Ambulance Patient Form ─── */}
                <div className="card amb-patient-form-card animate-fadeInUp delay-4">
                    <div className="card-header">
                        <div className="card-icon blue"><Stethoscope size={20} /></div>
                        <h4>In-Ambulance Patient Assessment</h4>
                    </div>
                    <div className="amb-form-note">
                        <Info size={16} />
                        <span>
                            <strong>Doctor fills this en-route:</strong> Updated symptoms and vitals are sent
                            to the hospital for real-time risk re-assessment and facility readiness.
                        </span>
                    </div>
                    <div className="amb-form-grid">
                        <div className="form-group">
                            <label className="form-label">Updated Symptoms</label>
                            <textarea className="form-textarea" placeholder="Describe current symptoms observed..." rows={3} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Preliminary Diagnosis</label>
                            <textarea className="form-textarea" placeholder="Doctor's initial assessment..." rows={3} />
                        </div>
                    </div>
                    <div className="amb-form-grid" style={{ marginTop: '8px' }}>
                        <div className="form-group">
                            <label className="form-label"><HeartPulse size={14} style={{ verticalAlign: 'middle' }} /> Heart Rate (bpm)</label>
                            <input type="number" className="form-input" placeholder="e.g. 110" />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Droplets size={14} style={{ verticalAlign: 'middle' }} /> SpO2 (%)</label>
                            <input type="number" className="form-input" placeholder="e.g. 88" />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Thermometer size={14} style={{ verticalAlign: 'middle' }} /> Temperature (°F)</label>
                            <input type="number" className="form-input" placeholder="e.g. 101.2" step="0.1" />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Activity size={14} style={{ verticalAlign: 'middle' }} /> Blood Pressure</label>
                            <input type="text" className="form-input" placeholder="e.g. 90/60" />
                        </div>
                    </div>
                    <div style={{ marginTop: 'var(--space-md)' }}>
                        <button className="btn btn-primary">
                            <ArrowUpRight size={18} />
                            Send Update to Hospital
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
