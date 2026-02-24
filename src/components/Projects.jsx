import { useState } from 'react';
import './Projects.css';

const PROJECTS = [
    {
        id: 'proj-room-finder',
        title: 'Room Finder – MERN Stack App',
        category: 'Full Stack',
        desc: 'A comprehensive property rental platform built with MongoDB, Express, React, and Node.js. Features include user authentication, property listings, search filters, and real-time database management.',
        tech: ['MongoDB', 'Express', 'React', 'Node.js'],
        color: '#ef4444',
        emoji: '🏠',
        live: '#',
        github: '#',
        featured: true,
        tag: 'MERN Stack',
    },
    {
        id: 'proj-college-portal',
        title: 'Prof. BSS College Portal',
        category: 'Full Stack',
        desc: 'A robust college management system with dedicated Student and Faculty portals. Features student progress tracking, automated bonafide certificate generation, and attendance management systems.',
        tech: ['MongoDB', 'Express', 'React', 'Node.js'],
        color: '#3b82f6',
        emoji: '🎓',
        live: '#',
        github: '#',
        featured: true,
        tag: 'College Portal',
    },
    {
        id: 'proj-task1',
        title: 'KSJ Tech\'s – Agency Landing Page',
        category: 'Landing Page',
        desc: 'A sleek tech agency landing page (Task 1) featuring a sticky navigation, gradient hero section, services article, expertise sidebar, and a minimalist dark aesthetic — all in pure HTML & CSS.',
        tech: ['HTML5', 'CSS3'],
        color: '#7c3aed',
        emoji: '🌐',
        live: '#',
        github: '#',
        featured: true,
    },
    {
        id: 'proj-task2',
        title: 'KSJ Lab\'s – Internship Program',
        category: 'Landing Page',
        desc: 'A fully responsive internship program landing page (Task 2) with a CSS-only hamburger menu, animated hero orbs, programs grid, benefits section, details table, apply CTA, and contact section — built with HTML & CSS.',
        tech: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Responsive'],
        color: '#06b6d4',
        emoji: '🚀',
        live: '#',
        github: '#',
        featured: true,
    },
    {
        id: 'proj-portfolio',
        title: 'Personal Portfolio',
        category: 'React',
        desc: 'This very portfolio website — built with React and Vite featuring a dark-themed premium design, smooth animations, glassmorphism cards, and fully responsive layout.',
        tech: ['React', 'Vite', 'CSS'],
        color: '#f59e0b',
        emoji: '✨',
        live: '#',
        github: '#',
        featured: false,
    },
];

const FILTERS = ['All', 'Landing Page', 'Full Stack', 'React'];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeFilter);

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <div className="projects__header">
                    <span className="section-label">Projects</span>
                    <h2 className="section-title">Things I've <span>Built</span></h2>
                    <p className="section-desc">
                        A curated selection of projects that showcase my skills and passion for web development.
                    </p>
                </div>

                {/* Filter tabs */}
                <div className="projects__filters" role="group" aria-label="Project filters">
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            id={`filter-${f.toLowerCase().replace(/[^a-z]/g, '')}`}
                            className={`projects__filter${activeFilter === f ? ' projects__filter--active' : ''}`}
                            onClick={() => setActiveFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="projects__grid">
                    {filtered.length > 0 ? (
                        filtered.map((p) => (
                            <article
                                key={p.id}
                                id={p.id}
                                className={`projects__card glass-card${p.featured ? ' projects__card--featured' : ''}`}
                                style={{ '--card-accent': p.color }}
                            >
                                <div className="projects__card-top">
                                    <div className="projects__card-icon" style={{ background: `${p.color}18`, border: `1px solid ${p.color}40` }}>
                                        <span>{p.emoji}</span>
                                    </div>
                                    <span className="projects__card-cat">{p.category}</span>
                                    <div className="projects__card-badges">
                                        {p.tag && (
                                            <span className="projects__card-task-tag" style={{ '--tag-color': p.color }}>
                                                {p.tag}
                                            </span>
                                        )}
                                        {p.featured && <span className="projects__card-featured">⭐ Featured</span>}
                                    </div>
                                </div>

                                <h3 className="projects__card-title">{p.title}</h3>
                                <p className="projects__card-desc">{p.desc}</p>

                                <div className="projects__card-tech">
                                    {p.tech.map(t => (
                                        <span key={t} className="projects__card-tech-tag">{t}</span>
                                    ))}
                                </div>

                                <div className="projects__card-links">
                                    {p.live && (
                                        <a href={p.live} className="projects__link projects__link--live" target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.title}`}>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                                            Live Demo
                                        </a>
                                    )}
                                    {p.github && (
                                        <a href={p.github} className="projects__link projects__link--github" target="_blank" rel="noopener noreferrer" aria-label={`GitHub repo of ${p.title}`}>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.165 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
                                            GitHub
                                        </a>
                                    )}
                                </div>

                                <div className="projects__card-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${p.color}20 0%, transparent 70%)` }} />
                            </article>
                        ))
                    ) : (
                        <div className="projects__empty glass-card">
                            <p>No projects found in this category yet. Stay tuned!</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
