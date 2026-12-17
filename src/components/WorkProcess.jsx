import React, { useState } from 'react';

const steps = [
    {
        name: 'Discover',
        title: 'Start with one real task.',
        approach: 'You show me how people get something done today. We look for the steps that make them stop, switch tools or ask for help.',
        outcome: 'One problem to tackle first and a way to tell if the fix works.',
    },
    {
        name: 'Plan',
        title: 'Decide what ships first.',
        approach: 'I sketch the main screens and map out what happens behind them. We decide which features people need on day one and which can wait.',
        outcome: 'An agreed scope, budget and timeline for the first release.',
    },
    {
        name: 'Build',
        title: 'Try a feature end to end.',
        approach: 'I connect the interface to the systems behind it one feature at a time. You try each feature early, while changes are still easy to make.',
        outcome: 'A working version you can try on your own device.',
    },
    {
        name: 'Test',
        title: 'What if someone taps twice?',
        approach: 'I test on the devices your users rely on, then try things like submitting the same form twice or losing the connection halfway through.',
        outcome: 'We know how the product handles interruptions and what still needs attention.',
    },
    {
        name: 'Launch',
        title: 'Make it easy to run.',
        approach: 'I deploy the product, check that the main tasks work in production and walk your team through everyday use.',
        outcome: 'Your team knows how to run the product and where to look if something goes wrong.',
    },
];

export default function WorkProcess() {
    const [active, setActive] = useState(0);

    function navigate(event) {
        const next = {
            ArrowLeft: (active + steps.length - 1) % steps.length,
            ArrowRight: (active + 1) % steps.length,
            Home: 0,
            End: steps.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        setActive(next);
        event.currentTarget.querySelectorAll('[role="tab"]')[next].focus();
    }

    return <div className="process" id="process">
        <h3 id="process-heading">How I work</h3>
        <ol role="tablist" aria-labelledby="process-heading" onKeyDown={navigate}>
            {steps.map(({ name }, index) => <li role="presentation" key={name}>
                <button type="button" role="tab" id={`step-${name}`} aria-selected={active === index}
                    aria-controls={`stage-${name}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>
                    <span className="micro" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {name}
                </button>
            </li>)}
        </ol>
        <div className="process-stage">
            {steps.map(({ name, title, approach, outcome }, index) =>
                <div key={name} className="process-copy" role="tabpanel" id={`stage-${name}`}
                    aria-labelledby={`step-${name}`} aria-hidden={index !== active} tabIndex={index === active ? 0 : -1}>
                    <h4>{title}</h4>
                    <p>{approach}</p>
                    <p className="process-outcome"><span className="micro">Outcome</span>{outcome}</p>
                </div>
            )}
            <div className="process-art">
                <img src={`/work/process/${steps[active].name.toLowerCase()}.webp`} alt="" loading="lazy" decoding="async"/>
            </div>
        </div>
    </div>;
}
