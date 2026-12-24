'use client';

import { useState, FocusEvent, FormEvent } from 'react';

type FormType = 'property' | 'corporate' | 'list-property';

interface InquiryFormProps {
  type: FormType;
  propertyName?: string;
}

// ── Shared styled primitives ──────────────────────────────────────────────────

function inputClass(hasError: boolean) {
  return `w-full rounded-md border ${
    hasError ? 'border-red-500' : 'border-[#1a2b4a]/30'
  } bg-white px-3 py-2.5 text-sm text-[#1a2b4a] outline-none transition-shadow focus:border-[#1a2b4a] focus:ring-2 focus:ring-[#1a2b4a]/20`;
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (val: string) => void;
  onBlur: () => void;
  placeholder?: string;
  required?: boolean;
}

function Field({
  id,
  label,
  type = 'text',
  value,
  error,
  onChange,
  onBlur,
  placeholder,
  required = true,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className={inputClass(!!error)}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

interface TextareaFieldProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (val: string) => void;
  onBlur: () => void;
  placeholder?: string;
  required?: boolean;
}

function TextareaField({
  id,
  label,
  value,
  error,
  onChange,
  onBlur,
  placeholder,
  required = false,
}: TextareaFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={id}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className={inputClass(!!error) + ' resize-none'}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: { label: string; value: string }[];
  error?: string;
  onChange: (val: string) => void;
  onBlur: () => void;
  required?: boolean;
}

function SelectField({
  id,
  label,
  value,
  options,
  error,
  onChange,
  onBlur,
  required = false,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={inputClass(!!error)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Property Inquiry Form ─────────────────────────────────────────────────────

function PropertyInquiryForm({ propertyName }: { propertyName?: string }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    message: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  function getError(field: string): string | undefined {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && ['name', 'email', 'phone', 'checkIn', 'checkOut', 'guests'].includes(field)) {
      return 'This field is required.';
    }
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return 'Enter a valid email address.';
    }
    return undefined;
  }

  function set(field: keyof typeof form) {
    return (val: string) => setForm((f) => ({ ...f, [field]: val }));
  }

  function touch(field: string) {
    return () => setTouched((t) => ({ ...t, [field]: true }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(form).map((k) => [k, true]));
    setTouched(allTouched);
    const requiredFields = ['name', 'email', 'phone', 'checkIn', 'checkOut', 'guests'];
    if (requiredFields.some((f) => !form[f as keyof typeof form])) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-sm font-medium text-green-700">
          Thank you! We will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {propertyName && (
        <p className="text-sm text-[#1a2b4a]/70">
          Inquiry for: <span className="font-semibold text-[#1a2b4a]">{propertyName}</span>
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" value={form.name} error={getError('name')} onChange={set('name')} onBlur={touch('name')} placeholder="Your full name" />
        <Field id="email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="you@example.com" />
        <Field id="phone" label="Phone" type="tel" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} placeholder="+1 (713) 000-0000" />
        <Field id="guests" label="Number of Guests" type="number" value={form.guests} error={getError('guests')} onChange={set('guests')} onBlur={touch('guests')} placeholder="e.g. 4" />
        <Field id="checkIn" label="Check-in Date" type="date" value={form.checkIn} error={getError('checkIn')} onChange={set('checkIn')} onBlur={touch('checkIn')} />
        <Field id="checkOut" label="Check-out Date" type="date" value={form.checkOut} error={getError('checkOut')} onChange={set('checkOut')} onBlur={touch('checkOut')} />
      </div>
      <TextareaField id="message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Any specific requirements or questions?" />
      <button
        type="submit"
        className="mt-2 w-full rounded-md bg-[#c9a84c] py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
      >
        Send Inquiry
      </button>
    </form>
  );
}

// ── Corporate Inquiry Form ────────────────────────────────────────────────────

const CITY_OPTIONS = [
  { label: 'Select a city', value: '' },
  { label: 'Houston', value: 'Houston' },
  { label: 'Katy', value: 'Katy' },
  { label: 'Rosenberg', value: 'Rosenberg' },
  { label: 'Sugar Land', value: 'Sugar Land' },
  { label: 'Fulshear', value: 'Fulshear' },
];

function CorporateInquiryForm() {
  const [form, setForm] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    unitsNeeded: '',
    preferredCity: '',
    moveInDate: '',
    leaseDuration: '',
    message: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const required = ['companyName', 'contactName', 'email', 'phone', 'unitsNeeded', 'moveInDate'];

  function getError(field: string): string | undefined {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && required.includes(field)) return 'This field is required.';
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address.';
    return undefined;
  }

  function set(field: keyof typeof form) {
    return (val: string) => setForm((f) => ({ ...f, [field]: val }));
  }

  function touch(field: string) {
    return () => setTouched((t) => ({ ...t, [field]: true }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(form).map((k) => [k, true]));
    setTouched(allTouched);
    if (required.some((f) => !form[f as keyof typeof form])) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-sm font-medium text-green-700">
          Thank you! We will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="companyName" label="Company Name" value={form.companyName} error={getError('companyName')} onChange={set('companyName')} onBlur={touch('companyName')} placeholder="Acme Corp" />
        <Field id="contactName" label="Contact Name" value={form.contactName} error={getError('contactName')} onChange={set('contactName')} onBlur={touch('contactName')} placeholder="Jane Smith" />
        <Field id="corp-email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="jane@acme.com" />
        <Field id="corp-phone" label="Phone" type="tel" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} placeholder="+1 (713) 000-0000" />
        <Field id="unitsNeeded" label="Number of Units Needed" type="number" value={form.unitsNeeded} error={getError('unitsNeeded')} onChange={set('unitsNeeded')} onBlur={touch('unitsNeeded')} placeholder="e.g. 3" />
        <SelectField id="preferredCity" label="Preferred City" value={form.preferredCity} options={CITY_OPTIONS} error={getError('preferredCity')} onChange={set('preferredCity')} onBlur={touch('preferredCity')} />
        <Field id="moveInDate" label="Move-in Date" type="date" value={form.moveInDate} error={getError('moveInDate')} onChange={set('moveInDate')} onBlur={touch('moveInDate')} />
        <Field id="leaseDuration" label="Lease Duration" value={form.leaseDuration} error={getError('leaseDuration')} onChange={set('leaseDuration')} onBlur={touch('leaseDuration')} placeholder="e.g. 3 months" required={false} />
      </div>
      <TextareaField id="corp-message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Tell us about your corporate housing needs." />
      <button
        type="submit"
        className="mt-2 w-full rounded-md bg-[#c9a84c] py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
      >
        Send Inquiry
      </button>
    </form>
  );
}

// ── List Property Form ────────────────────────────────────────────────────────

function ListPropertyForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    propertyAddress: '',
    bedrooms: '',
    city: '',
    message: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const required = ['name', 'email', 'phone', 'propertyAddress', 'bedrooms'];

  function getError(field: string): string | undefined {
    if (!touched[field]) return undefined;
    const val = form[field as keyof typeof form];
    if (!val && required.includes(field)) return 'This field is required.';
    if (field === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address.';
    return undefined;
  }

  function set(field: keyof typeof form) {
    return (val: string) => setForm((f) => ({ ...f, [field]: val }));
  }

  function touch(field: string) {
    return () => setTouched((t) => ({ ...t, [field]: true }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(form).map((k) => [k, true]));
    setTouched(allTouched);
    if (required.some((f) => !form[f as keyof typeof form])) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-sm font-medium text-green-700">
          Thank you! We will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="lp-name" label="Name" value={form.name} error={getError('name')} onChange={set('name')} onBlur={touch('name')} placeholder="Your full name" />
        <Field id="lp-email" label="Email" type="email" value={form.email} error={getError('email')} onChange={set('email')} onBlur={touch('email')} placeholder="you@example.com" />
        <Field id="lp-phone" label="Phone" type="tel" value={form.phone} error={getError('phone')} onChange={set('phone')} onBlur={touch('phone')} placeholder="+1 (713) 000-0000" />
        <Field id="lp-bedrooms" label="Number of Bedrooms" type="number" value={form.bedrooms} error={getError('bedrooms')} onChange={set('bedrooms')} onBlur={touch('bedrooms')} placeholder="e.g. 3" />
        <div className="sm:col-span-2">
          <Field id="lp-address" label="Property Address" value={form.propertyAddress} error={getError('propertyAddress')} onChange={set('propertyAddress')} onBlur={touch('propertyAddress')} placeholder="123 Main St, Houston, TX 77001" />
        </div>
        <SelectField id="lp-city" label="City" value={form.city} options={CITY_OPTIONS} error={getError('city')} onChange={set('city')} onBlur={touch('city')} />
      </div>
      <TextareaField id="lp-message" label="Message" value={form.message} onChange={set('message')} onBlur={touch('message')} placeholder="Tell us a little about your property." />
      <button
        type="submit"
        className="mt-2 w-full rounded-md bg-[#c9a84c] py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
      >
        Submit Request
      </button>
    </form>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function InquiryForm({ type, propertyName }: InquiryFormProps) {
  if (type === 'corporate') return <CorporateInquiryForm />;
  if (type === 'list-property') return <ListPropertyForm />;
  return <PropertyInquiryForm propertyName={propertyName} />;
}
