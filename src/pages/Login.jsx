import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login
        navigate('/dashboard');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <Link to="/" style={{ position: 'absolute', top: '2rem', left: '2rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontWeight: '500' }}>
                <ArrowLeft size={20} /> Back Home
            </Link>

            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
                <div className="neo-box" style={{ width: '100%', maxWidth: '420px', padding: '3rem 2rem', backgroundColor: 'var(--surface-dark)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Login.</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome back to your dashboard.</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.875rem' }}>Email Addess</label>
                            <input type="email" required placeholder="you@example.com" className="neo-input" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.875rem' }}>Password</label>
                            <input type="password" required placeholder="••••••••" className="neo-input" />
                        </div>

                        <button type="submit" className="neo-button" style={{ marginTop: '1rem', width: '100%' }}>
                            Enter Dashboard
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        Don't have an account? <Link to="/signup" style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: '600' }}>Sign up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
