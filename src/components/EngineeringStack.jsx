import React, { useState } from 'react';
import { disciplines } from '../data/portfolio';

// Each square is drawn in its own plane. Local (0, 0) is the centre of its upper face.
const plane = 'matrix(.76 .395 -.76 .395 0 0)';
const surface = 'M-185 -10 L-20 -96 Q0 -106 20 -96 L185 -10 Q204 0 185 10 L20 96 Q0 106 -20 96 L-185 10 Q-204 0 -185 -10Z';
const rim = 'M-194.5 0 V20 Q-194.5 25 -185 30 L-20 116 Q0 126 20 116 L185 30 Q194.5 25 194.5 20 V0Z';
const centres = [121, 206, 291, 376];

function Materials({ mark: Mark }) {
    const finishes = {
        blue: ['#76acff', '#396efa', '#164bf4', '#1236d9'],
        white: ['#cbd5e6', '#fdfefe', '#f5f8fd', '#dce3f3'],
        carbon: ['#11192a', '#414d60', '#1a2231', '#353f50'],
        base: ['#a2b0c3', '#e3e9f3', '#f6f8fd', '#adb9ce'],
        blueEdge: ['#143de1','#3367ff','#2349e6','#1338ca','#335bff','#0527b4','#1032d5','#477aff'],
        metalEdge: ['#8291ae','#e2e9f7','#c2ccde','#a3b0c8','#eff6ff','#8c9bb5','#bac6d9','#f0f4fc'],
        darkEdge: ['#080c16','#383e4d','#151b29','#222736','#465268','#0b111d','#252c39','#0d121e'],
    };
    return <defs>
        {Object.entries(finishes).map(([id, stops]) => {
            const edge = id.endsWith('Edge');
            return <linearGradient key={id} id={id} x1="0" y1="0" x2={edge ? '1' : '.65'} y2={edge ? '0' : '1'}>
                {stops.map((color,i) => <stop key={i} offset={edge ? [0,.035,.17,.465,.498,.54,.95,1][i] : i/3} stopColor={color} />)}
            </linearGradient>;
        })}
        <radialGradient id="lidLight" cx=".28" cy=".16" r=".82">
            <stop stopColor="#badeff" stopOpacity=".47"/><stop offset="1" stopColor="#1665ff" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="cast"><stop stopColor="#131e49" stopOpacity=".65"/><stop offset="1" stopColor="#111d43" stopOpacity="0"/></radialGradient>
        <pattern id="pins" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="3.3" height="6" rx=".7" fill="#273144"/><rect width="1" height="6" fill="#f4f7ff"/>
        </pattern>
        <pattern id="vents" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#070b13"/>
        </pattern>
        <clipPath id="topFace"><path d={surface}/></clipPath>
        <filter id="soft" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
        {Mark ? <g id="codeSign"><Mark x="-86" y="-86" size={172} stroke="inherit" strokeWidth={2.3}/></g>
            : <path id="codeSign" d="M-39 -31 L-76 0 L-39 31 M16 -49 L-16 49 M39 -31 L76 0 L39 31"/>}
        <g id="fastener">
            <circle r="5.2" fill="#8794ae" stroke="#fff" strokeWidth="1.4"/>
            <circle r="4" fill="url(#white)"/><path d="M-2 0H2M0 -2V2" stroke="#828ba3" strokeWidth="1.1"/>
        </g>
        <g id="traces" fill="none" stroke="currentColor" strokeWidth="1.4">
            {Array.from({length: 9}, (_,i) => <g key={i} transform={`translate(${i * 9 - 40} 0)`}>
                <path d={`M0 46 V${60 + (i%3)*9} l8 8 V${96 + i%2*12}`}/>
                <circle cx="8" cy={96 + i%2*12} r="2.4"/>
            </g>)}
        </g>
    </defs>;
}

function Circuitry({dark}) {
    return <g transform={plane} color={dark ? '#78849c' : '#a0afc7'}>
        {[0,90,180,270].map(r => <g key={r} transform={`rotate(${r})`}>
            <use href="#traces"/>
            <use href="#fastener" x="103" y="103"/>
            <rect x="58" y="69" width="28" height="39" rx="3" fill={dark ? '#111826' : '#728198'}/>
            <rect x="56" y="73" width="32" height="30" rx="2" fill="url(#pins)" opacity=".85"/>
            <rect x="59" y="71" width="26" height="35" rx="2" fill="url(#carbon)"/>
            <path d="M-90 110V59L-61 30V3 M-81 110V62L-55 36V0 M-73 109V65L-51 43V0" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </g>)}
        <rect x="-50" y="-50" width="100" height="100" rx="6" fill="url(#darkEdge)"/>
        <rect x="-44" y="-44" width="88" height="88" rx="5" fill="url(#metalEdge)"/>
    </g>;
}

function Plate({index}) {
    const top = ['blue','white','carbon','base'][index];
    const edge = ['blueEdge','metalEdge','darkEdge','metalEdge'][index];
    return <>
        {index === 3 && <g transform="translate(0 24)" fill="url(#darkEdge)">
            {[-1,1].map(side => <g key={side} transform={`scale(${side} 1) skewY(-27.5)`}>
                {Array.from({length:24},(_,i) => <rect key={i} x={18+6.7*i} y="89" width="4" height="17" rx="1"/>)}
            </g>)}
        </g>}
        <path d={surface} transform="translate(0 21)" fill={index === 0 ? '#041dac' : '#435067'}/>
        <path d={rim} fill={`url(#${edge})`}/>
        <path d={surface} fill={`url(#${top})`} stroke={index === 2 ? '#606b82' : '#f7fbff'} strokeWidth="1.25"/>
        <g clipPath="url(#topFace)">
            {index === 0 ? <>
                <path d={surface} fill="url(#lidLight)"/>
                <path d={surface} transform="scale(.961 .937)" fill="none" stroke="#c4ebff" strokeOpacity=".45"/>
                <g strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    {[9,7,5,3,1,0].map((y,i) => <g key={y} transform={`translate(0 ${y}) ${plane}`}>
                        <use href="#codeSign" stroke={['#1539c0','#aec7f9','#bed1ff','#cbdfff','#eef8ff','#fff'][i]}/>
                    </g>)}
                </g>
            </> : <>
                {index === 1 ? <g transform={plane}>
                    {[0,90,180,270].map(r => <g key={r} transform={`rotate(${r})`}>
                        <rect x="-113" y="-113" width="226" height="226" rx="13" fill="none" stroke="#b4c4de" strokeWidth="0.4"/>
                        <use href="#fastener" x="103" y="103"/>
                        <use href="#traces" color="#90adf2" opacity=".7"/>
                    </g>)}
                    <circle r="70" fill="none" stroke="#a7bcf2" strokeWidth="5"/>
                    <circle r="58" fill="none" stroke="#8fa1cb" strokeWidth="1"/>
                </g> : <Circuitry dark={index===2}/>}
                <path d={surface} transform="translate(0 -48)" fill={index === 1 ? '#164cf0' : '#0e1933'} opacity=".38" filter="url(#soft)"/>
            </>}
        </g>
        <g transform="skewY(27.5)">
            {index === 0 && <path d="M-168 110H-88" stroke="#709dff" strokeWidth="2" strokeLinecap="round"/>}
            {index === 1 && <>
                <rect x="-119" y="107" width="45" height="7" rx="3.5" fill="#37445d" stroke="#fff" strokeWidth=".7"/>
                <path d="M-111 111H-82" stroke="#929bad" strokeWidth="2"/>
                {[-154,-56].map(x => <rect key={x} x={x} y="104" width="21" height="13" fill="url(#vents)"/>)}
            </>}
            {index === 2 && <rect x="-170" y="104" width="139" height="13" fill="url(#vents)"/>}
            {index === 3 && <rect x="-165" y="105" width="129" height="11" fill="url(#pins)"/>}
        </g>
        <g transform="skewY(-27.5)">
            {index === 2 ? [35,72,109,146].map(x => <g key={x}>
                <rect x={x} y="104" width="28" height="13" rx="2" fill="#050812" stroke="#77869d"/>
                <path d={`M${x+4} 108h18`} stroke="#95baff" strokeDasharray="2 2"/>
            </g>) : [0,1,2].map(i => <circle key={i} cx={41+10*i} cy="110" r="2.5" fill={index === 0 ? '#c7faff' : '#1649ec'}/>)}
            {index === 3 && <rect x="79" y="104" width="84" height="13" fill="url(#pins)"/>}
        </g>
    </>;
}

export default function EngineeringStack({onExplore, mark}) {
    const [active, setActive] = useState(null);
    return <div className="stack-art" onMouseLeave={() => setActive(null)}>
        <svg viewBox={onExplore ? '0 0 590 540' : '0 0 470 540'} aria-hidden="true">
            <Materials mark={mark}/>
            <g transform="translate(235 0)">
                <ellipse cy="450" rx="230" ry="89" fill="url(#cast)" opacity=".6"/>
                <path d={surface} transform="translate(0 433) scale(.88 .85)" fill="#344772" opacity=".17" filter="url(#soft)"/>
                {[-178,0,178].map(x => <path key={x} stroke="#97a6c0" strokeDasharray="3 5" d={`M${x} 48v401`}/>)}
                {centres.map((y,i) => <g key={i} transform={`translate(0 ${y})`}>
                    <g className="stack-plate" style={{ '--rise': (i - 1.5) * 22 + 'px',
                        transform: active === null ? '' : `translateY(${i < active ? -14 : i === active ? 0 : 14}px)` }}
                        onMouseEnter={() => setActive(i)} onClick={() => onExplore?.(i)}>
                        <Plate index={i}/>
                    </g>
                </g>).reverse()}
            </g>
            {onExplore && centres.map((y,i) => <g key={i} className="callout" data-active={active===i}>
                <path d={`M402 ${y+22}h35l22 -22h13`} fill="none" stroke="currentColor" strokeWidth="1.2"/>
                <circle cx="402" cy={y+22} r="4" fill="currentColor" stroke="white" strokeWidth="1.6"/>
            </g>)}
        </svg>
        {onExplore && disciplines.map(({label},i) => <button key={label} type="button" style={{top: centres[i]/540*100+'%'}}
            data-active={active===i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            onBlur={() => setActive(null)} onClick={() => onExplore(i)} aria-label={'Explore ' + label + ' work'}>{label}</button>)}
    </div>;
}
