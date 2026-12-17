import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { architecture } from '../data/architecture.js';

export default function Architecture({ project }) {
    const [active, setActive] = useState(0);
    const flow = architecture[project.id];
    if (!flow) return null;
    const { title, steps } = flow;
    const next = (active + 1) % steps.length;

    function move(event) {
        const buttons = Array.from(event.currentTarget.children);
        const focused = buttons.indexOf(event.target);
        const index = {
            ArrowLeft: (focused + steps.length - 1) % steps.length,
            ArrowRight: (focused + 1) % steps.length,
            Home: 0, End: steps.length - 1,
        }[event.key];
        if (index === undefined) return;
        event.preventDefault();
        setActive(index);
        buttons[index].focus();
    }

    return <section id="architecture" className="architecture" aria-labelledby="flow-title">
        <div className="micro">System architecture</div>
        <h2 id="flow-title">{title}</h2>
        <div className="flow-board">
            <div className="flow-steps" role="group" aria-label="Explore each step" onKeyDown={move}>
                {steps.map(([Icon, label], index) =>
                    <button type="button" key={label} onClick={() => setActive(index)}
                        aria-pressed={active === index} data-past={index < active} aria-controls="flow-description">
                        <span><Icon aria-hidden="true"/></span>{label}
                    </button>
                )}
            </div>
            <div className="flow-detail">
                <div id="flow-description" aria-live="polite" aria-atomic="true">
                    <strong>Step {active + 1} of {steps.length} · {steps[active][1]}</strong>
                    <div className="flow-copy">
                        {steps.map(([, label, text], index) =>
                            <p key={label} aria-hidden={active !== index}>{text}</p>
                        )}
                    </div>
                </div>
                <button type="button" className="arrow-link" onClick={() => setActive(next)}>
                    {next ? <>Next step <ArrowRight/></> : <>Start over <RotateCcw/></>}
                </button>
            </div>
        </div>
    </section>;
}
