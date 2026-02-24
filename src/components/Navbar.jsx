import { useState, useEffect } from 'react';
import './Navbar.css';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('#home');
    const [menuOpen, setMenuOpen] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);

            // Calculate progress
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolledPct = (winScroll / height) * 100;
            setProgress(scrolledPct);

            const sections = navLinks.map(l => document.querySelector(l.href));
            let current = '#home';
            sections.forEach(sec => {
                if (sec && window.scrollY >= sec.offsetTop - 150) {
                    current = '#' + sec.id;
                }
            });
            setActive(current);
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (href) => {
        setMenuOpen(false);
        setActive(href);
    };

    return (
        <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} id="navbar">
            <div className="navbar__progress" style={{ width: `${progress}%` }} />
            <div className="navbar__inner container">
                <a href="#home" className="navbar__logo" id="nav-logo">
                    <span className="logo-bracket">&lt;</span>KJ<span className="logo-bracket">/&gt;</span>
                </a>

                <nav className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`} id="nav-links">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            id={`nav-${link.label.toLowerCase()}`}
                            className={`navbar__link${active === link.href ? ' navbar__link--active' : ''}`}
                            onClick={() => handleNav(link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-primary navbar__cta" id="nav-hire-btn" onClick={() => handleNav('#contact')}>
                        Hire Me
                    </a>
                </nav>

                <button
                    className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`}
                    id="nav-burger"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen(p => !p)}
                >
                    <span /><span /><span />
                </button>
            </div>
        </header>
    );
}
