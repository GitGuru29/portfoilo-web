export const notes = [
    {
        id: 'registration', topic: 'Database design', title: 'When two phone numbers are the same',
        intro: 'A parent registers for an English class on Monday. On Tuesday, they reopen the form and submit it with the country code. If I save exactly what they typed, the teacher gets two rows for one registration.',
        sections: [
            ['Pick one representation', 'The local number 071 000 0001 and the international number +94 71 000 0001 refer to the same contact. For this Sri Lankan registration form, I remove formatting and convert the local prefix to +94 before sending the number to Supabase. Both inputs become +94710000001.'],
            ['Let the database decide', 'A browser can disable a submit button, but it can’t see what another tab is doing. Two requests can arrive before either one finishes. A unique index on the normalized number lets the database accept one insert and reject the duplicate, even when the requests overlap.'],
            ['Keep the register private', 'The public form can insert records. It doesn’t need to read the class list to check for duplicates. Row-level security restricts that list to users on the teacher dashboard’s administrator list.'],
            ['What if siblings share a phone?', 'The design assumes one registration per contact. A family registering two children would break that assumption. For a multi-class version, I’d separate guardians, students, and enrollments, then make the combination of student and class unique.'],
        ],
    },
    {
        id: 'coreai', topic: 'Backend engineering', title: 'The first word matters more than the last',
        intro: 'With CoreAI, a model runs on a Linux machine and the answer appears on a Mac. A long code explanation can take a while to generate. The interesting question for the interface is when someone can start reading.',
        sections: [
            ['Two ways to deliver an answer', 'For a short automated task, a single JSON response is convenient. The caller gets a complete result in one go. For an interactive chat, that same choice leaves the screen blank while the model produces the entire answer.'],
            ['Following a request', 'The SwiftUI client sends a message to /chat/stream. My FastAPI service checks that the requested model is installed and forwards the request to Ollama. As pieces of text arrive, the server sends them back over the open HTTP response as server-sent events.'],
            ['A chunk is only part of the answer', 'A chunk might contain half a word or several words. The client appends text to the current answer and waits for a completion signal. If the network drops, the text already on screen is useful, but the interface needs to mark it as unfinished.'],
            ['What I would measure', 'I’d record two intervals separately. The first runs from pressing Send to the first visible text. The second ends when generation finishes. Streaming can improve the first without changing the second, which is why total duration alone can miss the difference a reader feels.'],
        ],
    },
];
