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
 * Copy is verbatim from the "Landing Page Copy & Automated Welcome Emails"
 * handoff (Dec 19, 2026), styled in the Sunset palette from Jordan's brand art (Dec 21, 2026).
 */
export function ChallengePage() {
  const targetMs = useMemo(
    () => new Date(CHALLENGE_CONFIG.startIso).getTime(),
    []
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
          <p className="medina-eyebrow">{CHALLENGE_CONFIG.eyebrow}</p>
          <h1 className="medina-title">
            Body Ready, Soul Ready:{' '}
            <span className="medina-title__sub">The Pre-Ramadan Challenge</span>
          </h1>
          <p className="medina-lede">
            Thirty-three days of clean, whole-food nutrition, intentional
            movement, and daily spiritual grounding—tailored to your body so
            you enter Ramadan strong, nourished, and energized.
          </p>

          {countdown.started ? (
            <p className="medina-begun" role="status">
              The challenge has begun — check your inbox for today&apos;s
              email.
            </p>
          ) : (
            <>
              <div
                className="countdown-grid medina-countdown"
                role="timer"
                aria-live="off"
                aria-label="Countdown to Day 1 of the challenge"
              >
                <div className="countdown-cell">
                  <span className="countdown-cell__value">
                    {pad(countdown.days)}
                  </span>
                  <span className="countdown-cell__unit">Days</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">
                    {pad(countdown.hours)}
                  </span>
                  <span className="countdown-cell__unit">Hours</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">
                    {pad(countdown.minutes)}
                  </span>
                  <span className="countdown-cell__unit">Minutes</span>
                </div>
                <div className="countdown-cell">
                  <span className="countdown-cell__value">
                    {pad(countdown.seconds)}
                  </span>
                  <span className="countdown-cell__unit">Seconds</span>
                </div>
              </div>
              <p className="countdown-caption medina-caption">
                Until Day 1 · {CHALLENGE_CONFIG.startLabel}
              </p>
            </>
          )}

          <button
            type="button"
            className="medina-btn"
            onClick={scrollToSignup}
          >
            Choose Your Track &amp; Join Free
          </button>
          <p className="medina-micro">
            Challenge begins {CHALLENGE_CONFIG.startShort}. Free daily emails
            delivered every morning.
          </p>
        </div>
      </section>

      <section className="medina-section">
        <div className="container container--narrow">
          <h2 className="medina-heading">
            Ramadan shouldn&apos;t feel like a shock to your system.
          </h2>
          <p>
            Most people wait until the night before Ramadan to think about how
            they&apos;ll fuel their bodies. For some, the compressed eating
            window leads to unintended weight and muscle loss; for others,
            late-night grazing and blood-sugar spikes lead to fatigue and
            unwanted weight gain.
          </p>
          <p>
            <strong>Body Ready, Soul Ready</strong> is a 33-day,
            nutritionist-designed runway into the sacred month. With clean,
            whole-food traditional recipes (zero crash diets, zero complicated
            ingredients), structured dumbbell-and-mat workouts, and a simple
            daily <em>Soul Ready</em> reflection, you will build real metabolic
            resilience before the first fast begins—including guided practice
            fasts during our final ten days.
          </p>
        </div>
      </section>

      <section className="medina-section medina-section--band">
        <div className="container container--narrow">
          <h2 className="medina-heading">What You Receive Every Morning</h2>
          <ul className="medina-list">
            <li>
              <strong>Daily Soul Ready Reminder:</strong> A brief, grounded
              spiritual reflection to anchor your intention before the day
              begins.
            </li>
            <li>
              <strong>Clean, Whole-Food Meal Prep:</strong> Budget-friendly,
              traditional Ramadan-inspired recipes—featuring salmon, white
              fish, turkey, eggs, lentils, chickpeas, dates, and oats—adapted
              specifically to your track.
            </li>
            <li>
              <strong>Dual-Track Workout Regimen:</strong> Clear, repeatable
              strength and mobility sessions tailored to your energy needs and
              scaled safely around practice fasting days.
            </li>
            <li>
              <strong>Final 10-Day Sunnah Fast Prep:</strong> Seamless
              meal-timing, electrolyte hydration, and workout adjustments for
              your practice fast days so Day 1 of Ramadan feels natural.
            </li>
          </ul>
        </div>
      </section>

      <section className="medina-section">
        <div className="container container--narrow">
          <h2 className="medina-heading">Select Your Track to Get Started</h2>
          <div className="medina-tracks">
            <article className="medina-track medina-track--gain">
              <p className="medina-track__label">Track 1</p>
              <h3 className="medina-track__title">Healthy Weight Gain</h3>
              <p>
                For those who tend to <em>lose weight or muscle</em> during
                Ramadan. Focuses on nutrient-dense healthy fats,
                glycogen-loading carbs, liquid nutrition, and heavy strength
                training to build lean reserves without feeling overly full.
              </p>
            </article>
            <article className="medina-track medina-track--loss">
              <p className="medina-track__label">Track 2</p>
              <h3 className="medina-track__title">Healthy Weight Loss</h3>
              <p>
                For those who tend to <em>gain weight or feel sluggish</em>{' '}
                during Ramadan. Focuses on fiber-and-protein-first sequencing,
                steady blood sugar, whole-food volume, and metabolic strength
                circuits to burn fat sustainably.
              </p>
            </article>
          </div>
          <div className="medina-helper">
            <p>
              <strong>Leaner frame, fast metabolism, or fill up quickly at
              Iftar?</strong> Choose <strong>Track 1 (Healthy Gain)</strong> to
              protect your muscle and energy.
            </p>
            <p>
              <strong>Broader frame, store energy easily, or experience
              post-Iftar energy crashes?</strong> Choose{' '}
              <strong>Track 2 (Healthy Loss)</strong> to steady insulin and
              build fat-burning flexibility.
            </p>
            <p>
              <strong>Athletic build or somewhere in the middle?</strong> Pick{' '}
              <strong>Track 1</strong> if your priority is building strength
              and stamina, or <strong>Track 2</strong> if your priority is
              leaning out before Ramadan.
            </p>
          </div>
          <ChallengeSignup />
          <p className="medina-hashtag">{CHALLENGE_CONFIG.hashtag}</p>
          <p className="medina-disclaimer">
            Educational &amp; Wellness Notice: The House of JNB Body Ready,
            Soul Ready Challenge is designed for general educational and
            wellness purposes only and is not intended as medical advice,
            diagnosis, or treatment. Always consult a qualified healthcare
            provider before beginning a new nutrition, fasting, or exercise
            program.
          </p>
        </div>
      </section>
    </main>
  );
}
