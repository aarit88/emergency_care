import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User, Stethoscope, HeartPulse, MapPin, Mic, Upload,
    Activity, Thermometer, Droplets, ArrowRight
} from 'lucide-react';
import './PatientInput.css';

const conditions = [
    'Diabetes', 'Hypertension', 'Asthma', 'Heart Disease',
    'COPD', 'Stroke History', 'Kidney Disease', 'Cancer',
    'Epilepsy', 'None'
];

export default function PatientInput() {
    const navigate = useNavigate();
    const [checkedConditions, setCheckedConditions] = useState([]);

    const toggleCondition = (c) => {
        setCheckedConditions(prev =>
            prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/risk-analysis');
    };

    return (
        <div className="patient-input">
            <div className="container">
                <div className="section-header animate-fadeInUp">
                    <h2>Patient Risk Assessment</h2>
                    <p>Enter patient data for AI-powered emergency risk analysis</p>
                </div>

                <form className="input-form" onSubmit={handleSubmit}>
                    {/* Section A: Basic Info */}
                    <div className="card form-section animate-fadeInUp delay-1">
                        <div className="card-header">
                            <div className="card-icon teal"><User size={20} /></div>
                            <h3>Basic Information</h3>
                        </div>
                        <div className="form-grid-2">
                            <div className="form-group">
                                <label className="form-label">Age</label>
                                <input type="number" className="form-input" placeholder="e.g. 45" min="0" max="120" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Gender</label>
                                <select className="form-select">
                                    <option value="">Select gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Known Conditions</label>
                            <div className="checkbox-group">
                                {conditions.map(c => (
                                    <label
                                        key={c}
                                        className={`checkbox-label ${checkedConditions.includes(c) ? 'checked' : ''}`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={checkedConditions.includes(c)}
                                            onChange={() => toggleCondition(c)}
                                        />
                                        {c}
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Current Medications</label>
                            <textarea className="form-textarea" placeholder="List current medications..." rows={2}></textarea>
                        </div>
                    </div>

                    {/* Section B: Symptoms */}
                    <div className="card form-section animate-fadeInUp delay-2">
                        <div className="card-header">
                            <div className="card-icon blue"><Stethoscope size={20} /></div>
                            <h3>Symptom Input</h3>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Describe Symptoms</label>
                            <textarea
                                className="form-textarea"
                                placeholder="Describe symptoms in detail... (e.g., chest pain, difficulty breathing, dizziness)"
                                rows={4}
                            ></textarea>
                        </div>
                        <div className="input-actions">
                            <button type="button" className="btn btn-outline input-action-btn">
                                <Mic size={18} />
                                Voice Input
                            </button>
                            <button type="button" className="btn btn-outline input-action-btn">
                                <Upload size={18} />
                                Upload Image
                            </button>
                        </div>
                    </div>

                    {/* Section C: Vitals */}
                    <div className="card form-section animate-fadeInUp delay-3">
                        <div className="card-header">
                            <div className="card-icon green"><HeartPulse size={20} /></div>
                            <h3>Vital Parameters</h3>
                        </div>
                        <div className="vitals-grid">
                            <div className="vital-input-card">
                                <div className="vital-icon"><HeartPulse size={20} /></div>
                                <label className="form-label">Heart Rate</label>
                                <input type="number" className="form-input" placeholder="bpm" />
                                <span className="vital-unit">60–100 bpm normal</span>
                            </div>
                            <div className="vital-input-card">
                                <div className="vital-icon"><Droplets size={20} /></div>
                                <label className="form-label">SpO2</label>
                                <input type="number" className="form-input" placeholder="%" />
                                <span className="vital-unit">95–100% normal</span>
                            </div>
                            <div className="vital-input-card">
                                <div className="vital-icon"><Thermometer size={20} /></div>
                                <label className="form-label">Temperature</label>
                                <input type="number" className="form-input" placeholder="°F" step="0.1" />
                                <span className="vital-unit">97–99°F normal</span>
                            </div>
                            <div className="vital-input-card">
                                <div className="vital-icon"><Activity size={20} /></div>
                                <label className="form-label">Blood Pressure</label>
                                <input type="text" className="form-input" placeholder="e.g. 120/80" />
                                <span className="vital-unit">120/80 mmHg normal</span>
                            </div>
                        </div>
                    </div>

                    {/* Section D: Location */}
                    <div className="card form-section animate-fadeInUp delay-4">
                        <div className="card-header">
                            <div className="card-icon amber"><MapPin size={20} /></div>
                            <h3>Location</h3>
                        </div>
                        <div className="form-grid-2">
                            <div className="form-group">
                                <label className="form-label">Address / Location</label>
                                <input type="text" className="form-input" placeholder="Enter location or address" />
                            </div>
                            <div className="form-group location-auto">
                                <label className="form-label">&nbsp;</label>
                                <button type="button" className="btn btn-outline">
                                    <MapPin size={16} />
                                    Auto-Detect Location
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="form-submit animate-fadeInUp delay-5">
                        <button type="submit" className="btn btn-primary btn-lg">
                            Run AI Risk Analysis
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
