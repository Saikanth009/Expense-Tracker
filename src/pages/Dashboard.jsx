import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import {
    LogOut, LayoutDashboard, Wallet, PieChart, Settings,
    TrendingUp, TrendingDown, Activity, AlertCircle, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

const mockChartData = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Feb', income: 4200, expense: 1398 },
    { name: 'Mar', income: 4100, expense: 3800 },
    { name: 'Apr', income: 4500, expense: 2908 },
    { name: 'May', income: 4800, expense: 2800 },
    { name: 'Jun', income: 5100, expense: 3400 },
    { name: 'Jul', income: 5400, expense: 3200 },
];

const mockTransactions = [
    { id: 1, to: 'Spotify', date: 'Today, 2:45 PM', amount: -9.99, type: 'expense' },
    { id: 2, to: 'Freelance Design', date: 'Yesterday', amount: 850.00, type: 'income' },
    { id: 3, to: 'Whole Foods', date: 'Yesterday', amount: -64.20, type: 'expense' },
    { id: 4, to: 'Netflix', date: 'Jul 15', amount: -14.99, type: 'expense' },
];

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-color)', overflow: 'hidden' }}>
            {/* Sidebar */}
            <aside style={{ width: '260px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--surface-dark)' }}>
                <div style={{ padding: '2rem 1.5rem', fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: '700' }}>
                    TRACK<span style={{ color: 'var(--accent-neon)' }}>.R</span>
                </div>

                <nav style={{ flex: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div className="neo-box" style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--accent-primary)', color: '#000', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', cursor: 'pointer' }}>
                        <LayoutDashboard size={20} /> Overview
                    </div>
                    <div style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} className="nav-item">
                        <Wallet size={20} /> Transactions
                    </div>
                    <div style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} className="nav-item">
                        <PieChart size={20} /> Analytics
                    </div>
                    <div style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} className="nav-item">
                        <Settings size={20} /> Settings
                    </div>
                </nav>

                <div style={{ padding: '2rem 1rem' }}>
                    <button
                        onClick={() => navigate('/')}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem 1rem', background: 'transparent', border: 'none', color: 'var(--accent-danger)', fontWeight: '600', cursor: 'pointer', fontSize: '1rem' }}
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem 3rem', overflowY: 'auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Welcome back, Alex.</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Here is what's happening with your money today.</p>
                    </div>
                    <div className="neo-box" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-neon)' }}></div>
                        Live Sync: Active
                    </div>
                </header>

                {/* KPI Cards */}
                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div className="neo-box" style={{ padding: '1.5rem' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Balance</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>$12,450.00</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-success)', fontSize: '0.875rem' }}>
                            <TrendingUp size={16} /> +2.4% this month
                        </div>
                    </div>

                    <div className="neo-box" style={{ padding: '1.5rem' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Monthly Income</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>$5,400.00</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            Consistency is key.
                        </div>
                    </div>

                    <div className="neo-box" style={{ padding: '1.5rem' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Monthly Expenses</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>$3,200.00</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-danger)', fontSize: '0.875rem' }}>
                            <TrendingDown size={16} /> -4.1% from last month
                        </div>
                    </div>

                    <div className="neo-box" style={{ padding: '1.5rem', backgroundColor: 'var(--accent-neon)', color: '#000' }}>
                        <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Savings Rate</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>40.7%</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'rgba(0,0,0,0.8)', fontSize: '0.875rem', fontWeight: '600' }}>
                            <Activity size={16} /> Elite saver!
                        </div>
                    </div>
                </section>

                {/* Middle Section: Chart and Smart Insights */}
                <section style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                    {/* Data Visualization */}
                    <div className="neo-box" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.25rem' }}>Cashflow Overview</h2>
                            <select className="neo-input" style={{ width: 'auto', padding: '0.5rem' }}>
                                <option>Last 7 Months</option>
                                <option>This Year</option>
                            </select>
                        </div>
                        <div style={{ width: '100%', height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--accent-danger)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--accent-danger)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                                    <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--surface-dark)', border: '1px solid var(--border-color)', borderRadius: '4px' }}
                                        itemStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Area type="monotone" dataKey="income" stroke="var(--accent-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                                    <Area type="monotone" dataKey="expense" stroke="var(--accent-danger)" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Smart Insights (Unique Feature) */}
                    <div className="neo-box" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <AlertCircle size={20} color="var(--accent-warning)" /> Smart Insights
                        </h2>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderLeft: '4px solid var(--accent-primary)', borderRadius: '0 4px 4px 0' }}>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>You've spent 20% less on dining out this month compared to June. Keep it up! 🍔📉</p>
                            </div>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--accent-danger)', borderRadius: '0 4px 4px 0' }}>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Subscription alert: You have 4 active digital subscriptions costing you $56/mo. Review them?</p>
                            </div>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(204, 255, 0, 0.1)', borderLeft: '4px solid var(--accent-neon)', borderRadius: '0 4px 4px 0' }}>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Your current trajectory indicates you'll hit your $15k savings goal by October!</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bottom Section: Transactions & Budgets */}
                <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

                    {/* Recent Transactions */}
                    <div className="neo-box" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.25rem' }}>Recent Transactions</h2>
                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline' }}>View All</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {mockTransactions.map(tx => (
                                <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--surface-light)', borderRadius: '4px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-dark)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: tx.type === 'income' ? 'var(--accent-success)' : 'var(--text-main)' }}>
                                            {tx.type === 'income' ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{tx.to}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.date}</div>
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: '700', fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>
                                        {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Budget Limits */}
                    <div className="neo-box" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Budget Limits</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                    <span style={{ fontWeight: '600' }}>Groceries</span>
                                    <span>$240 / $400</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: '60%', height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                    <span style={{ fontWeight: '600' }}>Entertainment</span>
                                    <span>$180 / $200</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: '90%', height: '100%', backgroundColor: 'var(--accent-warning)' }}></div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                    <span style={{ fontWeight: '600' }}>Shopping</span>
                                    <span style={{ color: 'var(--accent-danger)' }}>$320 / $300 (Over)</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--accent-danger)' }}></div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                    <span style={{ fontWeight: '600' }}>Utilities</span>
                                    <span>$150 / $250</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: '60%', height: '100%', backgroundColor: 'var(--accent-success)' }}></div>
                                </div>
                            </div>

                        </div>
                    </div>

                </section>
            </main>
        </div>
    );
}
