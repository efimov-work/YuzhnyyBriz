'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { requestTopics } from '@/lib/routes';
import { Arrow } from './Brand';

const enabled = process.env.NEXT_PUBLIC_LEADS_ENABLED === '1';
const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || asset('/api/lead');

export default function Request() {
    const params = useSearchParams();
    const key = params.get('topic') || 'apartments';
    const selectedTopic = Object.hasOwn(requestTopics, key) ? requestTopics[key as keyof typeof requestTopics] : requestTopics.apartments;
    const [topic, setTopic] = useState<string>(selectedTopic);
    useEffect(() => { setTopic(selectedTopic); }, [selectedTopic]);

    const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'demo' | 'error'>('idle');
    const [message, setMessage] = useState('');

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (state === 'sending') return;
        const form = event.currentTarget;
        const values = new FormData(form);
        const phone = String(values.get('phone') || '').trim();
        const name = String(values.get('name') || '').trim();
        if (!name || !/^\+?[\d\s().-]{10,25}$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
            setState('error');
            setMessage('Укажите имя и телефон из 10–15 цифр.');
            form.querySelector<HTMLInputElement>(name ? 'input[name="phone"]' : 'input[name="name"]')?.focus();
            return;
        }
        if (!enabled) {
            setState('demo');
            setMessage('Форма заполнена. В предпросмотре данные не отправляются.');
            return;
        }
        setState('sending');
        setMessage('');
        try {
            const params = new URLSearchParams(window.location.search);
            const utm = Object.fromEntries([...params].filter(([key]) => /^utm_(source|medium|campaign|content|term)$/.test(key)));
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    kind: 'callback', name, phone, consent: values.get('consent') === 'on', website: values.get('website'),
                    interest: values.get('interest'), source: window.location.pathname, utm
                }),
                signal: AbortSignal.timeout(15000)
            });
            const result = await response.json();
            if (!response.ok || result.ok !== true) throw new Error('Request failed');
            setState('sent');
            setMessage('Заявка принята. С вами свяжутся по указанному номеру.');
            form.reset();
            setTopic(selectedTopic);
        } catch {
            setState('error');
            setMessage('Заявка не отправилась. Попробуйте ещё раз.');
        }
    }

    return <form className="request-form" method="post" action={endpoint} onSubmit={submit}>
        <div className="form-fields">
            <label>Ваше имя<input name="name" autoComplete="name" placeholder="Имя" required maxLength={80} /></label>
            <label>Телефон<input type="tel" name="phone" autoComplete="tel" placeholder="+7 900 000 00 00" required maxLength={25} /></label>
        </div>
        <label>Что вас интересует?
            <select name="interest" value={topic} onChange={event => setTopic(event.target.value)}>
                {Object.values(requestTopics).map(value => <option key={value}>{value}</option>)}
            </select>
        </label>
        <label className="honey" aria-hidden="true">Сайт<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="consent"><input type="checkbox" name="consent" required /><span>Согласен на <Link href="/privacy">обработку данных</Link> для обратного звонка</span></label>
        <button className="button form-submit" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Отправляем…' : 'Заказать звонок'}<Arrow diagonal /></button>
        {!enabled && <p className="demo-note">Локальный предпросмотр формы</p>}
        <p className="form-status" aria-live="polite" data-state={state}>{message}</p>
    </form>;
}
