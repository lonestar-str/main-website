'use client';

import { useState, FormEvent } from 'react';

type FormType = 'property' | 'corporate' | 'list-property';

interface InquiryFormProps {
  type: FormType;
  propertyName?: string;
}

function inputClass(hasError: boolean) {
  return `w-full rounded-md border ${
    hasError ? 'border-red-500' : 'border-gray-300'
  } bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-200`;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0,3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
}

function PhoneField({ id, value, error, onChange, onBlur, required = true }: {
  id: string; value: string; error?: string;
  onChange: (v: string) => void; onBlur: () => void; required?: boolean;
}) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(formatPhone(e.target.value));
  }
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-gray-700">
        Phone {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type="tel"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder="(832) 000-0000"
        maxLength={14}
        className={inputClass(!!error)}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Field({ id, label, type = 'text', value, error, onChange, onBlur, placeholder, required = true }: {
  id: string; label: string; type?: string; value: string; error?: string;
  onChange: (v: string) => void; onBlur: () => void; placeholder?: string; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input id={id} type={type} value={value} onChange={e => onChange(e.target.value)}
        onBlur={onBlur} placeholder={placeholder} className={inputClass(!!error)} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function TextareaField({ id, label, value, error, onChange, onBlur, placeholder, required = false }: {
  id: string; label: string; value: string; error?: string;
  onChange: (v: string) => void; onBlur: () => void; placeholder?: string; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea id={id} rows={4} value={value} onChange={e => onChange(e.target.value)}
        onBlur={onBlur} placeholder={placeholder} className={inputClass(!!error) + ' resize-none'} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function SelectField({ id, label, value, options, error, onChange, onBlur, required = false }: {
  id: string; label: string; value: string; options: { label: string; value: string }[];
  error?: string; onChange: (v: string) => void; onBlur: () => void; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select id={id} value={value} onChange={e => onChange(e.target.value)}
        onBlur={onBlur} className={inputClass(!!error)}>
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

const CITY_OPTIONS = [
  { label: 'Select a city', value: '' },
  { label: 'Houston', value: 'Houston' },
  { label: 'Katy', value: 'Katy' },
  { label: 'Rosenberg', value: 'Rosenberg' },
  { label: 'Sugar Land', value: 'Sugar Land' },
  { label: 'Fulshear', value: 'Fulshear' },
];

// ── Shared submit button ──────────────────────────────────────────────────────
function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-2 w-full rounded-md py-3 text-sm font-semibold transition-colors disabled:opacity-60"
      style={{ backgroundColor: '#c9a84c', color: '#1a2b4a' }}
    >
      {loading ? 'Sending...' : label}
    </button>
  );
}

// ── Success / Error messages ──────────────────────────────────────────────────
function SuccessMessage() {
  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
      <p className="text-base font-semibold text-green-700">Message sent successfully!</p>
      <p className="mt-1 text-sm text-green-600">We will get back to you within 24 hours.</p>
    </div>
  );
}

// ── Property Inquiry Form ─────────────────────────────────────────────────────
function PropertyInquiryForm({ propertyName }: { propertyName?: string }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: '', message: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const required = ['name', 'email', 'phone', 'checkIn', 'checkOut', 'guests'];

  function getError(field: string) {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && required.includes(field)) return 'This field is required.';
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email.';
    if (field === 'phone' && val) {
      const digits = val.replace(/\D/g, '');
      if (!((digits.length === 10) || (digits.length === 11 && digits[0] === '1'))) return 'Enter a valid US phone number (10 digits).';
    }
    return undefined;
  }

  const set = (f: keyof typeof form) => (v: string) => setForm(p => ({ ...p, [f]: v }));
  const touch = (f: string) => () => setTouched(p => ({ ...p, [f]: true }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])));
    if (required.some(f => !form[f as keyof typeof form])) return;
    setLoading(true);
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'property', propertyName, ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setServerError('Something went wrong. Please try again or call us directly.');
    } catch {
      setServerError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) return <SuccessMessage />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {propertyName && <p className="text-sm text-gray-600">Inquiry for: <span className="font-semibold text-gray-900">{propertyName}</span></p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" value={form.name} error={getError('name')} onChange={set('name')} onBlur={touch('name')} placeholder="Your full name" />
        <Field id="email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="you@example.com" />
        <PhoneField id="phone" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} />
        <Field id="guests" label="Number of Guests" type="number" value={form.guests} error={getError('guests')} onChange={set('guests')} onBlur={touch('guests')} placeholder="e.g. 4" />
        <Field id="checkIn" label="Check-in Date" type="date" value={form.checkIn} error={getError('checkIn')} onChange={set('checkIn')} onBlur={touch('checkIn')} />
        <Field id="checkOut" label="Check-out Date" type="date" value={form.checkOut} error={getError('checkOut')} onChange={set('checkOut')} onBlur={touch('checkOut')} />
      </div>
      <TextareaField id="message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Any specific requirements or questions?" />
      {serverError && <p className="text-sm text-red-500">{serverError}</p>}
      <SubmitButton loading={loading} label="Send Inquiry" />
    </form>
  );
}

// ── Corporate Inquiry Form ────────────────────────────────────────────────────
function CorporateInquiryForm() {
  const [form, setForm] = useState({ companyName: '', contactName: '', email: '', phone: '', unitsNeeded: '', preferredCity: '', moveInDate: '', leaseDuration: '', message: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const required = ['companyName', 'contactName', 'email', 'phone', 'unitsNeeded', 'moveInDate'];

  function getError(field: string) {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && required.includes(field)) return 'This field is required.';
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email.';
    if (field === 'phone' && val) {
      const digits = val.replace(/\D/g, '');
      if (!((digits.length === 10) || (digits.length === 11 && digits[0] === '1'))) return 'Enter a valid US phone number (10 digits).';
    }
    return undefined;
  }

  const set = (f: keyof typeof form) => (v: string) => setForm(p => ({ ...p, [f]: v }));
  const touch = (f: string) => () => setTouched(p => ({ ...p, [f]: true }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])));
    if (required.some(f => !form[f as keyof typeof form])) return;
    setLoading(true);
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'corporate', ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setServerError('Something went wrong. Please try again or call us directly.');
    } catch {
      setServerError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) return <SuccessMessage />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="companyName" label="Company Name" value={form.companyName} error={getError('companyName')} onChange={set('companyName')} onBlur={touch('companyName')} placeholder="Acme Corp" />
        <Field id="contactName" label="Contact Name" value={form.contactName} error={getError('contactName')} onChange={set('contactName')} onBlur={touch('contactName')} placeholder="Jane Smith" />
        <Field id="corp-email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="jane@acme.com" />
        <PhoneField id="corp-phone" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} />
        <Field id="unitsNeeded" label="Units Needed" type="number" value={form.unitsNeeded} error={getError('unitsNeeded')} onChange={set('unitsNeeded')} onBlur={touch('unitsNeeded')} placeholder="e.g. 3" />
        <SelectField id="preferredCity" label="Preferred City" value={form.preferredCity} options={CITY_OPTIONS} error={getError('preferredCity')} onChange={set('preferredCity')} onBlur={touch('preferredCity')} />
        <Field id="moveInDate" label="Move-in Date" type="date" value={form.moveInDate} error={getError('moveInDate')} onChange={set('moveInDate')} onBlur={touch('moveInDate')} />
        <Field id="leaseDuration" label="Lease Duration" value={form.leaseDuration} error={getError('leaseDuration')} onChange={set('leaseDuration')} onBlur={touch('leaseDuration')} placeholder="e.g. 3 months" required={false} />
      </div>
      <TextareaField id="corp-message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Tell us about your corporate housing needs." />
      {serverError && <p className="text-sm text-red-500">{serverError}</p>}
      <SubmitButton loading={loading} label="Send Inquiry" />
    </form>
  );
}

// ── List Property Form ────────────────────────────────────────────────────────
function ListPropertyForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', propertyAddress: '', bedrooms: '', city: '', message: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const required = ['name', 'email', 'phone', 'propertyAddress', 'bedrooms'];

  function getError(field: string) {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && required.includes(field)) return 'This field is required.';
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email.';
    if (field === 'phone' && val) {
      const digits = val.replace(/\D/g, '');
      if (!((digits.length === 10) || (digits.length === 11 && digits[0] === '1'))) return 'Enter a valid US phone number (10 digits).';
    }
    return undefined;
  }

  const set = (f: keyof typeof form) => (v: string) => setForm(p => ({ ...p, [f]: v }));
  const touch = (f: string) => () => setTouched(p => ({ ...p, [f]: true }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])));
    if (required.some(f => !form[f as keyof typeof form])) return;
    setLoading(true);
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'list-property', ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setServerError('Something went wrong. Please try again or call us directly.');
    } catch {
      setServerError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) return <SuccessMessage />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="lp-name" label="Name" value={form.name} error={getError('name')} onChange={set('name')} onBlur={touch('name')} placeholder="Your full name" />
        <Field id="lp-email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="you@example.com" />
        <PhoneField id="lp-phone" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} />
        <Field id="lp-bedrooms" label="Bedrooms" type="number" value={form.bedrooms} error={getError('bedrooms')} onChange={set('bedrooms')} onBlur={touch('bedrooms')} placeholder="e.g. 3" />
        <div className="sm:col-span-2">
          <Field id="lp-address" label="Property Address" value={form.propertyAddress} error={getError('propertyAddress')} onChange={set('propertyAddress')} onBlur={touch('propertyAddress')} placeholder="123 Main St, Houston, TX 77001" />
        </div>
        <SelectField id="lp-city" label="City" value={form.city} options={CITY_OPTIONS} error={getError('city')} onChange={set('city')} onBlur={touch('city')} />
      </div>
      <TextareaField id="lp-message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Tell us a little about your property." />
      {serverError && <p className="text-sm text-red-500">{serverError}</p>}
      <SubmitButton loading={loading} label="Submit Request" />
    </form>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function InquiryForm({ type, propertyName }: InquiryFormProps) {
  if (type === 'corporate') return <CorporateInquiryForm />;
  if (type === 'list-property') return <ListPropertyForm />;
  return <PropertyInquiryForm propertyName={propertyName} />;
}
