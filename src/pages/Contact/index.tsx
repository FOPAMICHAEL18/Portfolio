import { Link } from "react-router-dom"
import React, { useState } from "react"


const Contact = () => {

    const handleDownloadVCard = (): void => {
        const vCardData: string = [
            `BEGIN:VCARD`,
            `VERSION:3.0`,
            `FN:F. Michael`,
            `N:Michael;F.`,
            `EMAIL:fopamichael18@gmail.com`,
            `TEL:672758520`,
            `END:VCARD`
        ].join('\n');

        const blob = new Blob([vCardData], { type: 'text/vcard' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'fopamichael.vcf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    const [FormData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    access_key: '4926bc65-c5db-412f-b8b2-5e0c1d3ea734',
                    name: FormData.name,
                    email: FormData.email,
                    message: FormData.message
                })
            });
            const result = await response.json();
            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="page items-center p-2">
            <div className="pt-12 pb-12">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 tracking-tight mb-3 p-2 text-center min-w-72">Let's Build Something Together</h1>
                <p className   ="text-white  text-sm sm:text-xl leading-relaxed text-center max-w-2xl px-10">
                    Have a project in mind or an opportunity to collaborate? Don't hesitate to contact me!
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start min-w-32 sm:min-w-xl lg:min-w-3xl pb-12">
                    <Link to="mailto:fopamichael18@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500 transition duration-200 group">
                        <div className="p-3 bg-emerald-500/20 text-emerald-500 group-hover:scale-105 rounded-lg transition-transform duration-200">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        </div>
                        <div>
                            <span className="block text-xs text-neutral-400 font-medium">Email</span>
                            <span className="text-sm font-semibold text-white">fopamichael18@gmail.com</span>
                        </div>
                    </Link>
                    <Link
                        to="/contact"
                        onClick={handleDownloadVCard}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/50 transition duration-200 group"
                    >
                        <div className="p-3 bg-emerald-500/20 text-emerald-500 group-hover:scale-105 rounded-lg transition-transform duration-200">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                        </div>
                        <div>
                        <span className="block text-xs text-neutral-400 font-medium">Contact details</span>
                        <span className="text-sm font-semibold text-white">672758520</span>
                        </div>
                    </Link>
                    <Link
                        to="https://github.com/FOPAMICHAEL18"
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/50 transition duration-200 group"
                    >
                        <div className="p-3 bg-emerald-500/20 text-emerald-500 group-hover:scale-105 rounded-lg transition-transform duration-200">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                        </div>
                        <div>
                        <span className="block text-xs text-neutral-400 font-medium">GitHub</span>
                        <span className="text-sm font-semibold text-white">Visit my GitHub profile</span>
                        </div>
                    </Link>
                    <Link
                        to="https://linkedin.com/in/votre-username"
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/50 transition duration-200 group"
                    >
                        <div className="p-3 bg-emerald-500/20 text-emerald-500 group-hover:scale-105 rounded-lg transition-transform duration-200">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                        </div>
                        <div>
                        <span className="block text-xs text-neutral-400 font-medium">LinkedIn</span>
                        <span className="text-sm font-semibold text-white">Connect on LinkedIn</span>
                        </div>
                    </Link>
            </div>
            <form action="" className="flex flex-col gap-6 border border-white/10 p-10 rounded-2xl min-w-32 lg:min-w-3xl" onSubmit={handleSubmit}>
                <h1 className="text-center text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 mb-4">State your problem/How can I help you?</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-white">Name</label>
                        <input type="text" id="name" name="name" required placeholder="John Doe" value={FormData.name} onChange={handleChange} className="px-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 sm:text-sm bg-slate-900 text-white min-h-12 focus:outline-none" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
                        <input type="email" id="email" name="email" placeholder="john@example.com" required value={FormData.email} onChange={handleChange} className="px-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 sm:text-sm bg-slate-900 text-white  min-h-12 focus:outline-none" />
                    </div>
                </div>
                <div className="mb-4">
                    <label htmlFor="message" className="block text-sm font-medium text-white">Message</label>
                    <textarea id="message" name="message" required rows={4} placeholder="Tell me about your project..." value={FormData.message} onChange={handleChange} className="mt-1 px-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 sm:text-sm bg-slate-900 text-white focus:outline-none"></textarea>
                </div>
                <div className="flex justify-center">
                    <button type="submit" disabled={status === 'submitting'} className="bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-600 transition duration-200 min-w-48 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                </div>
                {status === 'success' && <p className="text-emerald-500 text-center ">Merci pour votre message ! Je vous répondrai bientôt.</p>}
                {status === 'error' && <p className="text-red-500 text-center ">Une erreur est survenue. Veuillez réessayer.</p>}
            </form>
        </div>
    )
}


export default Contact