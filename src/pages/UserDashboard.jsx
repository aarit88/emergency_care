import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import L from 'leaflet';
import {
    Ambulance, Hospital, AlertTriangle, ShieldCheck,
    Clock, MapPin, CheckCircle, Info, Siren,
    BedDouble, Navigation, Lock, Unlock, Eye,
    Phone, Home
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './UserDashboard.css';

// Fix Leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ─── DEMO DATA ───
const userLocation = [12.9716, 77.5946]; // Bangalore

const nearbyHospitals = [
    { name: 'City General Hospital', lat: 12.9756, lng: 77.6010, distance: '2.3 km', icu: 4, eta: '8 min' },
    { name: 'National Medical Center', lat: 12.9680, lng: 77.5880, distance: '3.1 km', icu: 2, eta: '12 min' },
    { name: 'Apollo Emergency Care', lat: 12.9790, lng: 77.5990, distance: '4.5 km', icu: 7, eta: '15 min' },
];

const ambulanceLocation = [12.9690, 77.5920]; // Nearby ambulance

const ambulanceRouteToPatient = [
    ambulanceLocation,
    [12.9700, 77.5930],
    [12.9710, 77.5940],
    userLocation,
];

const patientToHospitalRoute = [
    userLocation,
    [12.9730, 77.5960],
    [12.9745, 77.5985],
    [12.9756, 77.6010],
];

// ─── Verification PIN ───
const CORRECT_PIN = '1234';

export default function UserDashboard() {
    const [riskScore, setRiskScore] = useState(82);
    const [isVerified, setIsVerified] = useState(false);
    const [pinInput, setPinInput] = useState('');
    const [pinError, setPinError] = useState(false);
    const [ambulanceAlertSent, setAmbulanceAlertSent] = useState(false);
    const [hospitalAlertSent, setHospitalAlertSent] = useState(false);
    const [autoDispatched, setAutoDispatched] = useState(false);
    const [ambLivePos, setAmbLivePos] = useState(ambulanceLocation);
    const [liveStep, setLiveStep] = useState(0);
    const liveInterval = useRef(null);

    const showAmbulanceSOS = riskScore > 50;
    const severityLabel = riskScore >= 70 ? 'CRITICAL' : riskScore > 50 ? 'HIGH' : riskScore > 30 ? 'MODERATE' : 'LOW';
    const severityColor = riskScore >= 70 ? '#DC2626' : riskScore > 50 ? '#EF4444' : riskScore > 30 ? '#F59E0B' : '#22C55E';
    const severityBadge = riskScore >= 70 ? 'badge-high' : riskScore > 50 ? 'badge-high' : riskScore > 30 ? 'badge-moderate' : 'badge-low';

    const actionLevel = riskScore >= 70 ? 'critical' : riskScore > 50 ? 'high' : riskScore > 30 ? 'moderate' : 'low';

    // Auto-dispatch when risk > 50% after verification
    useEffect(() => {
        if (isVerified && riskScore > 50 && !autoDispatched) {
            setAutoDispatched(true);
            setAmbulanceAlertSent(true);
            // Start live ambulance tracking simulation
            setLiveStep(0);
            setAmbLivePos(ambulanceRouteToPatient[0]);
            if (liveInterval.current) clearInterval(liveInterval.current);
            liveInterval.current = setInterval(() => {
                setLiveStep(prev => {
                    const next = prev + 1;
                    if (next < ambulanceRouteToPatient.length) {
                        setAmbLivePos(ambulanceRouteToPatient[next]);
                        return next;
                    } else {
                        clearInterval(liveInterval.current);
                        return prev;
                    }
                });
            }, 2000);
        }
        return () => { if (liveInterval.current) clearInterval(liveInterval.current); };
    }, [isVerified, riskScore]);

    const handleVerify = () => {
        if (pinInput === CORRECT_PIN) {
            setIsVerified(true);
            setPinError(false);
        } else {
            setPinError(true);
        }
    };

    const handleHospitalSOS = () => {
        setHospitalAlertSent(true);
    };

    const resetState = () => {
        setAutoDispatched(false);
        setAmbulanceAlertSent(false);
        setHospitalAlertSent(false);
        setAmbLivePos(ambulanceLocation);
        setLiveStep(0);
        if (liveInterval.current) clearInterval(liveInterval.current);
    };

    return (
        <div className="user-dashboard">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Emergency SOS Dashboard</h2>
                    <p>AI-powered emergency response — zero human intervention required</p>
                </div>

                {/* ═══════════════ VERIFICATION GATE ═══════════════ */}
                {!isVerified ? (
                    <div className="verification-gate animate-scaleIn delay-1">
                        <div className="card verification-card">
                            <div className="verify-icon-ring">
                                <Lock size={40} />
                            </div>
                            <h3>Identity Verification Required</h3>
                            <p>
                                Enter your 4-digit verification PIN to access your emergency dashboard
                                and risk analysis results.
                            </p>
                            <div className="pin-input-group">
                                <input
                                    type="password"
                                    maxLength={4}
                                    value={pinInput}
                                    onChange={(e) => {
                                        setPinInput(e.target.value.replace(/\D/g, ''));
                                        setPinError(false);
                                    }}
                                    onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                                    placeholder="● ● ● ●"
                                    className={`pin-input ${pinError ? 'error' : ''}`}
                                    autoFocus
                                />
                                <button className="btn btn-primary" onClick={handleVerify}>
                                    <Unlock size={18} />
                                    Verify & Access
                                </button>
                            </div>
                            {pinError && (
                                <div className="pin-error animate-fadeIn">
                                    <AlertTriangle size={14} /> Incorrect PIN. Please try again.
                                </div>
                            )}
                            <div className="verify-hint">
                                <Info size={14} />
                                <span>Demo PIN: <strong>1234</strong></span>
                            </div>
                        </div>

                        {/* Even before verification, show Hospital SOS */}
                        <div className="sos-grid single" style={{ marginTop: 'var(--space-xl)' }}>
                            <div className="sos-card hospital animate-fadeInUp delay-2">
                                <div className="sos-icon-ring">
                                    <Hospital size={40} />
                                </div>
                                <h3>🏥 SOS Nearby Hospitals</h3>
                                <p>
                                    You can alert nearby hospitals without verification.
                                    Hospital HQ can dispatch an ambulance on your behalf.
                                </p>
                                <button
                                    className="sos-btn primary"
                                    onClick={handleHospitalSOS}
                                    disabled={hospitalAlertSent}
                                >
                                    {hospitalAlertSent ? (
                                        <><CheckCircle size={22} /> Alert Sent</>
                                    ) : (
                                        <><Hospital size={22} /> Alert Nearby Hospitals</>
                                    )}
                                </button>
                            </div>
                        </div>

                        {hospitalAlertSent && (
                            <div className="alert-confirmation animate-scaleIn">
                                <div className="alert-status-card pending">
                                    <div className="alert-status-icon">
                                        <Hospital size={28} />
                                    </div>
                                    <div className="alert-status-body">
                                        <h4>🏥 Hospital Alert Sent</h4>
                                        <p>
                                            Your alert has been sent to nearby hospital headquarters.
                                            They will dispatch an ambulance if required.
                                        </p>
                                        <div className="alert-status-meta">
                                            <span><Clock size={13} /> Avg. response: ~5 min</span>
                                            <span><MapPin size={13} /> 3 hospitals notified</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    /* ═══════════════ VERIFIED DASHBOARD ═══════════════ */
                    <>
                        {/* ─── Action Banner ─── */}
                        <div className={`action-card action-${actionLevel === 'critical' || actionLevel === 'high' ? 'red' : actionLevel === 'moderate' ? 'amber' : 'green'} animate-scaleIn delay-1`}>
                            <div className="action-card-icon">
                                {actionLevel === 'critical' || actionLevel === 'high'
                                    ? <Siren size={36} />
                                    : actionLevel === 'moderate'
                                        ? <Hospital size={36} />
                                        : <Home size={36} />
                                }
                            </div>
                            <div className="action-card-body">
                                <span className={`badge ${severityBadge}`}>
                                    <AlertTriangle size={13} />
                                    {severityLabel} PRIORITY
                                </span>
                                <h3>
                                    {actionLevel === 'critical' ? 'Ambulance Auto-Dispatched!' :
                                        actionLevel === 'high' ? 'Ambulance Auto-Dispatched!' :
                                            actionLevel === 'moderate' ? 'Visit Nearest Hospital' :
                                                'Home Monitoring Suggested'}
                                </h3>
                                <p>
                                    {riskScore > 50
                                        ? 'Risk above 50% — nearest ambulance has been automatically dispatched to your location. Live tracking is active.'
                                        : riskScore > 30
                                            ? 'Risk is elevated. Please visit the nearest hospital within 1 hour.'
                                            : 'Risk is manageable. Continue monitoring vitals at home.'}
                                </p>
                            </div>
                            {riskScore <= 50 && (
                                <div className="action-card-actions">
                                    <a href="tel:112" className="btn btn-danger btn-lg">
                                        <Phone size={18} />
                                        Call 112
                                    </a>
                                </div>
                            )}
                        </div>

                        {/* ─── Risk Overview (now visible after verification) ─── */}
                        <div className="card risk-overview-card animate-scaleIn delay-2">
                            <div className="card-header" style={{ justifyContent: 'center' }}>
                                <div className={`card-icon ${riskScore > 50 ? 'red' : riskScore > 30 ? 'amber' : 'green'}`}>
                                    <Eye size={20} />
                                </div>
                                <h4>Your Risk Analysis</h4>
                            </div>
                            <div className="risk-circle-wrapper">
                                <svg viewBox="0 0 180 180" style={{ width: '100%', height: '100%' }}>
                                    <circle cx="90" cy="90" r="78" fill="none" stroke="#F1F5F9" strokeWidth="12" />
                                    <circle
                                        cx="90" cy="90" r="78"
                                        fill="none" stroke={severityColor} strokeWidth="12"
                                        strokeDasharray={`${(riskScore / 100) * 490} 490`}
                                        strokeLinecap="round"
                                        transform="rotate(-90 90 90)"
                                        style={{ transition: 'stroke-dasharray 0.8s ease, stroke 0.5s ease' }}
                                    />
                                </svg>
                                <div className="risk-circle-value">
                                    <span className="risk-score-big" style={{ color: severityColor }}>
                                        {riskScore}
                                    </span>
                                    <span className="risk-score-label">Risk Score</span>
                                </div>
                            </div>
                            <span className={`badge ${severityBadge}`}>
                                <AlertTriangle size={13} />
                                {severityLabel} RISK
                            </span>
                            {/* Demo slider */}
                            <div className="risk-toggle">
                                <label>Demo Risk:</label>
                                <input
                                    type="range" min="5" max="100"
                                    value={riskScore}
                                    onChange={(e) => {
                                        setRiskScore(Number(e.target.value));
                                        resetState();
                                    }}
                                />
                                <span className="risk-val">{riskScore}%</span>
                            </div>
                        </div>

                        {/* ─── Auto-Dispatch + Live Location (risk > 50%) ─── */}
                        {riskScore > 50 && (
                            <div className="auto-dispatch-section animate-fadeInUp delay-3">
                                {/* Dispatch Confirmation */}
                                <div className="alert-confirmation">
                                    <div className="alert-status-card success">
                                        <div className="alert-status-icon">
                                            <CheckCircle size={28} />
                                        </div>
                                        <div className="alert-status-body">
                                            <h4>🚑 Ambulance Auto-Dispatched</h4>
                                            <p>
                                                Risk above 50% detected — the nearest ambulance has been
                                                <strong> automatically dispatched</strong> from its location to you.
                                                No phone calls, no delays. Live tracking is active below.
                                            </p>
                                            <div className="alert-status-meta">
                                                <span><Clock size={13} /> ETA: ~6 min</span>
                                                <span><MapPin size={13} /> Ambulance: 1.2 km away</span>
                                                <span><ShieldCheck size={13} /> Risk: {riskScore}%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Live Location Map */}
                                <div className="emergency-grid">
                                    <div className="card hospital-panel animate-fadeInUp delay-4">
                                        <div className="card-header">
                                            <div className="card-icon blue"><Hospital size={20} /></div>
                                            <h4>Nearby Hospitals</h4>
                                        </div>
                                        <div className="hospital-list">
                                            {nearbyHospitals.map((h, i) => (
                                                <div key={i} className="hospital-item">
                                                    <div className="hospital-info">
                                                        <h5>{h.name}</h5>
                                                        <div className="hospital-meta">
                                                            <span><MapPin size={13} /> {h.distance}</span>
                                                            <span><BedDouble size={13} /> {h.icu} ICU beds</span>
                                                            <span><Clock size={13} /> ETA: {h.eta}</span>
                                                        </div>
                                                    </div>
                                                    <div className={`hospital-priority ${i === 0 ? 'primary' : ''}`}>
                                                        {i === 0 ? 'Recommended' : `Option ${i + 1}`}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="card map-card animate-fadeInUp delay-5">
                                        <div className="card-header">
                                            <div className="card-icon teal"><Navigation size={20} /></div>
                                            <h4>Live Ambulance Tracking</h4>
                                            <div className="live-badge">
                                                <span className="live-dot"></span> LIVE
                                            </div>
                                        </div>
                                        <div className="map-container">
                                            <MapContainer
                                                center={userLocation}
                                                zoom={14}
                                                scrollWheelZoom={false}
                                                style={{ height: '100%', width: '100%', borderRadius: '10px' }}
                                            >
                                                <TileLayer
                                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                                    attribution='&copy; OpenStreetMap'
                                                />
                                                {/* Patient marker */}
                                                <Marker position={userLocation}>
                                                    <Popup>📍 Your Location</Popup>
                                                </Marker>
                                                {/* Hospital markers */}
                                                {nearbyHospitals.map((h, i) => (
                                                    <Marker key={i} position={[h.lat, h.lng]}>
                                                        <Popup>🏥 {h.name}<br />ICU: {h.icu} beds<br />ETA: {h.eta}</Popup>
                                                    </Marker>
                                                ))}
                                                {/* Ambulance live position */}
                                                <Circle
                                                    center={ambLivePos}
                                                    radius={120}
                                                    pathOptions={{
                                                        color: '#EF4444',
                                                        fillColor: '#EF4444',
                                                        fillOpacity: 0.3
                                                    }}
                                                />
                                                <Marker position={ambLivePos}>
                                                    <Popup>🚑 Ambulance (Live)</Popup>
                                                </Marker>
                                                {/* Route: ambulance → patient */}
                                                <Polyline
                                                    positions={ambulanceRouteToPatient}
                                                    color="#EF4444"
                                                    weight={4}
                                                    dashArray="8 6"
                                                />
                                                {/* Route: patient → hospital */}
                                                <Polyline
                                                    positions={patientToHospitalRoute}
                                                    color="#0D9488"
                                                    weight={4}
                                                    dashArray="8 6"
                                                />
                                            </MapContainer>
                                        </div>
                                        <div className="map-footer">
                                            <div className="map-stat">
                                                <Clock size={15} />
                                                <span>Ambulance ETA: <strong>~6 min</strong></span>
                                            </div>
                                            <div className="map-stat">
                                                <Navigation size={15} />
                                                <span>Distance: <strong>1.2 km</strong></span>
                                            </div>
                                            <div className="map-stat">
                                                <Hospital size={15} />
                                                <span>Hospital ETA: <strong>~8 min</strong></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── SOS Hospital (always available) ─── */}
                        {riskScore <= 50 && (
                            <div className="sos-grid single animate-fadeInUp delay-3">
                                <div className="sos-card hospital">
                                    <div className="sos-icon-ring">
                                        <Hospital size={40} />
                                    </div>
                                    <h3>🏥 SOS Nearby Hospitals</h3>
                                    <p>
                                        Alert nearby hospitals about your condition. The hospital
                                        headquarters can dispatch an ambulance on your behalf.
                                    </p>
                                    <button
                                        className="sos-btn primary"
                                        onClick={handleHospitalSOS}
                                        disabled={hospitalAlertSent}
                                    >
                                        {hospitalAlertSent ? (
                                            <><CheckCircle size={22} /> Alert Sent</>
                                        ) : (
                                            <><Hospital size={22} /> Alert Nearby Hospitals</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {hospitalAlertSent && riskScore <= 50 && (
                            <div className="alert-confirmation animate-scaleIn">
                                <div className="alert-status-card pending">
                                    <div className="alert-status-icon">
                                        <Hospital size={28} />
                                    </div>
                                    <div className="alert-status-body">
                                        <h4>🏥 Hospital Alert Sent</h4>
                                        <p>
                                            Your alert has been sent to nearby hospital headquarters.
                                            They will dispatch an ambulance if needed.
                                        </p>
                                        <div className="alert-status-meta">
                                            <span><Clock size={13} /> Avg. response: ~5 min</span>
                                            <span><MapPin size={13} /> 3 hospitals notified</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── Info Banner ─── */}
                        <div className="info-banner animate-fadeIn delay-6">
                            <Info size={22} style={{ flexShrink: 0, color: 'var(--color-primary)' }} />
                            <p>
                                <strong>Zero human intervention:</strong> When risk exceeds 50%, the system
                                automatically dispatches the nearest ambulance to your location with live tracking —
                                no phone calls, no booking through headquarters needed.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
