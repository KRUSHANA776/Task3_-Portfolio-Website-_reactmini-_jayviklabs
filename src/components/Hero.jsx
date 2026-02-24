import { useRef, useState } from 'react';
import './Hero.css';

const SOCIAL_LINKS = [
    {
        id: 'social-github',
        label: 'GitHub',
        href: 'https://github.com/',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.165 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
        ),
    },
    {
        id: 'social-linkedin',
        label: 'LinkedIn',
        href: 'https://linkedin.com/',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        id: 'social-twitter',
        label: 'Twitter',
        href: 'https://twitter.com/',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
];

export default function Hero() {
    const heroRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!heroRef.current) return;
        const { left, top, width, height } = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        setTilt({ x: x * 20, y: y * -20 });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
    };

    return (
        <section
            className="hero"
            id="home"
            ref={heroRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Animated background orbs */}
            <div className="hero__orb hero__orb--1" aria-hidden="true" />
            <div className="hero__orb hero__orb--2" aria-hidden="true" />
            <div className="hero__orb hero__orb--3" aria-hidden="true" />

            <div
                className="hero__grid"
                aria-hidden="true"
                style={{
                    transform: `translate3d(${tilt.x * 0.5}px, ${tilt.y * -0.5}px, 0)`
                }}
            />

            <div className="container hero__inner">
                <div className="hero__content animate-fadeInUp">
                    <div className="hero__badge">
                        <span className="hero__badge-dot" />
                        Available for Freelance &amp; Full-Time
                    </div>

                    <h1 className="hero__title">
                        Hi, I'm <span className="hero__name">Krushana</span>
                        <br />
                        <span className="hero__role">Full Stack Developer</span>
                    </h1>

                    <p className="hero__desc">
                        I build robust, scalable full-stack applications with the <strong>MERN stack</strong>.
                        Specialized in crafting seamless user experiences and performant backend architectures
                        using <strong>Node.js</strong>, <strong>MongoDB</strong>, and <strong>React</strong>.
                    </p>

                    <div className="hero__actions">
                        <a href="#projects" className="btn btn-primary" id="hero-projects-btn">
                            View My Work
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </a>
                        <a href="#contact" className="btn btn-outline" id="hero-contact-btn">
                            Let's Talk
                        </a>
                    </div>

                    <div className="hero__socials">
                        {SOCIAL_LINKS.map(s => (
                            <a
                                key={s.id}
                                id={s.id}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero__social-link"
                                aria-label={s.label}
                            >
                                {s.icon}
                            </a>
                        ))}
                        <span className="hero__social-line" />
                        <span className="hero__social-label">Find me on</span>
                    </div>
                </div>

                <div className="hero__visual animate-fadeInUp delay-3">
                    <div
                        className="hero__avatar-wrap"
                        style={{
                            transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
                        }}
                    >
                        <div className="hero__avatar-ring" />
                        <div className="hero__avatar-ring hero__avatar-ring--2" />
                        <div className="hero__avatar">
                            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero__avatar-svg">
                                <defs>
                                    <radialGradient id="avatarBg" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
                                    </radialGradient>
                                    <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#f5c5a3" />
                                        <stop offset="100%" stopColor="#e8a87c" />
                                    </linearGradient>
                                    <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#2d1b69" />
                                        <stop offset="100%" stopColor="#1a0a3d" />
                                    </linearGradient>
                                    <linearGradient id="shirtGrad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#7c3aed" />
                                        <stop offset="100%" stopColor="#06b6d4" />
                                    </linearGradient>
                                </defs>
                                {/* Background */}
                                <circle cx="100" cy="100" r="100" fill="url(#avatarBg)" />
                                {/* Body / Shirt */}
                                <ellipse cx="100" cy="170" rx="55" ry="40" fill="url(#shirtGrad)" />
                                {/* Neck */}
                                <rect x="88" y="130" width="24" height="22" rx="8" fill="url(#skinGrad)" />
                                {/* Head */}
                                <ellipse cx="100" cy="110" rx="38" ry="42" fill="url(#skinGrad)" />
                                {/* Hair */}
                                <ellipse cx="100" cy="78" rx="38" ry="22" fill="url(#hairGrad)" />
                                <ellipse cx="100" cy="72" rx="30" ry="16" fill="url(#hairGrad)" />
                                {/* Hair sides */}
                                <ellipse cx="64" cy="102" rx="8" ry="18" fill="url(#hairGrad)" />
                                <ellipse cx="136" cy="102" rx="8" ry="18" fill="url(#hairGrad)" />
                                {/* Eyes */}
                                <ellipse cx="86" cy="112" rx="6" ry="7" fill="white" />
                                <ellipse cx="114" cy="112" rx="6" ry="7" fill="white" />
                                <circle cx="87" cy="114" r="4" fill="#2d1b69" />
                                <circle cx="115" cy="114" r="4" fill="#2d1b69" />
                                <circle cx="88.5" cy="112.5" r="1.5" fill="white" />
                                <circle cx="116.5" cy="112.5" r="1.5" fill="white" />
                                {/* Smile */}
                                <path d="M90 126 Q100 134 110 126" stroke="#c78b6a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                {/* Glasses */}
                                <rect x="78" y="106" width="18" height="12" rx="4" fill="none" stroke="#7c3aed" strokeWidth="2" />
                                <rect x="104" y="106" width="18" height="12" rx="4" fill="none" stroke="#7c3aed" strokeWidth="2" />
                                <line x1="96" y1="112" x2="104" y2="112" stroke="#7c3aed" strokeWidth="2" />
                                <line x1="62" y1="112" x2="78" y2="112" stroke="#7c3aed" strokeWidth="1.5" />
                                <line x1="122" y1="112" x2="138" y2="112" stroke="#7c3aed" strokeWidth="1.5" />
                            </svg>
                        </div>

                        {/* Floating badges */}
                        <div className="hero__badge-float hero__badge-float--1">
                            <span>⚛️</span> React
                        </div>
                        <div className="hero__badge-float hero__badge-float--2">
                            <span>🟢</span> Node.js
                        </div>
                        <div className="hero__badge-float hero__badge-float--3">
                            <span>🍃</span> MongoDB
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="hero__stats">
                        <div className="hero__stat" id="stat-projects">
                            <span className="hero__stat-num">6+</span>
                            <span className="hero__stat-label">Projects</span>
                        </div>
                        <div className="hero__stat-div" />
                        <div className="hero__stat" id="stat-experience">
                            <span className="hero__stat-num">6+</span>
                            <span className="hero__stat-label">Months Exp.</span>
                        </div>
                        <div className="hero__stat-div" />
                        <div className="hero__stat" id="stat-clients">
                            <span className="hero__stat-num">1+</span>
                            <span className="hero__stat-label">Clients</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a href="#about" className="hero__scroll" id="hero-scroll-btn" aria-label="Scroll to about">
                <div className="hero__scroll-wheel" />
            </a>
        </section>
    );
}
