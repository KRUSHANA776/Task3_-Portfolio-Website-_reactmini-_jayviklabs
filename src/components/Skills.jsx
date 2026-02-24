import './Skills.css';

const SKILL_CATEGORIES = [
    {
        id: 'cat-frontend',
        label: 'Frontend',
        skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Vite', 'Tailwind'],
    },
    {
        id: 'cat-backend',
        label: 'Backend',
        skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'PostgreSQL'],
    },
    {
        id: 'cat-tools',
        label: 'Tools & Others',
        skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Npm/Pnpm'],
    },
];

export default function Skills() {
    return (
        <section className="skills section" id="skills">
            <div className="container">
                <div className="skills__header">
                    <span className="section-label">Skills</span>
                    <h2 className="section-title">Technical <span>Expertise</span></h2>
                    <p className="section-desc">
                        A focused set of technologies I use to build robust full-stack applications.
                    </p>
                </div>

                <div className="skills__grid">
                    {SKILL_CATEGORIES.map((cat) => (
                        <div key={cat.id} className="skills__category glass-card">
                            <h3 className="skills__cat-title">{cat.label}</h3>
                            <div className="skills__list">
                                {cat.skills.map((skill) => (
                                    <span key={skill} className="skills__item">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
