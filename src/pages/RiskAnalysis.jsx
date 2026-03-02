import { useEffect, useRef } from 'react';
import {
    Chart as ChartJS,
    ArcElement, CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Tooltip, Legend, Filler
} from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import {
    AlertTriangle, ShieldCheck, Brain, TrendingUp, Activity,
    Clock, Zap
} from 'lucide-react';
import './RiskAnalysis.css';

ChartJS.register(
    ArcElement, CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Tooltip, Legend, Filler
);

// ─── DEMO DATA ───
const riskScore = 82;
const severity = 'HIGH';
const confidence = 87;

const factors = [
    { label: 'Chest Pain', value: 92 },
    { label: 'Low SpO2', value: 85 },
    { label: 'Breathlessness', value: 78 },
    { label: 'Age Factor', value: 65 },
    { label: 'Hypertension', value: 58 },
    { label: 'Heart Rate', value: 42 },
];

const deteriorationProb = 63;

export default function RiskAnalysis() {
    // ─── Gauge Chart ───
    const gaugeData = {
        datasets: [{
            data: [riskScore, 100 - riskScore],
            backgroundColor: ['#EF4444', '#F1F5F9'],
            borderWidth: 0,
            cutout: '78%',
            rotation: -90,
            circumference: 180,
        }],
    };
    const gaugeOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
    };

    // ─── Feature Importance Bar Chart ───
    const featureBarData = {
        labels: factors.map(f => f.label),
        datasets: [{
            label: 'Importance',
            data: factors.map(f => f.value),
            backgroundColor: factors.map(f =>
                f.value >= 80 ? '#EF4444' : f.value >= 60 ? '#F59E0B' : '#0D9488'
            ),
            borderRadius: 6,
            barThickness: 22,
        }],
    };
    const featureBarOptions = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1E293B',
                padding: 10,
                cornerRadius: 8,
                titleFont: { family: 'Inter' },
                bodyFont: { family: 'Inter' },
            },
        },
        scales: {
            x: {
                max: 100,
                grid: { color: '#F1F5F9' },
                ticks: { font: { family: 'Inter', size: 12 }, color: '#94A3B8' },
            },
            y: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 13, weight: 500 }, color: '#1E293B' },
            },
        },
    };

    // ─── Deterioration Line Chart ───
    const hours = ['Now', '+30m', '+1h', '+1.5h', '+2h'];
    const deteriorationLine = {
        labels: hours,
        datasets: [
            {
                label: 'Deterioration Probability (%)',
                data: [32, 40, 48, 55, 63],
                borderColor: '#EF4444',
                backgroundColor: 'rgba(239,68,68,0.08)',
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#EF4444',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                borderWidth: 2.5,
            },
            {
                label: 'Baseline (%)',
                data: [32, 33, 34, 35, 36],
                borderColor: '#94A3B8',
                borderDash: [6, 4],
                pointRadius: 0,
                borderWidth: 1.5,
                fill: false,
            },
        ],
    };
    const deteriorationOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' },
            },
            tooltip: { backgroundColor: '#1E293B', padding: 10, cornerRadius: 8 },
        },
        scales: {
            y: {
                min: 0, max: 100,
                grid: { color: '#F1F5F9' },
                ticks: { font: { family: 'Inter', size: 12 }, color: '#94A3B8', callback: v => v + '%' },
            },
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 12 }, color: '#64748B' },
            },
        },
    };

    const severityColor = severity === 'HIGH' ? 'red' : severity === 'MODERATE' ? 'amber' : 'green';
    const severityBadge = severity === 'HIGH' ? 'badge-high' : severity === 'MODERATE' ? 'badge-moderate' : 'badge-low';

    return (
        <div className="risk-analysis">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>AI Risk Analysis Dashboard</h2>
                    <p>Real-time predictive risk assessment with uncertainty estimation</p>
                </div>

                <div className="dashboard-grid">
                    {/* ─── Risk Score Gauge ─── */}
                    <div className="card gauge-card animate-scaleIn delay-1">
                        <div className="card-header">
                            <div className={`card-icon ${severityColor}`}><AlertTriangle size={20} /></div>
                            <h4>Risk Score</h4>
                        </div>
                        <div className="gauge-wrapper">
                            <Doughnut data={gaugeData} options={gaugeOptions} />
                            <div className="gauge-center">
                                <span className="gauge-value" style={{ color: `var(--color-${severityColor === 'amber' ? 'moderate' : severityColor})` }}>
                                    {riskScore}
                                </span>
                                <span className="gauge-label">/ 100</span>
                            </div>
                        </div>
                        <div className="gauge-footer">
                            <span className={`badge ${severityBadge}`}>
                                <AlertTriangle size={13} />
                                {severity} RISK
                            </span>
                        </div>
                    </div>

                    {/* ─── Confidence Score ─── */}
                    <div className="card confidence-card animate-scaleIn delay-2">
                        <div className="card-header">
                            <div className="card-icon teal"><ShieldCheck size={20} /></div>
                            <h4>Prediction Confidence</h4>
                        </div>
                        <div className="confidence-display">
                            <div className="confidence-value">{confidence}%</div>
                            <div className="confidence-label">Model Certainty</div>
                        </div>
                        <div className="progress-bar confidence-bar">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${confidence}%`,
                                    background: confidence >= 80
                                        ? 'linear-gradient(90deg, #0D9488, #22C55E)'
                                        : confidence >= 50
                                            ? 'linear-gradient(90deg, #F59E0B, #FB923C)'
                                            : 'linear-gradient(90deg, #EF4444, #F87171)'
                                }}
                            ></div>
                        </div>
                        <div className="confidence-meta">
                            <div className="confidence-meta-item">
                                <Zap size={14} />
                                <span>Monte Carlo Dropout: 50 iterations</span>
                            </div>
                            <div className="confidence-meta-item">
                                <Activity size={14} />
                                <span>Uncertainty σ = 0.13</span>
                            </div>
                        </div>
                    </div>

                    {/* ─── Feature Importance ─── */}
                    <div className="card feature-card animate-fadeInUp delay-3">
                        <div className="card-header">
                            <div className="card-icon blue"><Brain size={20} /></div>
                            <h4>Explainable AI — Contributing Factors</h4>
                        </div>
                        <p className="card-desc">
                            Risk increased due to the following clinical indicators:
                        </p>
                        <div className="feature-chart-wrapper">
                            <Bar data={featureBarData} options={featureBarOptions} />
                        </div>
                    </div>

                    {/* ─── Deterioration Prediction ─── */}
                    <div className="card deterioration-card animate-fadeInUp delay-4">
                        <div className="card-header">
                            <div className="card-icon red"><TrendingUp size={20} /></div>
                            <h4>Future Deterioration Prediction</h4>
                        </div>
                        <div className="deterioration-stat">
                            <Clock size={18} />
                            <span>Probability of deterioration in next 2 hours:</span>
                            <strong className="deterioration-value">{deteriorationProb}%</strong>
                        </div>
                        <div className="deterioration-chart-wrapper">
                            <Line data={deteriorationLine} options={deteriorationOptions} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
