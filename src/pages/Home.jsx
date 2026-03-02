import { Link } from 'react-router-dom';
import {
    ArrowRight, Phone, ShieldCheck, Brain, TrendingUp,
    Truck, Lock, BarChart3, Activity, Zap
} from 'lucide-react';
import './Home.css';

const features = [
    {
        icon: Brain,
        title: 'Multimodal AI',
        desc: 'Processes text, voice, images, and vitals simultaneously for comprehensive risk assessment.',
        color: 'teal'
    },
    {
        icon: TrendingUp,
        title: 'Early Deterioration Prediction',
        desc: 'Predicts probability of clinical deterioration within the next 2 hours using time-series models.',
        color: 'blue'
    },
    {
        icon: Truck,
        title: 'Ambulance Optimization',
        desc: 'Optimizes routing based on real-time traffic, availability, and ICU capacity data.',
        color: 'amber'
    },
    {
        icon: Lock,
        title: 'Privacy-Preserving AI',
        desc: 'Federated learning architecture ensures patient data never leaves the local environment.',
        color: 'green'
    },
    {
        icon: BarChart3,
        title: 'Population Analytics',
        desc: 'Aggregated, anonymized insights for public health surveillance and resource planning.',
        color: 'red'
    },
];

export default function Home() {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content animate-fadeInUp">
                        <div className="hero-badge">
                            <Activity size={14} />
                            <span>AI-Powered Emergency Intelligence</span>
                        </div>
                        <h1>Intelligent Emergency Risk<br />Stratification System</h1>
                        <p className="hero-tagline">
                            AI-powered predictive decision intelligence for emergency response —
                            detecting severity early, predicting deterioration, and optimizing outcomes.
                        </p>
                        <div className="hero-actions">
                            <Link to="/patient-input" className="btn btn-primary btn-lg">
                                Start Risk Assessment
                                <ArrowRight size={20} />
                            </Link>
                            <a href="tel:112" className="btn btn-danger btn-lg">
                                <Phone size={20} />
                                Emergency Call
                            </a>
                            <Link to="/admin" className="btn btn-outline btn-lg">
                                Admin Login
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual animate-fadeInUp delay-3">
                        <div className="hero-card">
                            <div className="hero-card-header">
                                <div className="pulse-dot"></div>
                                <span>Live Risk Monitor</span>
                            </div>
                            <div className="hero-card-score">
                                <span className="score-number">82</span>
                                <span className="score-max">/ 100</span>
                            </div>
                            <div className="badge badge-high">HIGH RISK</div>
                            <div className="hero-card-meta">
                                <div><Zap size={14} /> Confidence: 87%</div>
                                <div><TrendingUp size={14} /> Deterioration: 63%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header animate-fadeInUp">
                        <h2>Platform Capabilities</h2>
                        <p>Research-grade AI modules working in concert for comprehensive emergency intelligence.</p>
                    </div>
                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div key={i} className={`card feature-card animate-fadeInUp delay-${i + 1}`}>
                                <div className={`card-icon ${f.color}`}>
                                    <f.icon size={20} />
                                </div>
                                <h4>{f.title}</h4>
                                <p>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ethics Bar */}
            <section className="ethics-bar">
                <div className="container">
                    <div className="ethics-inner animate-fadeIn">
                        <ShieldCheck size={20} />
                        <p>
                            <strong>Ethical AI Commitment:</strong> This system provides risk classification
                            and decision support. It does not diagnose, prescribe, or replace medical professionals.
                            All predictions include confidence intervals and uncertainty estimates.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
