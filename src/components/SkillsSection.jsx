import { useState } from "react";
import { skillData } from "../data/skillData";
import "./SkillsSection.css";

function SkillCard({ title, accent, items }) {
    const [isOpen, setIsOpen] = useState(false);

    return(
        <div className="skill-column">
            <button
                type="button"
                className={`skill-menu-btn ${isOpen ? "is-open" : ""}`}
                style={{  "--accent": accent }}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <span>{title}</span>
                <span className="skill-arrow">{isOpen ? "▲" : "▼"}</span>
            </button>

            {isOpen && (
                <ul className="sub-skill-card" style = {{ "--accent" : accent }}>
                    {items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default function SkillsSection() {
    return (
        <section className="skills-section" id = "skills">
            <h2 className="skills-heading">SKILL</h2>
            <div className="skills-grid">
                {skillData.map((group) => (
                    <SkillCard
                        key={group.id}
                        title={group.title}
                        accent={group.accent}
                        items={group.items}
                    />
                ))}
            </div>
        </section>
    )
}