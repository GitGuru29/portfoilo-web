import React, { useEffect, useRef, useState } from 'react';
import {
    Check, FileText, Image, Keyboard, MousePointer2, RotateCcw,
    Send, Smartphone, Touchpad, Volume2, VolumeX, Wifi,
} from 'lucide-react';

const tools = [
    { id: 'pad', name: 'Trackpad', Icon: Touchpad },
    { id: 'keyboard', name: 'Keyboard', Icon: Keyboard },
    { id: 'files', name: 'Files', Icon: Send },
];
const clamp = n => Math.max(0, Math.min(100, n));
const origin = { x: 46, y: 47 };

function Trackpad({ move, tap }) {
    const drag = useRef(null);
    function start(event) {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, distance: 0 };
    }
    function track(event) {
        const last = drag.current;
        if (last?.id !== event.pointerId) return;
        const dx = event.clientX - last.x;
        const dy = event.clientY - last.y;
        last.distance += Math.hypot(dx, dy);
        move(110 * dx / event.currentTarget.clientWidth, 110 * dy / event.currentTarget.clientHeight);
        last.x = event.clientX;
        last.y = event.clientY;
    }
    function keys(event) {
        const deltas = { ArrowLeft: [-4,0], ArrowRight: [4,0], ArrowUp: [0,-4], ArrowDown: [0,4] };
        if (Object.hasOwn(deltas, event.key)) {
            event.preventDefault();
            move(...deltas[event.key]);
        }
    }
    return <button type="button" className="trackpad" aria-label="Drag or use arrow keys to move the pointer. Tap or press Enter to click."
        onPointerDown={start} onPointerMove={track} onKeyDown={keys}
        onPointerUp={e => { if (drag.current?.id === e.pointerId && drag.current.distance < 5) tap(); }}
        onLostPointerCapture={() => { drag.current = null; }}
        onClick={e => { if (e.detail === 0) tap(); }}>
        <MousePointer2 size={24}/><span>Drag to move</span><small>Tap to click</small>
    </button>;
}

export default function TitanShareDemo() {
    const [mode, setMode] = useState('pad');
    const [point, setPoint] = useState(origin);
    const [volume, setVolume] = useState(60);
    const [muted, setMuted] = useState(false);
    const [note, setNote] = useState('');
    const [progress, setProgress] = useState(0);
    const [click, setClick] = useState(0);
    const desktop = useRef(null);
    const pointer = useRef(null);
    const transferring = progress > 0 && progress < 100;
    useEffect(() => {
        if (!transferring) return;
        const timer = setInterval(() => setProgress(value => Math.min(100, value + 5)), 65);
        return () => clearInterval(timer);
    }, [transferring]);
    function reset() {
        setMode('pad');
        setPoint(origin);
        setVolume(60);
        setMuted(false);
        setNote('');
        setProgress(0);
        setClick(0);
    }
    function tap() {
        const cursor = pointer.current.getBoundingClientRect();
        const x = cursor.left + 4;
        const y = cursor.top + 4;
        for (const icon of desktop.current.querySelectorAll('.ts-shortcut')) {
            const rect = icon.getBoundingClientRect();
            if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                icon.click();
                return;
            }
        }
        setClick(value => value + 1);
    }
    const sound = muted || volume === 0 ? <VolumeX size={16}/> : <Volume2 size={16}/>;
    return <div className="remote-demo">
        <div className="ts-monitor">
            <div ref={desktop} className="desktop-preview">
                <div className="ts-bar">
                    <b>ArchTitan OS</b><Smartphone size={14}/> TitanShare
                    <span>{sound} {muted ? 0 : volume}%</span><Wifi size={14}/>
                </div>
                {mode === 'pad' && <>
                    <div className="ts-shortcuts">
                        <button className="ts-shortcut" onClick={() => setMode('keyboard')}><FileText/>Notes</button>
                        <button className="ts-shortcut" onClick={() => setMode('files')}><Image/>Photos</button>
                    </div>
                    <span ref={pointer} className="pointer" style={{left:point.x+'%', top:point.y+'%'}}>
                        {click > 0 && <i key={click}/>}
                        <MousePointer2 size={26} fill="white" color="#141627"/>
                    </span>
                </>}
                {mode === 'keyboard' && <div className="ts-window">
                    <strong><FileText size={16}/> Notes</strong>
                    <div className="ts-note">{note || 'Type on the phone…'}<i/></div>
                </div>}
                {mode === 'files' && <div className="ts-window">
                    <strong><Image size={16}/> Photos</strong>
                    <div className="ts-receive" role="status">
                        {progress === 100 ? <><img src="/work/desktop.webp" alt="Mountain landscape on the Linux desktop"/><span>Received · desktop.webp</span></> :
                            transferring ? <>Receiving photo… {progress}%<progress value={progress} max="100"/></> : 'Waiting for a photo from Android'}
                    </div>
                </div>}
            </div>
        </div>
        <div className="ts-phone">
            <div className="ts-heading">
                <div><strong>TitanShare</strong><small>Paired with ArchTitan</small></div>
                <button aria-label="Reset TitanShare demo" onClick={reset}><RotateCcw size={17}/></button>
            </div>
            <div className="ts-modes" role="group" aria-label="Remote controls">
                {tools.map(({id, name, Icon}) => <button key={id} aria-pressed={mode===id} onClick={() => setMode(id)}>
                    <Icon size={18}/>{name}
                </button>)}
            </div>
            <div className="ts-control">
                {mode === 'pad' && <Trackpad move={(dx,dy) => setPoint(p => ({ x:clamp(p.x+dx), y:clamp(p.y+dy) }))} tap={tap}/>}
                {mode === 'keyboard' && <label className="ts-input">Type a desktop note
                    <input value={note} onChange={e => setNote(e.target.value)} placeholder="Hello, Linux!" maxLength={46} autoComplete="off"/>
                    <small>Visible only in this demo</small>
                </label>}
                {mode === 'files' && <div className="ts-send">
                    <img src="/work/desktop.webp" alt="Sample desktop image"/>
                    <button className="btn primary" disabled={transferring} onClick={() => setProgress(5)}>
                        {transferring ? 'Sending…' : progress === 100 ? <><Check/> Send again</> : 'Send sample photo'}
                    </button>
                </div>}
            </div>
            <div className="ts-volume">
                <button aria-label={muted ? 'Unmute demo' : 'Mute demo'} onClick={() => setMuted(!muted)}>{sound}</button>
                <input type="range" aria-label="Simulated desktop volume" value={muted ? 0 : volume}
                    onChange={e => { setVolume(Number(e.target.value)); setMuted(false); }}/>
                <small>{muted ? 0 : volume}%</small>
            </div>
        </div>
    </div>;
}
