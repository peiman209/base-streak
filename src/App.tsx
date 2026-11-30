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

function getLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function calculateStreak(dates: string[]) {
  const set = new Set(dates);
  let streak = 0;
  const cursor = new Date();

  if (!set.has(getLocalDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (set.has(getLocalDate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function calculateBestStreak(dates: string[]) {
  const sorted = [...new Set(dates)].sort();
  let best = 0;
  let current = 0;
  let previous: Date | null = null;

  for (const date of sorted) {
    const currentDate = new Date(`${date}T12:00:00`);
    if (
      previous &&
      (currentDate.getTime() - previous.getTime()) / 86400000 === 1
    ) {
      current++;
    } else {
      current = 1;
    }

    best = Math.max(best, current);
    previous = currentDate;
  }

  return best;
}

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return days.map((_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return getLocalDate(date);
  });
}

function App() {
  const [checkIns, setCheckIns] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("base-streak-checkins") || "[]");
    } catch {
      return [];
    }
  });

  const today = getLocalDate();
  const checkedIn = checkIns.includes(today);
  const streak = calculateStreak(checkIns);
  const best = calculateBestStreak(checkIns);
  const weekDates = getWeekDates();

  const handleCheckIn = () => {
    if (checkedIn) return;

    const updated = [...checkIns, today];
    setCheckIns(updated);
    localStorage.setItem("base-streak-checkins", JSON.stringify(updated));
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
          <strong>{checkIns.length}</strong>
          <span className="stat-note">Every day counts</span>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Best streak</span><Trophy /></div>
          <strong>{best} <small>days</small></strong>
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
                <div className={`day-circle ${checkIns.includes(weekDates[index]) ? "completed" : ""}`}>
                  {checkIns.includes(weekDates[index]) ? <Check size={17} /> : "—"}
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
