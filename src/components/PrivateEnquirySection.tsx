import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { VIOLA_INFO } from '../data/violaData';

interface PrivateEnquirySectionProps {
  prefillSubject: string | null;
  onClearPrefill: () => void;
}

const ENQUIRY_TYPES = [
  'Private Acquisition (Buy)',
  'Property Representation (Sell)',
  'Exclusive Collection Briefing',
  'General Private Advisory',
];

export function PrivateEnquirySection({
  prefillSubject,
  onClearPrefill,
}: PrivateEnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    enquiryId: string;
    enquiryType: string;
  } | null>(null);

  useEffect(() => {
    if (!prefillSubject) return;
    setEnquiryType('Exclusive Collection Briefing');
    setMessage((prev) =>
      prev.trim().length > 0
        ? prev
        : `I would like to arrange a confidential conversation regarding ${prefillSubject}.`,
    );
    setConfirmation(null);
    onClearPrefill();
  }, [prefillSubject, onClearPrefill]);

  const validateClient = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Please provide your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (phone.trim().length < 7) {
      return 'Please enter a valid contact phone number.';
    }
    if (message.trim().length < 10) {
      return 'Please include a brief note (at least 10 characters).';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const validationError = validateClient();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          enquiryType,
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        enquiryId?: string;
        enquiryType?: string;
        error?: string;
      };

      if (!response.ok || !payload.enquiryId) {
        setErrorMessage(
          payload.error || 'Unable to record your enquiry at this moment. Please try again.',
        );
        return;
      }

      setConfirmation({
        enquiryId: payload.enquiryId,
        enquiryType: payload.enquiryType || enquiryType,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMessage(
        'Network error while submitting your enquiry. You may also contact us directly via email.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="bg-[#EDE9E1] border-b border-[#171714]/10 py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Editorial Contact & Discretion Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A67]">
                Private Enquiry
              </p>
              <h2
                className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] font-normal leading-[1.06] text-[#171714]"
                style={{ textWrap: 'balance' }}
              >
                Your Next Chapter Begins Here.
              </h2>
              <p className="text-[16px] leading-[1.8] text-[#77736C]">
                Whether seeking an exceptional residence or considering the private representation
                of a significant property, we welcome a discreet, unhurried conversation.
              </p>
            </div>

            <div className="border-t border-[#171714]/15 pt-8 space-y-5">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#77736C]">
                  Direct Correspondence
                </p>
                <a
                  href={`mailto:${VIOLA_INFO.email}`}
                  className="mt-2 inline-flex items-center gap-2.5 text-[16px] text-[#171714] hover:text-[#B69A67] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B69A67]" />
                  <span>{VIOLA_INFO.email}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#77736C]">
                  Digital Home
                </p>
                <a
                  href={VIOLA_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-[15px] text-[#171714] border-b border-[#171714]/25 hover:border-[#B69A67] hover:text-[#B69A67] transition-colors"
                >
                  viola-estates.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Minimalist Editorial Form */}
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#171714]/12 p-7 sm:p-10 lg:p-12">
            {confirmation ? (
              <div className="py-10 space-y-6">
                <div className="w-11 h-11 flex items-center justify-center border border-[#B69A67] text-[#B69A67]">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-3">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#B69A67]">
                    Reference · {confirmation.enquiryId}
                  </p>
                  <h3 className="font-display text-3xl text-[#171714]">
                    Private Enquiry Received.
                  </h3>
                  <p className="text-[15px] leading-[1.8] text-[#77736C]">
                    Your <span className="text-[#171714]">{confirmation.enquiryType}</span>{' '}
                    correspondence has been recorded on the preview server. For immediate external
                    dispatch, you may also write directly to{' '}
                    <a
                      href={`mailto:${VIOLA_INFO.email}`}
                      className="text-[#171714] underline underline-offset-4 hover:text-[#B69A67]"
                    >
                      {VIOLA_INFO.email}
                    </a>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="px-6 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase border border-[#171714] text-[#171714] hover:bg-[#171714] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#77736C]"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#171714]/15 text-[15px] text-[#171714] placeholder:text-[#77736C]/60 focus:outline-none focus:border-[#B69A67] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="enquiry-email"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#77736C]"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#171714]/15 text-[15px] text-[#171714] placeholder:text-[#77736C]/60 focus:outline-none focus:border-[#B69A67] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#77736C]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 / International number"
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#171714]/15 text-[15px] text-[#171714] placeholder:text-[#77736C]/60 focus:outline-none focus:border-[#B69A67] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="enquiry-type"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#77736C]"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#171714]/15 text-[15px] text-[#171714] focus:outline-none focus:border-[#B69A67] transition-colors"
                    >
                      {ENQUIRY_TYPES.map((typeOption) => (
                        <option key={typeOption} value={typeOption}>
                          {typeOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#77736C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred residence criteria, location focus, or representation enquiry..."
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#171714]/15 text-[15px] text-[#171714] placeholder:text-[#77736C]/60 focus:outline-none focus:border-[#B69A67] transition-colors resize-y"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-[13px] text-[#9A3B32]">
                    {errorMessage}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#171714] text-[#F7F5F0] hover:bg-[#B69A67] hover:text-[#171714] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{submitting ? 'SENDING ENQUIRY...' : 'SUBMIT ENQUIRY'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[12px] text-[#77736C]">
                    Treated in strict confidence.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
