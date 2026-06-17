import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const Home = () => {
  return (
    <>
      <div className="container">
        <section className="hero">
          <div className="hero-inner">
            <span className="hero-eyebrow">Join 30,000+ Changemakers</span>
            <h1>Give your time.<br />Grow a brighter future.</h1>
            <p>
              Join NayePankh Foundation's community of changemakers working on education, youth
              empowerment, skill development, and social impact across India. Register today and
              start your journey of giving back.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">Become a Volunteer</Link>
              <Link to="/login" className="btn btn-outline">Already Registered? Login</Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="num">30,000+</span>
                <span className="label">Volunteers Mentored</span>
              </div>
              <div className="hero-stat">
                <span className="num">15+</span>
                <span className="label">Active Programs</span>
              </div>
              <div className="hero-stat">
                <span className="num">100%</span>
                <span className="label">Remote Friendly</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="container">
        <section className="section">
          <div className="section-eyebrow">What you'll work on</div>
          <h2 className="section-heading">Programs that need your skills</h2>
          <p className="section-sub">
            Pick the area that matches your interests and availability — every contribution moves
            our mission forward.
          </p>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Education Drives</h3>
              <p>Support learning initiatives for underprivileged children and communities.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Community Outreach</h3>
              <p>Help organize awareness campaigns and on-ground social impact programs.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>Tech for Good</h3>
              <p>Contribute your tech skills to build tools that empower the NGO's mission.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📣</div>
              <h3>Content & Social Media</h3>
              <p>Tell our story — craft posts, graphics, and campaigns that grow our community.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Fundraising</h3>
              <p>Help mobilize resources that directly fund our education and outreach work.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Skill Development</h3>
              <p>Mentor peers and run workshops that build real-world, job-ready skills.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-eyebrow">Why volunteer with us</div>
          <h2 className="section-heading">A beginner-friendly place to start</h2>
          <p className="section-sub">
            Whether it's your first internship or your fifth, we focus on effort and growth, not
            perfection.
          </p>

          <div className="feature-grid">
            <div className="testimonial-card">
              <p className="testimonial-quote">
                "I love that I could track my application status and see updates right from my
                dashboard — it made the whole process feel transparent."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">A</div>
                <div>
                  <div className="name">Aisha</div>
                  <div className="role">Education Volunteer</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">
                "As a first-year student, I was nervous about applying. The beginner-friendly
                process gave me the confidence to just start."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">R</div>
                <div>
                  <div className="name">Rohan</div>
                  <div className="role">Tech for Good Volunteer</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">
                "Remote, flexible, and genuinely impactful — I could volunteer around my college
                schedule without any pressure."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">S</div>
                <div>
                  <div className="name">Sneha</div>
                  <div className="role">Outreach Volunteer</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Reveal className="cta-band">
          <h2>Ready to make an impact?</h2>
          <p>Registration takes less than 2 minutes. Start your volunteer journey today.</p>
          <Link to="/register" className="btn btn-primary">Become a Volunteer</Link>
        </Reveal>
      </div>
    </>
  );
};

export default Home;
