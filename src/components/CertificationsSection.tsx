import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, Maximize2, X } from 'lucide-react';
import { CERTIFICATES, PROFILE, type CertificateItem } from '../data/portfolioData';

export function CertificationsSection() {
  const [zoomedCert, setZoomedCert] = useState<CertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!zoomedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedCert(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomedCert]);

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#D8D3C9] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <h2
          className="font-display text-3xl font-bold tracking-tight text-[#1D2636] md:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Certifications
        </h2>
        <p className="font-display text-xl font-semibold leading-snug text-[#845C2E] md:text-2xl">
          Credentials & Continuous Learning.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-4xl space-y-8">
        {CERTIFICATES.map((cert) => (
          <article
            key={cert.index}
            className="overflow-hidden rounded-2xl border border-[#D8D3C9] bg-[#FFFFFF]"
          >
            {/* Header row */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8D3C9] bg-[#F7F3EB] px-6 py-5 sm:flex-row sm:items-center md:px-8">
              <div className="flex items-start gap-3.5 sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#845C2E]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#1D2636] md:text-xl">
                    <span className="mr-2 font-mono text-base font-medium text-[#845C2E] tabular-nums">
                      {cert.index}.
                    </span>
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#555F6E] md:text-sm">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true" className="mx-2 text-[#B8B1A5]">·</span>
                    <span>Completed {cert.completedDate}</span>
                  </p>
                </div>
              </div>

              <a
                href={cert.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1D2636] px-5 text-sm font-medium text-[#F7F3EB] whitespace-nowrap transition-colors duration-200 hover:bg-[#8A6132]"
              >
                <span>View Certificate</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Uploaded certificate image preview */}
            <div className="bg-[#EFEAE0] p-4 sm:p-6 md:p-8">
              {failedImages[cert.index] ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-[#D8D3C9] bg-[#FFFFFF] p-8 text-center">
                  <Award className="h-10 w-10 text-[#9E7342]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-[#1D2636]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-sm text-[#555F6E]">
                    {cert.issuer} · Completed {cert.completedDate}
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomedCert(cert)}
                  aria-label={`View ${cert.title} certificate fullscreen`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[#D8D3C9] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:border-[#9E7342]"
                >
                  <img
                    src={cert.imageSrc}
                    alt={cert.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [cert.index]: true }))
                    }
                    className="block h-auto w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1D2636]/90 px-3 py-1.5 text-xs font-medium text-[#F7F3EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enlarge</span>
                  </span>
                </button>
              )}
            </div>
          </article>
        ))}

        <div className="text-center">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 border-b border-[#B8B1A5] text-sm font-medium text-[#1D2636] transition-colors duration-200 hover:border-[#8A6132] hover:text-[#8A6132]"
          >
            <span>More Updates on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Fullscreen lightbox viewer */}
      {zoomedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedCert.title}
          onClick={() => setZoomedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D2636]/85 p-4 backdrop-blur-xs md:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomedCert(null)}
            aria-label="Close certificate preview"
            className="fixed top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#455269] bg-[#1D2636] text-[#F7F3EB] transition-colors hover:border-[#D4B082] hover:text-[#D4B082]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="max-h-[90vh] max-w-5xl overflow-hidden rounded-xl border border-[#D8D3C9] bg-[#FFFFFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedCert.imageSrc}
              alt={zoomedCert.imageAlt}
              referrerPolicy="no-referrer"
              className="block max-h-[88vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
