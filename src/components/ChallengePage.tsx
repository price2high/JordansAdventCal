import { useEffect, useMemo, useState } from 'react';
import { CHALLENGE_CONFIG } from '../config/siteConfig';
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

/**
 * Body Ready, Soul Ready — challenge landing / countdown tab.
 * Copy is verbatim from the "Landing Page Copy & Automated Welcome Emails" handoff (Dec 19, 2026), styled in the Sunset palette from Jordan's brand art (Dec 21, 2026).
 */
export function ChallengePage() {
  const targetMs = useMemo(
    () => new Date(CHALLENGE_CONFIG.startIso).getTime(),
    [],
  );
  const countdown = useCountdown(targetMs);

  const scrollToSignup = () => {
    document
      .querySelector('#join')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <main className="medina">
      <section className="medina-hero">
        <div className="container container--narrow">
          <img className="medina-hero__art" src="/images/moody-desert-dusk/hero-body-ready-soul-ready.jpg" alt="Body Ready, Soul Ready — 33-Day Pre-Ramadan Challenge" />
          <p className="medina-eyebrow">{CHALLENGE_CONFIG.eyebrow}</p>
          <h1 className="medina-title">
            Body Ready, Soul Ready:{' '}
            <span className="medina-title__sub">The Pre-Ramadan Challenge</span>
          </h1>
          <p className="medina-lede">
            Thirty-three days of clean, whole-food nutrition, intentional movement, and daily spiritual grounding—tailored to your body so you enter Ramadan strong, nourished, and energized.
          </p>
          {countdown.started ? (
            <p className="medina-begun">
              The challenge has begun — join now and start receiving your morning email.
            </p>
          ) : (
            <>
              <div
                className="countdown-grid"
                role="timer"
                aria-live="off"
                aria-label="Countdown to Day 1"
              >
                <div className="countdown-cell">
                  <span className="countdown-cell__value">{pad(countdown.days)}</span>
                  <span className="countdown-cell__unit">Days</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">{pad(countdown.hours)}</span>
                  <span className="countdown-cell__unit">Hours</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">{pad(countdown.minutes)}</span>
                  <span className="countdown-cell__unit">Minutes</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">{pad(countdown.seconds)}</span>
                  <span className="countdown-cell__unit">Seconds</span>
                </div>
              </div>
              <p className="countdown-caption">Until Day 1 · {CHALLENGE_CONFIG.startLabel}</p>
            </>
          )}
          <button type="button" className="medina-btn" onClick={scrollToSignup}>
            Choose Your Track &amp; Join Free
          </button>
          <p className="medina-micro">
            Challenge begins {CHALLENGE_CONFIG.startShort}. Free daily emails delivered every morning.
          </p>
        </div>
      </section>
      <section className="medina-section medina-section--why">
        <div className="container container--narrow">
          <h2 className="medina-heading">Ramadan shouldn&apos;t feel like a shock to your system.</h2>
          <p>
            Most people wait until the night before Ramadan to think about how they&apos;ll fuel their bodies. Then the sudden switch to fasting and a short eating window leads to unintended weight loss or gain, crashing energy, late-night grazing and blood-sugar rollercoasters—and for many, unwanted weight gain.
          </p>
          <p>
            <strong>Body Ready, Soul Ready is a 33-day, nutritionist-designed runway to Ramadan.</strong> You&apos;ll fuel with whole-food traditional recipes (no banned ingredients), structured dumbed-down fasting practice, and daily <em>Soul Ready</em> reminders—so you will build real metabolic resilience before the first fast begins—including guided practice fasts so your body knows exactly what to expect.
          </p>
        </div>
      </section>
      <section className="medina-section medina-section--band">
        <div className="container container--narrow">
          <h2 className="medina-heading">What You Receive Every Morning</h2>
          <ul className="medina-list">
            <li>
              <strong>Daily Soul Ready Reminder:</strong> one verse, intention, and du&apos;a to ground your morning—so your heart arrives before your plate does.
            </li>
            <li>
              <strong>Clean, Whole-Food Meal Prep:</strong> exact traditional recipes, simple ingredients, and prep-ahead guidance (no fasting from fun allowed—just smarter eating).
            </li>
            <li>
              <strong>Dual-Track Workout Regimen:</strong> strength-based training and mobility work calibrated to your chosen track and current frame.
            </li>
            <li>
              <strong>Final 10-Day Sunnah Fast Prep:</strong> optional Monday and Thursday fast practice in the last ten days—so the first fast of Ramadan feels familiar, not foreign.
            </li>
          </ul>
        </div>
      </section>
      <section className="medina-section">
        <div className="container container--narrow">
          <h2 className="medina-heading">From the Recipe Book</h2>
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
          <h2 className="medina-heading">Select Your Track to Get Started</h2>
          <img className="medina-trackart" src="/images/moody-desert-dusk/choose-your-track.jpg" alt="Choose your track — Track 1 vs Track 2" />
          <div className="medina-tracks">
            <article className="medina-track medina-track--gain">
              <p className="medina-track__label">Track 1</p>
              <h3 className="medina-track__title">Healthy Weight Gain</h3>
              <p>
                For those who tend to lose weight or muscle during Ramadan, or who have a leaner frame and want to build healthy lean mass before the fasts begin.
              </p>
            </article>
            <article className="medina-track medina-track--loss">
              <p className="medina-track__label">Track 2</p>
              <h3 className="medina-track__title">Healthy Weight Loss</h3>
              <p>
                For those who tend to gain weight or feel sluggish during Ramadan, or who want to use the fasting month to build healthy momentum and lose a few pounds the right way.
              </p>
            </article>
          </div>
        </div>
      </section>
      <div className="medina-helper">
        <p>
          <strong>Leaner frame, smaller appetite, or already underweight?</strong> Choose Track 1 — you&apos;ll get a protein-forward, calorie-sufficient plan designed to protect muscle and healthy weight during fasting.
        </p>
        <p>
          <strong>Broader frame, bigger appetite, or carrying a few extra pounds?</strong> Choose Track 2 — you&apos;ll get a fiber-forward, portion-aware plan designed to steady energy and support healthy fat loss.
        </p>
        <p>
          <strong>Athletic build or already training?</strong> Either track works — choose based on your fasting goal, then follow the strength-based workout guidance for your frame.
        </p>
      </div>
      <ChallengeSignup />
      <p className="medina-hashtag">{CHALLENGE_CONFIG.hashtag}</p>
      <p className="medina-disclaimer">
        <strong>Educational &amp; Wellness Notice:</strong> Body Ready, Soul Ready is a wellness and education program, not medical advice. If you are pregnant, breastfeeding, managing a medical condition, or taking medication, please consult your healthcare provider before changing your diet or exercise routine. If you have an eating disorder or a history of one, please seek support from a qualified professional and choose the approach that best supports your recovery.
      </p>
    </main>
  );
}
