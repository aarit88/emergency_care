import React from 'react';
import {
    Chart as ChartJS,
    ArcElement, CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Pie, Bar, Doughnut } from 'react-chartjs-2';
import {
    Users, AlertTriangle, Clock, BedDouble, TrendingUp,
    Shield, Lock, Eye, Brain, MapPin, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import './Admin.css';

ChartJS.register(
    ArcElement, CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Tooltip, Legend, Filler
);

// ─── METRICS DATA ───
const metrics = [
    { label: 'Total Cases', value: '12,847', change: '+12%', up: true, icon: Users, color: 'teal' },
    { label: 'High Risk Cases', value: '2,341', change: '+8%', up: true, icon: AlertTriangle, color: 'red' },
    { label: 'Avg Response Time', value: '11.2 min', change: '-18%', up: false, icon: Clock, color: 'blue' },
    { label: 'ICU Occupancy', value: '78%', change: '+3%', up: true, icon: BedDouble, color: 'amber' },
];

// ─── CHART DATA ───
const trendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
            label: 'Emergency Cases',
            data: [145, 132, 168, 184, 157, 198, 176],
            borderColor: '#0D9488',
            backgroundColor: 'rgba(13,148,136,0.08)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#0D9488',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            borderWidth: 2.5,
        },
        {
            label: 'High Risk',
            data: [28, 31, 42, 38, 35, 48, 41],
            borderColor: '#EF4444',
            backgroundColor: 'rgba(239,68,68,0.06)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#EF4444',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            borderWidth: 2,
        }
    ],
};
const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' },
        },
    },
    scales: {
        y: { grid: { color: '#F1F5F9' }, ticks: { font: { family: 'Inter', size: 12 }, color: '#94A3B8' } },
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#64748B' } },
    },
};

const severityData = {
    labels: ['Low Risk', 'Moderate Risk', 'High Risk', 'Critical'],
    datasets: [{
        data: [42, 28, 18, 12],
        backgroundColor: ['#22C55E', '#F59E0B', '#EF4444', '#991B1B'],
        borderWidth: 0,
        hoverOffset: 8,
    }],
};
const severityOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle', padding: 16 },
        },
    },
};

const ageData = {
    labels: ['0-18', '19-30', '31-45', '46-60', '61-75', '75+'],
    datasets: [{
        label: 'Cases',
        data: [820, 1540, 2890, 3420, 2650, 1527],
        backgroundColor: '#0D9488',
        borderRadius: 6,
        barThickness: 32,
    }],
};
const ageOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
        y: { grid: { color: '#F1F5F9' }, ticks: { font: { family: 'Inter', size: 12 }, color: '#94A3B8' } },
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#64748B' } },
    },
};

const routingData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
        {
            label: 'Before AI',
            data: [18.5, 19.2, 17.8, 20.1, 18.9, 19.5],
            backgroundColor: '#CBD5E1',
            borderRadius: 6,
            barThickness: 20,
        },
        {
            label: 'After AI',
            data: [12.3, 11.8, 11.2, 12.5, 10.9, 11.4],
            backgroundColor: '#0D9488',
            borderRadius: 6,
            barThickness: 20,
        },
    ],
};
const routingOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'rect', padding: 16 },
        },
    },
    scales: {
        y: {
            grid: { color: '#F1F5F9' },
            ticks: { font: { family: 'Inter', size: 12 }, color: '#94A3B8', callback: v => v + ' min' },
        },
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#64748B' } },
    },
};

// ─── HEATMAP GRID DATA ───
const heatmapRows = ['North', 'South', 'East', 'West', 'Central'];
const heatmapCols = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const heatmapValues = [
    [12, 18, 22, 15, 28, 35, 30],
    [8, 14, 10, 20, 16, 22, 18],
    [25, 30, 28, 35, 40, 45, 38],
    [6, 10, 8, 12, 9, 15, 11],
    [32, 38, 42, 36, 48, 55, 50],
];

function getHeatColor(val) {
    if (val >= 40) return '#DC2626';
    if (val >= 30) return '#EF4444';
    if (val >= 20) return '#F59E0B';
    if (val >= 10) return '#FCD34D';
    return '#BBF7D0';
}

const privacyBadges = [
    { icon: Lock, title: 'Encrypted Data', desc: 'AES-256 + TLS encryption' },
    { icon: Shield, title: 'Privacy Preserved', desc: 'Federated learning architecture' },
    { icon: Eye, title: 'No Diagnosis Claim', desc: 'Decision support only' },
    { icon: Brain, title: 'AI Transparency', desc: 'Confidence intervals provided' },
];

export default function Admin() {
    return (
        <div className="admin-page">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Population Analytics Dashboard</h2>
                    <p>Aggregated, anonymized public health intelligence and operational metrics</p>
                </div>

                {/* ─── Metric Cards ─── */}
                <div className="grid-4 metrics-row">
                    {metrics.map((m, i) => (
                        <div key={i} className={`metric-card animate-fadeInUp delay-${i + 1}`}>
                            <div className={`card-icon ${m.color}`}>
                                <m.icon size={20} />
                            </div>
                            <div className="metric-value" style={{ color: `var(--color-${m.color === 'amber' ? 'moderate' : m.color === 'blue' ? 'accent' : m.color})` }}>
                                {m.value}
                            </div>
                            <div className="metric-label">{m.label}</div>
                            <div className={`metric-change ${m.up ? 'up' : 'down'}`}>
                                {m.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                {m.change} vs last month
                            </div>
                        </div>
                    ))}
                </div>

                {/* ─── Charts Grid ─── */}
                <div className="charts-grid">
                    {/* Daily Trends */}
                    <div className="card chart-card chart-wide animate-fadeInUp delay-2">
                        <div className="card-header">
                            <div className="card-icon teal"><TrendingUp size={20} /></div>
                            <h4>Daily Emergency Trends</h4>
                        </div>
                        <div className="chart-wrapper chart-tall">
                            <Line data={trendData} options={trendOptions} />
                        </div>
                    </div>

                    {/* Severity Distribution */}
                    <div className="card chart-card animate-fadeInUp delay-3">
                        <div className="card-header">
                            <div className="card-icon red"><AlertTriangle size={20} /></div>
                            <h4>Severity Distribution</h4>
                        </div>
                        <div className="chart-wrapper">
                            <Doughnut data={severityData} options={severityOptions} />
                        </div>
                    </div>

                    {/* Age Distribution */}
                    <div className="card chart-card animate-fadeInUp delay-3">
                        <div className="card-header">
                            <div className="card-icon blue"><Users size={20} /></div>
                            <h4>Age Distribution</h4>
                        </div>
                        <div className="chart-wrapper">
                            <Bar data={ageData} options={ageOptions} />
                        </div>
                    </div>

                    {/* Routing Efficiency */}
                    <div className="card chart-card animate-fadeInUp delay-4">
                        <div className="card-header">
                            <div className="card-icon teal"><Clock size={20} /></div>
                            <h4>Routing Efficiency</h4>
                        </div>
                        <div className="chart-wrapper">
                            <Bar data={routingData} options={routingOptions} />
                        </div>
                    </div>
                </div>

                {/* ─── Heatmap ─── */}
                <div className="card heatmap-card animate-fadeInUp delay-4">
                    <div className="card-header">
                        <div className="card-icon amber"><MapPin size={20} /></div>
                        <h4>Emergency Heatmap — Regional Risk Clustering</h4>
                    </div>
                    <div className="heatmap-grid">
                        <div className="heatmap-corner"></div>
                        {heatmapCols.map(c => (
                            <div key={c} className="heatmap-col-label">{c}</div>
                        ))}
                        {heatmapRows.map((row, ri) => (
                            <React.Fragment key={`row-${ri}`}>
                                <div className="heatmap-row-label">{row}</div>
                                {heatmapValues[ri].map((val, ci) => (
                                    <div
                                        key={`${ri}-${ci}`}
                                        className="heatmap-cell"
                                        style={{ backgroundColor: getHeatColor(val) }}
                                        title={`${row} ${heatmapCols[ci]}: ${val} cases`}
                                    >
                                        {val}
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="heatmap-legend">
                        <span>Low</span>
                        <div className="heatmap-legend-bar"></div>
                        <span>High</span>
                    </div>
                </div>

                {/* ─── Privacy & Ethics ─── */}
                <div className="privacy-section animate-fadeInUp delay-5">
                    <div className="section-header">
                        <h2>Privacy & Ethical AI</h2>
                        <p>System compliance, transparency, and data protection framework</p>
                    </div>
                    <div className="grid-4 privacy-badges">
                        {privacyBadges.map((b, i) => (
                            <div key={i} className="card privacy-badge-card">
                                <div className="card-icon teal">
                                    <b.icon size={20} />
                                </div>
                                <h4>{b.title}</h4>
                                <p>{b.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="card privacy-statement">
                        <Shield size={20} />
                        <p>
                            <strong>Federated Learning Architecture:</strong> Patient data is processed locally
                            and never centrally stored. Model updates are aggregated securely, preserving individual
                            privacy while enabling population-level insights. All data transmission uses AES-256
                            encryption with TLS 1.3 protocols. This system is designed for compliance with HIPAA,
                            GDPR, and national health data protection regulations.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
