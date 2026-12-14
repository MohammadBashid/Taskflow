
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Target, TrendingUp } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <header className="landing-nav">
        <Link className="login-brand" to="/" aria-label="TaskFlow home">
          <span className="login-brand-mark" aria-hidden="true">T</span>
          <span>taskflow</span>
        </Link>
        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a className="landing-nav-signin" href="#sign-in">Sign in</a>
          <Link className="landing-nav-cta" to="/register">
            Get started <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </header>

      <main className="landing-main">
        <section id="sign-in" className="login-shell" aria-label="Sign in to TaskFlow">
          <section className="login-panel">
            <div className="login-content">
              <p className="login-eyebrow">
                <span className="login-eyebrow-dot" aria-hidden="true" />
                PICK UP WHERE YOU LEFT OFF
              </p>
              <h1>Welcome back <span aria-hidden="true">✦</span></h1>
              <p className="login-subtitle">Sign in to your TaskFlow workspace.</p>

              <form className="login-form" onSubmit={handleSubmit}>
                {error && <div className="login-error" role="alert">{error}</div>}

                <label htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <div className="login-label-row">
                  <label htmlFor="login-password">Password</label>
                  <span className="login-secure-note">Secure sign in</span>
                </div>
                <input
                  id="login-password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />

                <button className="login-submit" type="submit" disabled={loading}>
                  <span>{loading ? "Signing in..." : "Login"}</span>
                  <ArrowRight className="login-submit-arrow" size={17} aria-hidden="true" />
                </button>
              </form>

              <p className="login-register">
                New to TaskFlow? <Link to="/register">Create an account</Link>
              </p>
            </div>

            <footer className="login-footer">
              <span>© 2026 TaskFlow</span>
              <span>Make space for great work.</span>
            </footer>
          </section>

          <aside className="login-showcase" aria-label="A calmer way to manage your work">
            <div className="showcase-lines" aria-hidden="true" />
            <div className="showcase-glow showcase-glow-one" aria-hidden="true" />
            <div className="showcase-glow showcase-glow-two" aria-hidden="true" />

            <div className="showcase-content">
              <p className="showcase-kicker"><span aria-hidden="true">✳</span> YOUR NEXT CHAPTER</p>
              <h2>Make room for<br />your best work.</h2>
              <p className="showcase-copy">
                Bring your priorities into focus and turn a busy day into meaningful progress.
              </p>

              <div className="showcase-task-card" aria-hidden="true">
                <div className="showcase-card-heading">
                  <span>Today&apos;s focus</span>
                  <span className="showcase-date">3 tasks</span>
                </div>
                <div className="showcase-task">
                  <span className="showcase-check is-complete">✓</span>
                  <span className="showcase-task-copy">
                    <strong>Plan the week</strong>
                    <small>Planning · 9:00 AM</small>
                  </span>
                  <span className="showcase-task-dot" />
                </div>
                <div className="showcase-task">
                  <span className="showcase-check" />
                  <span className="showcase-task-copy">
                    <strong>Review project notes</strong>
                    <small>Deep work · 11:30 AM</small>
                  </span>
                  <span className="showcase-task-dot is-later" />
                </div>
                <div className="showcase-task">
                  <span className="showcase-check" />
                  <span className="showcase-task-copy">
                    <strong>Share an update</strong>
                    <small>Teamwork · 2:00 PM</small>
                  </span>
                  <span className="showcase-task-dot is-later" />
                </div>
                <div className="showcase-progress">
                  <span><i /></span>
                  <small>1 of 3 complete</small>
                </div>
              </div>
            </div>

            <div className="showcase-float" aria-hidden="true">
              <span>✦</span>
            </div>
            <div className="showcase-caption" aria-hidden="true">
              <span className="showcase-caption-icon">✓</span>
              <span><strong>Small steps add up</strong><small>Keep your momentum going</small></span>
            </div>
          </aside>
        </section>

        <section id="features" className="landing-features">
          <div className="landing-section-heading">
            <p className="landing-section-eyebrow">A BETTER WAY TO GET THINGS DONE</p>
            <h2>Less juggling. More meaningful progress.</h2>
            <p>TaskFlow gives your day a little more structure and a lot more breathing room.</p>
          </div>
          <div className="landing-feature-grid">
            <article className="landing-feature-card">
              <span className="landing-feature-icon feature-icon-plan">
                <CalendarDays size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3>Plan with clarity</h3>
              <p>See what matters today, organize what is next, and start with a clear head.</p>
              <span className="landing-feature-number">01</span>
            </article>
            <article className="landing-feature-card">
              <span className="landing-feature-icon feature-icon-focus">
                <Target size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3>Protect your focus</h3>
              <p>Keep your priorities visible so important work does not get lost in the noise.</p>
              <span className="landing-feature-number">02</span>
            </article>
            <article className="landing-feature-card">
              <span className="landing-feature-icon feature-icon-progress">
                <TrendingUp size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3>Notice your progress</h3>
              <p>Turn small completed steps into momentum you can feel and build on.</p>
              <span className="landing-feature-number">03</span>
            </article>
          </div>
        </section>

        <section id="how-it-works" className="landing-how">
          <div className="landing-section-heading">
            <p className="landing-section-eyebrow">SIMPLE BY DESIGN</p>
            <h2>From scattered thoughts to a steady flow.</h2>
          </div>
          <div className="landing-steps">
            <article className="landing-step">
              <span className="landing-step-number">1</span>
              <div><h3>Get it out of your head</h3><p>Capture the things you need to remember.</p></div>
            </article>
            <span className="landing-step-connector" aria-hidden="true" />
            <article className="landing-step">
              <span className="landing-step-number">2</span>
              <div><h3>Choose what matters</h3><p>Give your attention to the next right thing.</p></div>
            </article>
            <span className="landing-step-connector" aria-hidden="true" />
            <article className="landing-step">
              <span className="landing-step-number">3</span>
              <div><h3>Keep moving forward</h3><p>Make progress one manageable step at a time.</p></div>
            </article>
          </div>
        </section>

        <section className="landing-bottom-cta">
          <div>
            <p>MAKE YOUR NEXT WORKDAY FEEL LIGHTER</p>
            <h2>Ready to find your flow?</h2>
          </div>
          <Link to="/register">Create your account <ArrowRight size={17} aria-hidden="true" /></Link>
        </section>

        <footer className="landing-footer">
          <span>© 2026 TaskFlow</span>
          <a href="#sign-in">Back to sign in ↑</a>
        </footer>
      </main>
    </div>
  );
}
