'use strict';

import { PageLayout } from '@loopar/page';
import { useEffect, useState } from 'react';
import loopar from 'loopar';
import { Button } from '@cn/components/ui/button';
import { Loader2, Printer } from 'lucide-react';

/*
 * Corporate capability statement: a one-page Letter sheet the visitor saves
 * as PDF from the browser's print dialog. Everything on it is read live
 * (controller `statement` action): the wording, service models, strengths,
 * NAICS, business registration and contacts from the website's Capability
 * Statement record (desk), the core capabilities from the published services, and the logo, address
 * and website from Company. A section with nothing to show is left out.
 * Paper uses fixed brand colors: it looks the same in dark mode and on print.
 */

const GREEN = '#164A36';
const LEAF = '#70A933';
const TINT = '#E7F0E3';
const INK = '#1f2a25';
const MUTED = '#55625b';

const NUMBERS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];

// Business registration lines, in order: [field, label].
const REGISTRATION = [
  ['sam_status', 'SAM.gov Registration'],
  ['uei', 'UEI'],
  ['cage_code', 'CAGE Code'],
  ['duns', 'D-U-N-S Number'],
  ['certifications_pending', 'Certifications Pending'],
];

/*
 * `.pwl-cap-*` sizes the paper; on print the site chrome is already hidden
 * (data-print-hide) and the page has no margins.
 */
const SHEET_CSS = `
@page { size: letter portrait; margin: 0; }
.pwl-cap-stage { overflow-x: auto; padding: 1.5rem 1rem 3rem; }
.lp-print-sheet.pwl-cap-sheet {
  box-sizing: border-box; width: 8.5in; min-width: 8.5in; min-height: 11in; padding: 0.35in 0.6in 0.3in; margin: 0 auto;
  display: flex; flex-direction: column; gap: 0.09in; overflow: hidden;
  background: #fff; color: ${INK}; font-size: 9.2pt; line-height: 1.28;
}
.pwl-cap-sheet p { margin: 0; color: ${INK}; font-size: inherit; }
.pwl-cap-sheet h2 {
  margin: 0 0 3pt; color: ${GREEN}; font-size: 10.2pt; font-weight: 800; letter-spacing: 0.03em; text-transform: uppercase;
}
.pwl-cap-sheet ul { margin: 0; padding: 0; list-style: none; }
.pwl-cap-sheet li { position: relative; padding-left: 10pt; margin-bottom: 1.5pt; }
.pwl-cap-sheet li::before { content: "•"; position: absolute; left: 0; color: ${GREEN}; font-weight: 700; }
.pwl-cap-tint { background: ${TINT}; padding: 9pt 11pt; }
.pwl-cap-flow { column-count: 2; column-gap: 0.4in; column-rule: 1pt solid ${TINT}; column-fill: balance; }
.pwl-cap-flow > section { display: block; margin-bottom: 0.1in; }
.pwl-cap-flow > section:last-child { margin-bottom: 0; }
@media print {
  .pwl-cap-stage { overflow: visible; padding: 0; }
  /* Pinned to the page box: the sheet fills the paper exactly, whatever
     paddings or widths the site's page containers have. */
  .lp-print-sheet.pwl-cap-sheet {
    position: fixed; inset: 0; margin: 0;
    width: auto; min-width: 0; height: auto; min-height: 0;
  }
}
`;

function Block({ title, children, className, style }: Record<string, any>) {
  return (
    <section className={className} style={{ breakInside: 'avoid', ...style }}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Street, city and website of the Company record. */
function addressLine(company: Record<string, any> = {}) {
  const street = String(company.address || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).join(', ');
  const city = [[company.city, company.state].filter(Boolean).join(', '), company.postal_code].filter(Boolean).join(' ');
  const website = String(company.website || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  return { address: [street, city].filter(Boolean).join(', '), website };
}

function Statement() {
  const [data, setData] = useState(null);

  // Loaded after mount so SSR and hydration match.
  useEffect(() => {
    let alive = true;
    loopar.call('Pwl Capability Statement', 'statement', { freeze: false })
      .then((r) => alive && setData({ statement: r?.statement || null, services: r?.services || [], company: r?.company || {}, logo: r?.logo || null }))
      .catch(() => alive && setData({ statement: null, services: [], company: {}, logo: null }));
    return () => { alive = false; };
  }, []);

  const ready = data !== null;
  const { statement, services = [], company = {}, logo = null }: Record<string, any> = data || {};
  const { address, website } = addressLine(company);
  const st: Record<string, any> = statement || {};
  const models = st.models || [];
  const contacts = st.contacts || [];
  const companyName = company.company_name || company.legal_name || '';
  const shortName = companyName.split(/\s+/)[0] || '';

  return (
    <div>
      <style>{SHEET_CSS}</style>

      <div className="mx-auto flex max-w-[8.5in] flex-wrap items-center justify-between gap-3 px-4 pt-8" data-print-hide>
        <div>
          <h1 className="text-2xl font-bold">Corporate Capability Statement</h1>
          <p className="text-sm text-muted-foreground">
            Choose “Save as PDF” in the print dialog to download a copy.
          </p>
        </div>
        <Button onClick={() => window.print()} disabled={!ready}>
          <Printer className="mr-2 size-4" /> Save as PDF / Print
        </Button>
      </div>

      <div className="pwl-cap-stage">
        {ready && !statement ? (
          <p className="mx-auto max-w-xl p-6 text-center text-sm text-muted-foreground" data-print-hide>
            This website has no published Capability Statement yet.
          </p>
        ) : (
        <article className="lp-print-sheet pwl-cap-sheet" data-print-sheet>
          <header>
            {logo
              ? <img src={logo} alt={companyName} style={{ height: '0.65in', width: 'auto' }} />
              : <div style={{ fontSize: '20pt', fontWeight: 800 }}>{companyName.toUpperCase()}</div>}
            <p style={{ marginTop: '9pt', color: GREEN, fontSize: '9pt', fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
              Corporate Capability Statement{st.ownership && <>&nbsp;|&nbsp;{st.ownership}</>}
            </p>
            {(st.headline || st.subhead) && (
              <div style={{ marginTop: '5pt', background: GREEN, color: '#fff', padding: '11pt 12pt 10pt' }}>
                {st.headline && <div style={{ fontSize: '14pt', fontWeight: 800, lineHeight: 1.15 }}>{st.headline}</div>}
                {st.subhead && <div style={{ marginTop: '4pt', fontSize: '10.5pt' }}>{st.subhead}</div>}
              </div>
            )}
          </header>

          {st.overview && <p>{st.overview}</p>}

          {models.length > 0 && (
            <Block title={`${NUMBERS[models.length] || models.length} Flexible Service Model${models.length > 1 ? 's' : ''}`}>
              <div style={{ display: 'grid', gap: '5pt' }}>
                {models.map((m) => <p key={m.title}><strong>{m.title}</strong>{m.description && <> — {m.description}</>}</p>)}
              </div>
            </Block>
          )}

          {(st.visibility_title || st.visibility_text) && (
            <Block title={st.visibility_title} className="pwl-cap-tint">
              {st.visibility_text && <p>{st.visibility_text}</p>}
              {st.visibility_closing && <p style={{ marginTop: '4pt', fontWeight: 700 }}>{st.visibility_closing}</p>}
            </Block>
          )}

          {/* One reading flow: the sections fill the left column, then the right. */}
          <div className="pwl-cap-flow">
            <Block title="Core Capabilities">
              {ready
                ? (
                  <div style={{ display: 'grid', gap: '5pt' }}>
                    {services.map(({ title, line }: Record<string, any>) => (
                      <div key={title}>
                        <p style={{ fontWeight: 700 }}>{title}</p>
                        {line && <p>{line}</p>}
                      </div>
                    ))}
                  </div>
                )
                : <Loader2 className="size-5 animate-spin" style={{ color: MUTED }} />}
            </Block>

            {st.differentiators?.length > 0 && (
              <Block title="Competitive Differentiators">
                <ul>{st.differentiators.map((text) => <li key={text}>{text}</li>)}</ul>
              </Block>
            )}
            {st.industries?.length > 0 && (
              <Block title="Industries We Support">
                <p>{st.industries.join(' • ')}</p>
              </Block>
            )}
            {(st.naics_primary || st.naics_additional?.length > 0 || st.certifications_note) && (
              <Block title="NAICS Classifications">
                {st.naics_primary && <p><strong>Primary:</strong> {st.naics_primary}</p>}
                {st.naics_additional?.length > 0 && (
                  <>
                    <p><strong>Additional:</strong></p>
                    {st.naics_additional.map((code) => <p key={code}>{code}</p>)}
                  </>
                )}
                {st.certifications_note && <p style={{ marginTop: '3pt' }}>{st.certifications_note}</p>}
              </Block>
            )}
            {REGISTRATION.some(([field]) => st[field]) && (
              <Block title="Business Registration & Diversity">
                {REGISTRATION.filter(([field]) => st[field]).map(([field, label]) => (
                  <p key={field}><strong>{label}:</strong> {st[field]}</p>
                ))}
              </Block>
            )}
          </div>

          {st.approach?.length > 0 && (
            <Block title="Our Operating Approach" className="pwl-cap-tint">
              <p>{st.approach.join('  →  ')}</p>
            </Block>
          )}

          {(contacts.length > 0 || address || website) && (
            <Block title={shortName ? `Connect with ${shortName}` : 'Contact'} style={{ marginTop: 'auto' }}>
              {contacts.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.22in' }}>
                  {contacts.map((c) => (
                    <div key={c.name}>
                      <p style={{ fontWeight: 700 }}>{c.name}{c.title && <> | {c.title}</>}</p>
                      <p>{[c.email, c.phone].filter(Boolean).join(' • ')}</p>
                    </div>
                  ))}
                </div>
              )}
              {(address || website) && (
                <p style={{ marginTop: '3pt' }}>
                  {address}{address && website && <>&nbsp;|&nbsp;</>}{website && <strong>{website}</strong>}
                </p>
              )}
            </Block>
          )}

          <span style={{ display: 'block', height: '3pt', background: LEAF }} />
        </article>
        )}
      </div>
    </div>
  );
}

const SLOTS = { statement: () => <Statement /> };

export default function PwlCapabilityStatementPage() {
  return <PageLayout slots={SLOTS} />;
}
