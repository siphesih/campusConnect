// Home.jsx
import React from 'react';
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import heroBg from './business-office.jpg';

const Home = () => {
  return (
    <>
      <style jsx>{`
        /* ===== TUT Brand Colors ===== */
        :root {
          --tut-blue: #003087;
          --tut-blue-light: #0050c8;
          --tut-blue-dark: #001f5c;
          --tut-red: #c8102e;
          --tut-red-light: #e8354f;
          --tut-red-dark: #9b0c23;
          --tut-black: #111111;
          --tut-white: #ffffff;
          --tut-gray-light: #f4f6f9;
          --tut-gray: #6b7280;
          --tut-gray-dark: #374151;
        }

        /* ===== Global Resets ===== */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', Arial, Helvetica, sans-serif;
          color: var(--tut-black);
          background-color: var(--tut-white);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }

        /* ===== Hero Section ===== */
        .hero-section {
          background:
            linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
            url(${heroBg});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          color: white;
          padding: 5rem 0 4rem;
          position: relative;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 600px;
          height: 600px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 50%;
        }

        .hero-section::after {
          content: '';
          position: absolute;
          bottom: -30%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: rgba(200, 16, 46, 0.08);
          border-radius: 50%;
        }

        .hero-section h1 {
          font-size: 2.75rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 1.25rem;
          color: var(--tut-white);
        }

        .hero-section p.lead {
          font-size: 1.15rem;
          color: var(--tut-gray-white);
          max-width: 540px;
          line-height: 1.6;
        }

        .hero-badge {
          display: inline-block;
          background: var(--tut-blue);
          border: 1px solid rgba(16, 41, 200, 0.4);
          color: var(--tut-white);
          padding: 0.35rem 0.85rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          margin-bottom: 1.25rem;
          text-transform: uppercase;
        }

        .hero-illustration {
          width: 320px;
          height: 280px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 0.75rem;
        }

        .hero-illustration span {
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.85rem;
          font-weight: 500;
        }

        /* ===== Buttons ===== */
        .btn-tut-red {
          background-color: var(--tut-blue);
          color: var(--tut-white);
          border: none;
          padding: 0.7rem 2rem;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 8px;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(200, 16, 46, 0.3);
          text-decoration: none;
          display: inline-block;
        }

        .btn-tut-red:hover {
          background-color: var(--tut-red-dark);
          color: var(--tut-white);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(200, 16, 46, 0.4);
        }

        .btn-tut-outline {
          background-color: transparent;
          color: var(--tut-white);
          border: 2px solid rgba(255, 255, 255, 0.4);
          padding: 0.65rem 1.75rem;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 8px;
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-block;
        }

        .btn-tut-outline:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: var(--tut-white);
          color: var(--tut-white);
        }

        /* ===== Stats Bar ===== */
        .stats-bar {
          background-color: var(--tut-black);
          padding: 2.5rem 0;
          color: var(--tut-white);
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--tut-white);
          letter-spacing: -0.02em;
        }

        .stat-number.blue {
          color: #6ea8fe;
        }

        .stat-number.red {
          color: var(--tut-red-light);
        }

        .stat-label {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
          margin-top: 0.25rem;
          font-weight: 500;
        }

        /* ===== Features Section ===== */
        .features-section {
          padding: 5rem 0;
          background-color: var(--tut-gray-light);
        }

        .features-section .section-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--tut-black);
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }

        .features-section .section-subtitle {
          color: var(--tut-gray);
          font-size: 1.05rem;
          margin-bottom: 3rem;
        }

        .feature-card {
          background: var(--tut-white);
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 2rem 1.75rem;
          height: 100%;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--tut-blue);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0, 48, 135, 0.1);
          border-color: transparent;
        }

        .feature-card:hover::before {
          transform: scaleX(1);
        }

        .feature-icon {
          width: 52px;
          height: 52px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .feature-icon.blue {
          background-color: rgba(0, 48, 135, 0.1);
          color: var(--tut-blue);
        }

        .feature-icon.red {
          background-color: rgba(200, 16, 46, 0.1);
          color: var(--tut-red);
        }

        .feature-icon.dark {
          background-color: rgba(17, 17, 17, 0.08);
          color: var(--tut-black);
        }

        .feature-card h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--tut-black);
          margin-bottom: 0.6rem;
        }

        .feature-card p {
          font-size: 0.9rem;
          color: var(--tut-gray);
          line-height: 1.6;
          margin-bottom: 0;
        }

        /* ===== CTA Section ===== */
        .cta-section {
          padding: 5rem 0;
          background-color: var(--tut-white);
        }

        .cta-box {
          background: linear-gradient(135deg, var(--tut-black) 0%, #1a1a2e 100%);
          border-radius: 16px;
          padding: 3.5rem 3rem;
          color: var(--tut-white);
          position: relative;
          overflow: hidden;
        }

        .cta-box::before {
          content: '';
          position: absolute;
          top: -40%;
          right: -20%;
          width: 400px;
          height: 400px;
          background: rgba(0, 48, 135, 0.15);
          border-radius: 50%;
        }

        .cta-box h2 {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .cta-box p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .cta-box a:not(.btn) {
          color: var(--tut-red-light);
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s ease;
        }

        .cta-box a:not(.btn):hover {
          color: var(--tut-white);
          text-decoration: underline;
        }

        /* ===== Footer ===== */
        .footer-tut {
          background-color: var(--tut-blue-dark);
          color: rgba(255, 255, 255, 0.6);
          padding: 1.5rem 0;
          font-size: 0.85rem;
        }

        .footer-tut a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-tut a:hover {
          color: var(--tut-white);
        }

        /* ===== Responsive ===== */
        @media (max-width: 768px) {
          .hero-section {
            padding: 3.5rem 0 3rem;
            text-align: center;
          }

          .hero-section h1 {
            font-size: 2rem;
          }

          .hero-section p.lead {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-buttons {
            justify-content: center;
          }

          .cta-box {
            padding: 2.5rem 1.5rem;
            text-align: center;
          }
        }
      `}</style>

      <main>
        {/* ===== HERO SECTION ===== */}
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="hero-badge">TUT Student Portal</div>

                <h1>
                  Welcome to <span style={{color:'#e8354f'}}>CampusConnect</span>
                </h1>

                <p className="lead">
                  Your one-stop digital platform for student services at Tshwane University of Technology.
                  Access academic support, track requests, and stay connected with campus life.
                </p>

                <div className="d-flex gap-3 mt-4 flex-wrap">
                  <a href="#" className="btn btn-tut-red">Get Started</a>
                  <a href="#" className="btn btn-tut-outline">Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATS BAR ===== */}
        <section className="stats-bar">
          <div className="container">
            <div className="row g-4">
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number blue">15,000+</div>
                  <div className="stat-label">Active Students</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">200+</div>
                  <div className="stat-label">Staff Members</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number red">98%</div>
                  <div className="stat-label">Satisfaction Rate</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number blue">24/7</div>
                  <div className="stat-label">Platform Access</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FEATURES SECTION ===== */}
        <section className="features-section">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">Everything You Need</h2>
              <p className="section-subtitle">Access all student services from one unified platform</p>
            </div>
            <div className="row g-4">

              {/* Academic Support */}
              <div className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon blue">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    </svg>
                  </div>
                  <h3>Academic Support</h3>
                  <p>Request tutoring and consultation services from qualified staff members across all faculties.</p>
                </div>
              </div>

              {/* Campus Updates */}
              <div className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon red">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                      <path d="M12 9v4" />
                      <path d="M12 17h.01" />
                    </svg>
                  </div>
                  <h3>Campus Updates</h3>
                  <p>Stay informed with the latest announcements, events, and important campus notifications.</p>
                </div>
              </div>

              {/* Service Tracking */}
              <div className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon dark">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M9 12h6" />
                      <path d="M9 16h6" />
                      <path d="M9 8h6" />
                    </svg>
                  </div>
                  <h3>Service Tracking</h3>
                  <p>Monitor the status of your service requests in real-time with full transparency.</p>
                </div>
              </div>

              {/* Feedback System */}
              <div className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon blue">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    </svg>
                  </div>
                  <h3>Feedback System</h3>
                  <p>Share your experience, rate services, and help us continuously improve the platform.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ===== CTA SECTION ===== */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-box">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h2>Get Started with CampusConnect</h2>
                  <p>New to CampusConnect? <a href="#">Create an account</a> and access all student services instantly.</p>
                  <p>Already have an account? <a href="#">Sign in here</a> to continue.</p>
                </div>
                <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                  <a href="#" className="btn btn-tut-red me-2">Register Now</a>
                  <a href="#" className="btn btn-tut-outline mt-2 mt-sm-0">Sign In</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer-tut">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <span>© 2026 Tshwane University of Technology | Faculty of Information and Communication Technology</span>
            <div className="d-flex gap-3">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;