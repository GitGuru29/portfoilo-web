import React, { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { services } from './Services';
import { sendInquiry } from '../services/inquiries';
import { engagement } from '../services/analytics';

export const feedback = 'Share a recommendation';
const topics = ['Project inquiry', ...services.map(service => service.name), 'Hiring or collaboration', feedback];

export default function InquiryForm({ project, topic, setTopic }) {
    const [status, setStatus] = useState('idle');
    const started = useRef(false);
    const sending = status === 'sending';
    const isFeedback = topic === feedback;

    async function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        if (sending || !form.reportValidity()) return;
        const data = new FormData(form);
        if (data.get('website')) return;
        const name = data.get('name').trim();
        const message = data.get('message').trim();
        if (!name || !message) {
            setStatus('blank');
            form.elements.namedItem(!name ? 'name' : 'message').focus();
            return;
        }
        setStatus('sending');
        try {
            await sendInquiry({
                name, email: data.get('email').trim(), message, topic, project: project?.title,
                attribution: data.get('attribution')?.trim(),
                permission: isFeedback ? (data.has('permission')
                    ? 'Permission granted to publish this quote with my name and role.'
                    : 'Private feedback. No permission to publish.') : undefined,
            });
            form.reset();
            setTopic('Project inquiry');
            started.current = false;
            setStatus('sent');
            engagement(isFeedback ? 'Recommendation sent' : 'Inquiry sent', project?.id);
        } catch (error) {
            setStatus(error?.status === 429 ? 'wait' : 'error');
        }
    }

    function begin() {
        if (status !== 'idle') setStatus('idle');
        if (!started.current) {
            started.current = true;
            engagement('Contact started', project?.id);
        }
    }

    return <form className="inquiry" aria-label="Contact Siluna" method="post" onSubmit={submit} onChange={begin}>
        <fieldset disabled={sending}>
            <div className="inquiry-fields">
                <label>Your name<input name="name" autoComplete="name" required maxLength={90}/></label>
                <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
            </div>
            <input className="inquiry-trap" name="website" aria-hidden="true" autoComplete="off" tabIndex={-1}/>
            <label>Topic
                <select name="topic" value={topic} onChange={event => setTopic(event.target.value)}>
                    {topics.map(option => <option key={option}>{option}</option>)}
                </select>
            </label>
            {isFeedback && <label>Role and company (optional)<input name="attribution" maxLength={120}/></label>}
            <label>{isFeedback ? 'Your feedback' : 'Message'}
                <textarea name="message" required rows={4} maxLength={2500}
                    placeholder={isFeedback ? 'What was it like working together?' : 'What would you like to build?'}/>
            </label>
            {isFeedback && <label className="inquiry-consent"><input type="checkbox" name="permission"/>
                You may publish my feedback with my name and role on this site.
            </label>}
            <div className="inquiry-send">
                <button type="submit" className="btn primary">{sending ? 'Sending…' : 'Send message'} <ArrowRight/></button>
                <small>Messages go to Siluna via EmailJS. Feedback stays private unless you give permission to publish it.</small>
            </div>
        </fieldset>
        <div role="status" className="inquiry-status">
            {status === 'sent' && <><Check size={18}/>Message sent. Thanks for getting in touch.</>}
            {status === 'blank' && 'Please enter your name and a message.'}
            {status === 'wait' && 'Please wait a moment before sending again.'}
            {status === 'error' && 'Your message wasn’t sent. Please retry or email Siluna directly.'}
        </div>
    </form>;
}
