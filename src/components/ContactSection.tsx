import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API may be blocked in restricted iframes; leave link usable.
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName.trim()
        ? `Portfolio inquiry from ${senderName.trim()}`
        : 'Portfolio inquiry',
    );
    const bodyLines = [
      message.trim() || 'Hello Jeyachandran,',
      '',
      senderName.trim() ? `— ${senderName.trim()}` : '',
      senderEmail.trim() ? `Reply to: ${senderEmail.trim()}` : '',
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
    window.setTimeout(() => setDraftPrepared(false), 3500);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#1D2636] text-[#F7F3EB]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#D4B082] md:text-4xl">
                Contact
              </h2>
              <p
                className="font-display text-2xl font-bold tracking-tight text-[#F7F3EB] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Let’s connect for front-end internships and collaborations.
              </p>
              <p className="max-w-md text-base leading-relaxed text-[#D8D3C9] tracking-[0.01em]">
                Based in {PROFILE.location}. Reach out directly by email, phone, or through my
                GitHub and LinkedIn profiles.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[#313D52] border-y border-[#313D52]">
              {/* Email row */}
              <div className="flex items-center justify-between gap-4 py-5">
                <a
                  href={PROFILE.emailHref}
                  className="group flex items-center gap-3 text-sm font-medium text-[#F7F3EB] transition-colors hover:text-[#D4B082] md:text-base min-w-0"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C8C0B2] group-hover:text-[#D4B082]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-[#455269] px-3 text-xs font-medium text-[#F7F3EB] transition-colors hover:border-[#D4B082] hover:text-[#D4B082]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4B082]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="flex items-center justify-between gap-4 py-5">
                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center gap-3 text-sm font-medium text-[#F7F3EB] transition-colors hover:text-[#D4B082] md:text-base tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C8C0B2] group-hover:text-[#D4B082]" aria-hidden="true" />
                  <span>{PROFILE.phoneRaw}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-[#455269] px-3 text-xs font-medium text-[#F7F3EB] transition-colors hover:border-[#D4B082] hover:text-[#D4B082]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4B082]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social links */}
              <div className="flex flex-wrap items-center gap-8 py-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F3EB] border-b border-[#455269] pb-0.5 transition-colors hover:border-[#D4B082] hover:text-[#D4B082]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F3EB] border-b border-[#455269] pb-0.5 transition-colors hover:border-[#D4B082] hover:text-[#D4B082]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Direct mailto draft composer */}
          <div className="rounded-2xl border border-[#313D52] bg-[#253042] p-6 md:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#F7F3EB]">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm text-[#C8C0B2]">
              Draft your note below to open it directly in your email client addressed to{' '}
              {PROFILE.email}.
            </p>

            <form onSubmit={handleComposeMailto} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#D8D3C9]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 h-11 w-full rounded-lg border border-[#455269] bg-[#1D2636] px-3.5 text-sm text-[#F7F3EB] placeholder-[#949DA8] transition-colors focus:border-[#D4B082] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#D8D3C9]"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 h-11 w-full rounded-lg border border-[#455269] bg-[#1D2636] px-3.5 text-sm text-[#F7F3EB] placeholder-[#949DA8] transition-colors focus:border-[#D4B082] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#D8D3C9]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity or project..."
                  className="mt-2 w-full resize-none rounded-lg border border-[#455269] bg-[#1D2636] px-3.5 py-3 text-sm text-[#F7F3EB] placeholder-[#949DA8] transition-colors focus:border-[#D4B082] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#9E7342] px-6 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#B2834D]"
                >
                  <span>Open Email Draft</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {draftPrepared && (
                  <p className="text-xs font-medium text-[#D4B082]" role="status">
                    Opening your default email app.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
