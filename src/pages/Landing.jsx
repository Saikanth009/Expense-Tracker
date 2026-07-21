import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, LineChart } from 'lucide-react';

export default function Landing() {
    return (
        <div className="landing-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 5%', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-1px' }}>
                    TRACK<span style={{ color: 'var(--accent-neon)' }}>.R</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/login" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: '600', padding: '0.5rem 1rem' }}>Login</Link>
                    <Link to="/signup" className="neo-button" style={{ padding: '0.5rem 1.5rem' }}>Sign Up</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{ padding: '6rem 5%', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ display: 'inline-block', padding: '0.5rem 1rem', border: '1px solid var(--accent-neon)', color: 'var(--accent-neon)', borderRadius: '999px', fontSize: '0.875rem', fontWeight: '600', marginBottom: '2rem', backgroundColor: 'rgba(204, 255, 0, 0.05)' }}>
                    V1.0 is now live 🚀
                </div>
                <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', lineHeight: '1', marginBottom: '1.5rem', maxWidth: '800px', marginInline: 'auto' }}>
                    Control your money with <span style={{ color: 'var(--accent-primary)', textShadow: '4px 4px 0px rgba(59, 130, 246, 0.3)' }}>retro flair.</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
                    Ditch the boring spreadsheets. A sleek, fast, and insight-driven dashboard that makes personal finance actually fun.
                </p>
                <Link to="/signup" className="neo-button" style={{ fontSize: '1.125rem', padding: '1rem 2rem', gap: '0.5rem' }}>
                    Get Started <ArrowRight size={20} />
                </Link>
            </section>

            {/* The Gap Section */}
            <section style={{ padding: '5rem 5%', backgroundColor: 'var(--surface-dark)', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why we built Track.r</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
                            Most finance apps are cluttered and overcomplicated. We focus on the <span style={{ color: 'var(--accent-neon)', fontWeight: 'bold' }}>signal</span>, not the noise. Here's how we bridge the gap.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div className="neo-box" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--accent-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: '#000' }}>
                                <Zap size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Lightning Fast</h3>
                            <p style={{ color: 'var(--text-muted)' }}>No loading spinners. Instantly log your expenses and see your balance update in real-time.</p>
                        </div>

                        <div className="neo-box" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--accent-neon)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: '#000' }}>
                                <LineChart size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Clear Analytics</h3>
                            <p style={{ color: 'var(--text-muted)' }}>We turn your data into beautiful, easy-to-read charts so you know exactly where your money goes.</p>
                        </div>

                        <div className="neo-box" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--accent-warning)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: '#000' }}>
                                <Shield size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Total Privacy</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Your data stays yours. We don't sell your transaction history to third parties. Ever.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ padding: '2rem 5%', textAlign: 'center', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <p>&copy; 2024 Track.r — Retro Minimalist Expense Tracker</p>
            </footer>
        </div>
    );
}
