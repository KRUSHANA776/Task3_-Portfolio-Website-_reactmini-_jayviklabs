import './About.css';

const TIMELINE = [
    { year: '2024', title: 'Started Frontend Journey', desc: 'Learned HTML, CSS, JavaScript fundamentals and began building static websites.' },
    { year: '2025', title: 'React & Modern Tooling', desc: 'Mastered React, Vite, and modern JavaScript ecosystem. Built multiple full-stack MERN projects.' },
    { year: '2026', title: 'Internship – Jayvik Labs', desc: 'Joined as a Frontend Developer Intern, building real-world responsive web applications.' },
];

export default function About() {
    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="about__inner">
                    {/* Left - Text */}
                    <div className="about__content">
                        <span className="section-label">About Me</span>
                        <h2 className="section-title">
                            Passionate about building <span>great web experiences</span>
                        </h2>
                        <p className="about__text">
                            I'm a Full Stack Developer dedicated to building end-to-end web applications.
                            I bridge the gap between complex backend logic and pixel-perfect frontend design,
                            ensuring applications are not only beautiful but also performant and secure.
                        </p>
                        <p className="about__text">
                            When I'm not coding, I'm exploring design trends, contributing to open-source,
                            or diving deep into the latest web technologies. I believe great software is built
                            at the intersection of creativity and engineering.
                        </p>

                        <div className="about__info-grid">
                            <div className="about__info-item">
                                <span className="about__info-label">Name</span>
                                <span className="about__info-val">Krushana Jadhav</span>
                            </div>
                            <div className="about__info-item">
                                <span className="about__info-label">Role</span>
                                <span className="about__info-val">Full Stack Developer</span>
                            </div>
                            <div className="about__info-item">
                                <span className="about__info-label">Location</span>
                                <span className="about__info-val">India 🇮🇳</span>
                            </div>
                            <div className="about__info-item">
                                <span className="about__info-label">Available</span>
                                <span className="about__info-val about__info-val--green">Open to Work ✓</span>
                            </div>
                        </div>

                        <a href="#contact" className="btn btn-primary" id="about-contact-btn" style={{ marginTop: '8px' }}>
                            Download Resume
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                            </svg>
                        </a>
                    </div>

                    {/* Right - Timeline */}
                    <div className="about__timeline">
                        <h3 className="about__timeline-title">My Journey</h3>
                        {TIMELINE.map((item, i) => (
                            <div key={i} className="about__timeline-item" id={`timeline-${i}`}>
                                <div className="about__timeline-dot">
                                    <span className="about__timeline-year">{item.year}</span>
                                </div>
                                <div className="about__timeline-card glass-card">
                                    <h4 className="about__timeline-card-title">{item.title}</h4>
                                    <p className="about__timeline-card-desc">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
