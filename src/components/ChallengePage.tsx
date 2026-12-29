import { useEffect, useMemo, useState } from 'react';
import { CHALLENGE_CONFIG } from '../config/site';
import { ChallengeSignup } from './ChallengeSignup';

function useCountdown(targetMs: number) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return useMemo(() => {
    const diff = Math.max(0, targetMs - nowMs);
    return {
      started: diff <= 0,
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor(diff / 3_600_000) % 24,
      minutes: Math.floor(diff / 60_000) % 60,
      seconds: Math.floor(diff / 1_000) % 60,
    };
  }, [nowMs, targetMs]);
}

const pad = (n: number) => String(n).padStart(2, '0');

export function ChallengePage() {
  const challenge = CHALLENGE_CONFIG;
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(CHALLENGE_CONFIG.month));
  const startDate = new Date(CHALLENGE_CONFIG.startDate);
  const endDate = new Date(CHALLENGE_CONFIG.endDate);
  const monthDays = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
  const monthName = startDate.toLocaleDateString('en-US', { month: 'long' });
  const dayOfWeek = startDate.toLocaleDateString('en-US', { weekday: 'long' });
  const lastDayOfWeek = endDate.toLocaleDateString('en-US', { weekday: 'long' });
  const title = `${monthName} ${startDate.getFullYear()}`;
  const countdown = useCountdown(startDate.getTime());
  const firstDate = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  const leading = firstDate.getDay();
  const days = useMemo(() => Array.from({ length: leading + monthDays }, (_, i) => i - leading + 1), [leading, monthDays]);

  return (
    <div className="medina">
      <section className="medina-hero">
        <div className="container container--narrow">
          <img className="medina-hero__art" src="/images/moody-desert-dusk/hero-body-ready-soul-ready.jpg" alt="Body Ready, Soul Ready — 33-Day Pre-Ramadan Challenge" />
          <p className="medina-eyebrow">House of JNB · {monthLabel}</p>
          <h1>
            Body Ready,<br />
            Soul Ready
          </h1>
          <p className="medina-subhead">A 33-day pre-Ramadan challenge for women who are ready to feel good in their bodies and grounded in their faith — before the month begins.</p>
          <p className="medina-dates">
            {dayOfWeek}, {monthName} {startDate.getDate()}–{lastDayOfWeek}, {monthName} {endDate.getDate()}, {startDate.getFullYear()}
          </p>
          <div className="medina-countdown" aria-label="Countdown to the challenge start">
            <div>
              <span>{pad(countdown.days)}</span>
              <small>days</small>
            </div>
            <div>
              <span>{pad(countdown.hours)}</span>
              <small>hours</small>
            </div>
            <div>
              <span>{pad(countdown.minutes)}</span>
              <small>minutes</small>
            </div>
            <div>
              <span>{pad(countdown.seconds)}</span>
              <small>seconds</small>
            </div>
          </div>
          <p className="medina-countdown-note">{countdown.started ? 'The challenge has begun.' : 'Until the challenge begins'}</p>
          <div className="medina-cta-row">
            <a className="medina-button" href="#join">Join the Challenge</a>
            <a className="medina-button medina-button--ghost" href="#tracks">Choose Your Track</a>
          </div>
        </div>
      </section>

      <section className="medina-band">
        <div className="container container--narrow">
          <h2>What You Receive Every Morning</h2>
          <p className="medina-lede">Every morning for 33 days, you receive one short email. Inside it: one movement moment, one recipe or nutrition note, one reflection or prayer prompt, and a short du'a or grounding practice. Everything is designed for a real schedule — busy mornings, work, family, and Ramadan prep.</p>
          <div className="medina-grid">
            <div>
              <h3>Movement</h3>
              <p>A short, gentle daily practice you can do at home, without equipment. Built for consistency, not intensity.</p>
            </div>
            <div>
              <h3>Nourishment</h3>
              <p>Simple recipes, prep-ahead ideas, and protein-first guidance so you feel steady and energised — not restricted.</p>
            </div>
            <div>
              <h3>Reflection</h3>
              <p>A short prompt, verse, or du'a to return to. The goal is a calmer, more connected start to the day.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="medina-section">
        <div className="container container--narrow">
          <h2>From the Recipe Book</h2>
          <img src="/images/moody-desert-dusk/recipe-book-cover.jpg" alt="Body Ready, Soul Ready recipe book" />
          <div className="medina-recipes">
            <figure><img src="/images/moody-desert-dusk/recipe-01-overnight-date-cardamom-chia-oats.jpg" alt="Overnight Date Cardamom Chia Oats" loading="lazy" /><figcaption>Overnight Date Cardamom Chia Oats</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-02-ful-medames.jpg" alt="Prep-Ahead Ful Medames" loading="lazy" /><figcaption>Prep-Ahead Ful Medames</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-03-date-peanut-butter-power-shake.jpg" alt="Date & Peanut Butter Power Shake" loading="lazy" /><figcaption>Date & Peanut Butter Power Shake</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-04-mediterranean-egg-shakshuka.jpg" alt="Mediterranean Egg Shakshuka" loading="lazy" /><figcaption>Mediterranean Egg Shakshuka</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-05-golden-shorbat-adas.jpg" alt="Golden Shorbat Adas (Red Lentil Soup)" loading="lazy" /><figcaption>Golden Shorbat Adas (Red Lentil Soup)</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-06-shawarma-spiced-salmon-bowls.jpg" alt="Shawarma-Spiced Salmon Bowls" loading="lazy" /><figcaption>Shawarma-Spiced Salmon Bowls</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-07-vegetable-chickpea-biryani.jpg" alt="One-Pot Vegetable & Chickpea Biryani" loading="lazy" /><figcaption>One-Pot Vegetable & Chickpea Biryani</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-08-spiced-turkey-pea-keema.jpg" alt="Spiced Turkey & Pea Keema" loading="lazy" /><figcaption>Spiced Turkey & Pea Keema</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-09-baked-zaatar-white-fish.jpg" alt="Baked Za'atar White Fish & Roasted Veggies" loading="lazy" /><figcaption>Baked Za'atar White Fish & Roasted Veggies</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-10-chickpea-spinach-curry.jpg" alt="Chickpea & Spinach Curry (Chana Masala)" loading="lazy" /><figcaption>Chickpea & Spinach Curry (Chana Masala)</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-11-high-protein-chana-chaat.jpg" alt="High-Protein Chana Chaat" loading="lazy" /><figcaption>High-Protein Chana Chaat</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-12-peanut-butter-stuffed-dates.jpg" alt="Peanut Butter Stuffed Dates" loading="lazy" /><figcaption>Peanut Butter Stuffed Dates</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-13-crispy-cumin-roasted-chickpeas.jpg" alt="Crispy Cumin-Roasted Chickpeas" loading="lazy" /><figcaption>Crispy Cumin-Roasted Chickpeas</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-14-lemon-mint-electrolyte-pitcher.jpg" alt="Lemon-Mint Electrolyte Pitcher" loading="lazy" /><figcaption>Lemon-Mint Electrolyte Pitcher</figcaption></figure>
            <figure><img src="/images/moody-desert-dusk/recipe-15-warm-spiced-golden-milk.jpg" alt="Warm Spiced Golden Milk" loading="lazy" /><figcaption>Warm Spiced Golden Milk</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="medina-section">
        <div className="container container--narrow">
          <h2>Select Your Track to Get Started</h2>
          <img className="medina-trackart" src="/images/moody-desert-dusk/choose-your-track.jpg" alt="Choose your track — Track 1 vs Track 2" />
          <div className="medina-tracks">
            <article className="medina-track medina-track--one">
              <p className="medina-track-label">Track 1</p>
              <h3>The Body Track</h3>
              <p className="medina-track-desc">Movement, protein-first meals, and energy-building habits. For the woman who wants to feel strong, steady, and well in her body.</p>
              <ul>
                <li>Daily movement prompt</li>
                <li>Protein-first recipes &amp; prep notes</li>
                <li>Energy and sleep rhythm</li>
              </ul>
              <p className="medina-price">$47 <span>one-time</span></p>
              <a className="medina-button medina-button--small" href="#join">Join Track 1</a>
            </article>
            <article className="medina-track medina-track--two">
              <p className="medina-track-label">Track 2</p>
              <h3>The Soul Track</h3>
              <p className="medina-track-desc">Daily Qur'an, prayer, and reflection prompts — with the same gentle structure. For the woman who wants her heart ready too.</p>
              <ul>
                <li>Daily Qur'an &amp; reflection prompt</li>
                <li>Prayer and du'a practice</li>
                <li>Gentle spiritual rhythm</li>
              </ul>
              <p className="medina-price">$47 <span>one-time</span></p>
              <a className="medina-button medina-button--small" href="#join">Join Track 2</a>
            </article>
          </div>
          <p className="medina-note">Both tracks are included in the full challenge for $77.</p>
        </div>
      </section>

      <section className="medina-section medina-section--calendar">
        <div className="container container--narrow">
          <h2>{title} Calendar</h2>
          <p className="medina-lede">The challenge begins on {dayOfWeek}, {monthName} {startDate.getDate()} and closes on {lastDayOfWeek}, {monthName} {endDate.getDate()}. Each square is one day of the challenge.</p>
          <div className="medina-calendar" aria-label={`${title} calendar`}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="medina-calendar-head">{d}</div>
            ))}
            {days.map((day, i) => (
              <div key={i} className={day < 1 ? 'medina-day medina-day--empty' : 'medina-day'}>
                {day > 0 && <span>{day}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="medina-section medina-section--why">
        <div className="container container--narrow">
          <h2>Why It Works</h2>
          <p className="medina-lede">This is not a reset, a detox, or a 30-day overhaul. It's a promise you can keep: one small daily action, repeated until it becomes a rhythm. By the time Ramadan begins, you will not be starting from zero.</p>
          <div className="medina-grid">
            <div>
              <h3>Small by design</h3>
              <p>Each day asks for a few focused minutes. The practices fit around work, family, and prayer — not the other way around.</p>
            </div>
            <div>
              <h3>Built for real life</h3>
              <p>Recipes use familiar ingredients and simple steps. Movement is gentle and equipment-free. Reflection is short and honest.</p>
            </div>
            <div>
              <h3>A rhythm, not a rush</h3>
              <p>Thirty-three days is long enough to build a habit and short enough to stay with it. The goal is steadiness before Ramadan.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="medina-section medina-section--faq">
        <div className="container container--narrow">
          <h2>Questions, Answered</h2>
          <div className="medina-faq">
            <div>
              <h3>When does it start?</h3>
              <p>The challenge begins on {dayOfWeek}, {monthName} {startDate.getDate()} and runs through {lastDayOfWeek}, {monthName} {endDate.getDate()}.</p>
            </div>
            <div>
              <h3>How much time does it take each day?</h3>
              <p>A few focused minutes. Each morning email takes about five minutes to read, and the practices are designed to fit a busy day.</p>
            </div>
            <div>
              <h3>Can I choose one track or both?</h3>
              <p>Yes. Each track is $47, or join both for $77. Both tracks share the same daily email and calendar.</p>
            </div>
            <div>
              <h3>What if I miss a day?</h3>
              <p>Just pick up the next morning. The challenge is a rhythm, not a streak — missing a day does not mean starting over.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="medina-section medina-section--join" id="join">
        <div className="container container--narrow">
          <h2>Join the Challenge</h2>
          <p className="medina-lede">Choose your track below and enter your email to reserve your place. You'll receive your welcome email and your first morning email on {dayOfWeek}, {monthName} {startDate.getDate()}.</p>
          <ChallengeSignup />
        </div>
      </section>
    </div>
  );
}
