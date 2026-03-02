import { ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-left">
                    <div className="footer-badge">
                        <ShieldCheck size={16} />
                        <span>Ethical AI System</span>
                    </div>
                    <p className="footer-disclaimer">
                        This system provides risk classification and decision support — it does not replace medical professionals.
                    </p>
                </div>
                <div className="footer-right">
                    <p className="footer-copy">© 2026 IERSS — AI Emergency Intelligence Platform</p>
                </div>
            </div>
        </footer>
    );
}
