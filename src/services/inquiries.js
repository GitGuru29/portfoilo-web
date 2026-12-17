// Browser-side template identifiers shared with the original contact form.
export const EMAILJS_SERVICE_ID  = 'service_1exynem';
export const EMAILJS_TEMPLATE_ID = 'template_2496aag';
export const EMAILJS_PUBLIC_KEY  = 'kohy1zbTWHPEUKXq-';

export async function sendInquiry({ name, email, topic, message, attribution, permission, project }) {
    const { default: emailjs } = await import('@emailjs/browser');
    const title = [topic, project, 'Message from ' + name].filter(Boolean).join(' · ');
    const body = [title, message, attribution, permission].filter(Boolean).join('\n\n');
    return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        title, topic, name, email, from_name: name, from_email: email, reply_to: email, message: body,
    }, { publicKey: EMAILJS_PUBLIC_KEY, limitRate: { id: 'portfolio-contact', throttle: 10000 } });
}
