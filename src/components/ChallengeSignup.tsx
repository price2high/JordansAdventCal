import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import {
  subscribeToMailingList,
  type ChallengeTrack,
} from '../services/mailingList';

/**
 * Body Ready, Soul Ready — challenge signup form (Phase 2, Dec 22, 2026).
 * Copy verbatim from the "Landing Page Copy & Automated Welcome Emails"
 * handoff: form header, track radio options, submit label, and the
 * per-track on-screen confirmation messages. Submissions POST through
 * the shared mailingList service with source 'body-ready' and the
 * selected track, which the Mailing List Intake Apps Script writes to
 * the sheet's Track column.
 */
const CONFIRMATIONS: Record<ChallengeTrack, string> = {
  track_1_gain:
    "You're in for Track 1 (Healthy Gain). Check your inbox in the next few minutes for your Welcome Email, Week 1 pantry list, and downloadable guides. Follow along daily on Instagram with #BodyReadySoulReady.",
  track_2_loss:
    "You're in for Track 2 (Healthy Loss). Check your inbox in the next few minutes for your Welcome Email, Week 1 pantry list, and downloadable guides. Follow along daily on Instagram with #BodyReadySoulReady.",
};

export function ChallengeSignup() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<ChallengeTrack | ''>('');
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!track) {
      setStatus('error');
      setMessage('Please select your track to get started.');
      return;
    }
    setStatus('submitting');
    setMessage('');

    const result = await subscribeToMailingList({
      email,
      firstName,
      source: 'body-ready',
      track,
    });

    if (!result.ok || !result.record) {
      setStatus('error');
      setMessage(result.error ?? 'Could not complete signup.');
      return;
    }

    setStatus('success');
    setMessage(CONFIRMATIONS[track]);
  };

  if (status === 'success') {
    return (
      <div className="medina-form" id="join">
        <div className="form-message medina-confirmation" role="status">
          <p
            style={{
              margin: '0 0 0.4rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <Check size={16} aria-hidden="true" />
            <strong>You&apos;re in.</strong>
          </p>
          <p style={{ margin: 0 }}>{message}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="medina-form"
      id="join"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="medina-form__fields">
        <div className="medina-field">
          <label htmlFor="challenge-name">First Name</label>
          <input
            id="challenge-name"
            type="text"
            className="field-input medina-input"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete="given-name"
          />
        </div>
        <div className="medina-field">
          <label htmlFor="challenge-email">Email Address</label>
          <input
            id="challenge-email"
            type="email"
            required
            className="field-input medina-input"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
      </div>

      <fieldset className="medina-trackpick">
        <legend className="sr-only">Select your track (required)</legend>
        <label
          className={`medina-trackoption medina-trackoption--gain${
            track === 'track_1_gain' ? ' is-selected' : ''
          }`}
        >
          <input
            type="radio"
            name="challenge-track"
            value="track_1_gain"
            required
            checked={track === 'track_1_gain'}
            onChange={() => setTrack('track_1_gain')}
          />
          <span className="medina-trackoption__body">
            <span className="medina-trackoption__title">
              Track 1: Healthy Weight Gain
            </span>
            <span className="medina-trackoption__copy">
              For those who tend to lose weight or muscle during Ramadan.
              Focuses on nutrient-dense healthy fats, glycogen-loading
              carbs, liquid nutrition, and heavy strength training to build
              lean reserves without feeling overly full.
            </span>
          </span>
        </label>
        <label
          className={`medina-trackoption medina-trackoption--loss${
            track === 'track_2_loss' ? ' is-selected' : ''
          }`}
        >
          <input
            type="radio"
            name="challenge-track"
            value="track_2_loss"
            required
            checked={track === 'track_2_loss'}
            onChange={() => setTrack('track_2_loss')}
          />
          <span className="medina-trackoption__body">
            <span className="medina-trackoption__title">
              Track 2: Healthy Weight Loss
            </span>
            <span className="medina-trackoption__copy">
              For those who tend to gain weight or feel sluggish during
              Ramadan. Focuses on fiber-and-protein-first sequencing,
              steady blood sugar, whole-food volume, and metabolic strength
              circuits to burn fat sustainably.
            </span>
          </span>
        </label>
      </fieldset>

      <button
        type="submit"
        className="medina-btn medina-form__submit"
        disabled={status === 'submitting'}
      >
        <Mail size={15} aria-hidden="true" />
        {status === 'submitting' ? 'Sending…' : 'Send My Starter Pack'}
      </button>

      {status === 'error' && message && (
        <p className="form-message form-message--error" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
