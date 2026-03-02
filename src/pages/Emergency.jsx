import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import {
    Ambulance, Hospital, Navigation, Clock, Phone,
    BedDouble, MapPin, AlertTriangle, Home, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import './Emergency.css';

// Fix Leaflet icon issue in bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const userLocation = [12.9716, 77.5946]; // Bangalore demo

const hospitals = [
    { name: 'City General Hospital', lat: 12.9756, lng: 77.6010, distance: '2.3 km', icu: 4, eta: '8 min' },
    { name: 'National Medical Center', lat: 12.9680, lng: 77.5880, distance: '3.1 km', icu: 2, eta: '12 min' },
    { name: 'Apollo Emergency Care', lat: 12.9790, lng: 77.5990, distance: '4.5 km', icu: 7, eta: '15 min' },
];

const routeCoords = [
    userLocation,
    [12.9730, 77.5960],
    [12.9745, 77.5985],
    [12.9756, 77.6010],
];

const actionLevel = 'critical'; // critical | moderate | low

const actionConfig = {
    critical: {
        title: 'Call Ambulance Immediately',
        desc: 'Risk level is critically high. Immediate emergency transport is recommended.',
        icon: Ambulance,
        color: 'red',
        badge: 'badge-high',
    },
    moderate: {
        title: 'Visit Nearest Hospital',
        desc: 'Risk level is elevated. Please visit the nearest hospital within 1 hour.',
        icon: Hospital,
        color: 'amber',
        badge: 'badge-moderate',
    },
    low: {
        title: 'Home Monitoring Suggested',
        desc: 'Risk level is manageable. Continue monitoring vitals at home.',
        icon: Home,
        color: 'green',
        badge: 'badge-low',
    },
};

export default function Emergency() {
    const action = actionConfig[actionLevel];
    const ActionIcon = action.icon;

    return (
        <div className="emergency-page">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Emergency Recommendation</h2>
                    <p>AI-optimized action plan based on risk analysis results</p>
                </div>

                {/* ─── Action Card ─── */}
                <div className={`action-card action-${action.color} animate-scaleIn delay-1`}>
                    <div className="action-card-icon">
                        <ActionIcon size={36} />
                    </div>
                    <div className="action-card-body">
                        <span className={`badge ${action.badge}`}>
                            <AlertTriangle size={13} />
                            {actionLevel.toUpperCase()} PRIORITY
                        </span>
                        <h3>{action.title}</h3>
                        <p>{action.desc}</p>
                    </div>
                    <div className="action-card-actions">
                        <a href="tel:112" className="btn btn-danger btn-lg">
                            <Phone size={18} />
                            Call 112
                        </a>
                    </div>
                </div>

                <div className="emergency-grid">
                    {/* ─── Hospital Panel ─── */}
                    <div className="card hospital-panel animate-fadeInUp delay-2">
                        <div className="card-header">
                            <div className="card-icon blue"><Hospital size={20} /></div>
                            <h4>Recommended Hospitals</h4>
                        </div>
                        <div className="hospital-list">
                            {hospitals.map((h, i) => (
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

                    {/* ─── Map ─── */}
                    <div className="card map-card animate-fadeInUp delay-3">
                        <div className="card-header">
                            <div className="card-icon teal"><Navigation size={20} /></div>
                            <h4>Optimized Route</h4>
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
                                <Marker position={userLocation}>
                                    <Popup>Patient Location</Popup>
                                </Marker>
                                {hospitals.map((h, i) => (
                                    <Marker key={i} position={[h.lat, h.lng]}>
                                        <Popup>{h.name}<br />ICU: {h.icu} beds<br />ETA: {h.eta}</Popup>
                                    </Marker>
                                ))}
                                <Polyline positions={routeCoords} color="#0D9488" weight={4} dashArray="8 6" />
                            </MapContainer>
                        </div>
                        <div className="map-footer">
                            <div className="map-stat">
                                <Clock size={15} />
                                <span>Estimated arrival: <strong>8 min</strong></span>
                            </div>
                            <div className="map-stat">
                                <Navigation size={15} />
                                <span>Distance: <strong>2.3 km</strong></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
