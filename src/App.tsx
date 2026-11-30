import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  Check,
  Flame,
  Globe,
  ShieldCheck,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";

const days = ["M", "T", "W", "T", "F", "S", "S"];

function App() {
  const [checkedIn, setCheckedIn] = useState(false);
  const [streak, setStreak] = useState(0);
  const [total, setTotal] = useState(0);

  const handleCheckIn = () => {
    if (checkedIn) return;
    setCheckedIn(true);
    setStreak((value) => value + 1);
    setTotal((value) => value + 1);
  };

  return (
    <main className="app-shell">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">B</span>
          <span>BASE <b>STREAK</b></span>
        </a>
        <div className="nav-right">
          <span className="network"><span /> Base Network</span>
          <button className="wallet-button" disabled>
            <Wallet size={16} /> Connect Wallet
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span /> BASE COMMUNITY CHALLENGE</div>
        <h1>Show up daily.<br /><span>Build your streak.</span></h1>
        <p>
          A simple daily check-in for the Base community.
          Build consistency, track your progress, and climb the leaderboard.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={handleCheckIn} disabled={checkedIn}>
            {checkedIn ? <><Check size={18} /> Checked in today</> : <><Zap size={18} /> Daily check-in</>}
          </button>
          <span className="free-label"><ShieldCheck size={15} /> Free to participate</span>
        </div>
        <div className="hero-decoration">B</div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-top"><span>Current streak</span><Flame /></div>
          <strong>{streak} <small>days</small></strong>
          <span className="stat-note">Keep the momentum going</span>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Total check-ins</span><CalendarDays /></div>
          <strong>{total}</strong>
          <span className="stat-note">Every day counts</span>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Best streak</span><Trophy /></div>
          <strong>{streak} <small>days</small></strong>
          <span className="stat-note">Your personal record</span>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel calendar-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">YOUR ACTIVITY</span><h2>Weekly progress</h2></div>
            <CalendarDays className="heading-icon" />
          </div>
          <div className="calendar">
            {days.map((day, index) => (
              <div className="calendar-day" key={index}>
                <span>{day}</span>
                <div className={`day-circle ${checkedIn && index === 6 ? "completed" : ""}`}>
                  {checkedIn && index === 6 ? <Check size={17} /> : "—"}
                </div>
              </div>
            ))}
          </div>
          <div className="calendar-footer">
            <span><i className="legend-dot" /> Checked in</span>
            <span><i className="legend-dot empty" /> Not checked in</span>
          </div>
        </article>

        <article className="panel community-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">THE ECOSYSTEM</span><h2>Stay consistent</h2></div>
            <Activity className="heading-icon" />
          </div>
          <p>Small daily actions create lasting habits. Come back tomorrow and keep your Base streak alive.</p>
          <div className="community-link">
            <span className="community-icon"><Globe size={19} /></span>
            <div><b>Built for Base</b><small>Community-powered progress</small></div>
            <ArrowUpRight size={17} />
          </div>
        </article>
      </section>

      <footer>
        <span>BASE STREAK <span className="footer-dot">•</span> COMMUNITY PROJECT</span>
        <span>Not affiliated with Coinbase.</span>
      </footer>
    </main>
  );
}

export default App;
