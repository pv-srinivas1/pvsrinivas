import React, { useState } from 'react';
import { portfolioData } from './portfolioData';

const THEME_CONFIG = {
  nihory_classic: {
    page: 'bg-[#FFFAFA] text-[#54423D]',
    card: 'bg-white border border-stone-200 shadow-sm',
    accent: 'text-[#3742fa]',
    button: 'bg-[#3742fa] hover:bg-[#2a34d6] text-white',
    pill: 'bg-indigo-50 text-[#3742fa]',
    border: 'border-stone-200',
    muted: 'text-[#6e5a54]',
    layout: 'nihory',
  },
  priyanshu_dark: {
    page: 'bg-[#09090b] text-zinc-100',
    card: 'bg-[#111113] border border-zinc-800',
    accent: 'text-emerald-400',
    button: 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950',
    pill: 'bg-zinc-900 border border-zinc-800 text-zinc-200',
    border: 'border-zinc-800',
    muted: 'text-zinc-400',
    layout: 'priyanshu',
  },
  academic_pages: {
    page: 'bg-white text-[#494e52]',
    card: 'bg-slate-50 border border-slate-200',
    accent: 'text-[#2f7f93]',
    button: 'bg-[#2f7f93] hover:bg-[#256677] text-white',
    pill: 'bg-slate-100 text-slate-700',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'sidebar',
  },
  vcard_dark: {
    page: 'bg-[#121212] text-[#fafafa]',
    card: 'bg-[#1e1e1f] border border-[#383838]',
    accent: 'text-[#ffdb70]',
    button: 'bg-[#ffdb70] hover:bg-[#f2cc59] text-[#121212]',
    pill: 'bg-[#2b2b2c] border border-[#383838] text-[#ffdb70]',
    border: 'border-[#383838]',
    muted: 'text-zinc-300',
    layout: 'vcard',
  },
  developer_folio: {
    page: 'bg-white text-slate-800',
    card: 'bg-white border border-slate-200 shadow-sm',
    accent: 'text-[#55198b]',
    button: 'bg-[#55198b] hover:bg-[#431270] text-white',
    pill: 'bg-[#f4f3ff] text-[#55198b]',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  hugo_academic_cv: {
    page: 'bg-[#f8fafc] text-slate-800',
    card: 'bg-white border border-slate-200 shadow-sm',
    accent: 'text-indigo-600',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    pill: 'bg-indigo-50 text-indigo-700',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'sidebar',
  },
  hacker_terminal: {
    page: 'bg-[#050806] text-emerald-300 font-mono',
    card: 'bg-[#0a120d] border border-emerald-500/30',
    accent: 'text-emerald-400',
    button: 'bg-emerald-500 text-black',
    pill: 'bg-emerald-950 border border-emerald-500/30 text-emerald-300',
    border: 'border-emerald-500/30',
    muted: 'text-emerald-400/75',
    layout: 'standard',
  },
  minimalist_tech: {
    page: 'bg-white text-slate-900',
    card: 'bg-slate-50 border border-slate-200',
    accent: 'text-slate-900',
    button: 'bg-slate-900 text-white',
    pill: 'bg-slate-100 text-slate-800',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  creative_modern: {
    page: 'bg-[#090814] text-slate-100',
    card: 'bg-white/5 border border-white/10',
    accent: 'text-fuchsia-400',
    button: 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white',
    pill: 'bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30',
    border: 'border-white/10',
    muted: 'text-slate-300',
    layout: 'standard',
  },
  bento_grid: {
    page: 'bg-[#070b14] text-slate-100',
    card: 'bg-[#0f1629] border border-white/10',
    accent: 'text-blue-400',
    button: 'bg-blue-600 hover:bg-blue-500 text-white',
    pill: 'bg-blue-500/10 border border-blue-500/20 text-blue-300',
    border: 'border-white/10',
    muted: 'text-slate-300',
    layout: 'standard',
  },
  alexa_classic: {
    page: 'bg-[#fbfbfe] text-[#242329]',
    card: 'bg-white border border-violet-100 shadow-sm',
    accent: 'text-[#6e57e0]',
    button: 'bg-[#6e57e0] hover:bg-[#5a43cb] text-white',
    pill: 'bg-violet-50 text-[#6e57e0]',
    border: 'border-violet-100',
    muted: 'text-[#6d6a7c]',
    layout: 'standard',
  },
  chetan_minimal: {
    page: 'bg-white text-[#111111]',
    card: 'bg-neutral-50 border border-neutral-200',
    accent: 'text-black',
    button: 'bg-black text-white',
    pill: 'bg-neutral-100 text-neutral-800',
    border: 'border-neutral-200',
    muted: 'text-neutral-600',
    layout: 'standard',
  },
  dangelo_personal: {
    page: 'bg-[#f4f4f4] text-[#3c3b3b]',
    card: 'bg-white border border-neutral-200',
    accent: 'text-[#2e59a7]',
    button: 'bg-[#2e59a7] text-white',
    pill: 'bg-neutral-100 text-neutral-700',
    border: 'border-neutral-200',
    muted: 'text-neutral-600',
    layout: 'sidebar',
  },
  naresh_3d: {
    page: 'bg-[#030712] text-slate-100',
    card: 'bg-slate-900/90 border border-slate-800',
    accent: 'text-sky-400',
    button: 'bg-sky-600 hover:bg-sky-500 text-white',
    pill: 'bg-slate-800 text-sky-300',
    border: 'border-slate-800',
    muted: 'text-slate-400',
    layout: 'standard',
  },
  cleanfolio: {
    page: 'bg-[#fcfcfc] text-[#555555]',
    card: 'bg-white shadow-md border border-slate-100',
    accent: 'text-[#2978b5]',
    button: 'bg-[#2978b5] text-white',
    pill: 'bg-sky-50 text-[#2978b5]',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  marlon_clean: {
    page: 'bg-white text-[#0e2431]',
    card: 'bg-white border border-slate-200 shadow-sm',
    accent: 'text-[#3e6ff4]',
    button: 'bg-[#3e6ff4] text-white',
    pill: 'bg-blue-50 text-[#3e6ff4]',
    border: 'border-slate-100',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  codebucks_pro: {
    page: 'bg-[#f5f5f5] text-[#1b1b1b]',
    card: 'bg-white border-2 border-[#1b1b1b]',
    accent: 'text-[#B63E96]',
    button: 'bg-[#1b1b1b] text-white',
    pill: 'bg-neutral-100 text-[#B63E96]',
    border: 'border-[#1b1b1b]',
    muted: 'text-neutral-600',
    layout: 'standard',
  },
  rajaprerak_dark: {
    page: 'bg-[#010e1b] text-white',
    card: 'bg-[#09203a] border border-[#133256]',
    accent: 'text-[#12d640]',
    button: 'bg-[#12d640] text-black',
    pill: 'bg-[#09203a] border border-[#133256] text-[#12d640]',
    border: 'border-[#133256]',
    muted: 'text-slate-300',
    layout: 'standard',
  },
  braydon_editorial: {
    page: 'bg-[#F7F7F8] text-slate-900',
    card: 'bg-white border border-[#D6DADE]',
    accent: 'text-[#6C47FF]',
    button: 'bg-[#6C47FF] text-white',
    pill: 'bg-[#E6E2F9] text-[#6C47FF]',
    border: 'border-[#D6DADE]',
    muted: 'text-[#5E5F6E]',
    layout: 'standard',
  },
  abusaid_dev: {
    page: 'bg-[#0d1224] text-white',
    card: 'bg-[#11152c] border border-[#1b2c68]',
    accent: 'text-[#16f2b3]',
    button: 'bg-[#ec4899] text-white',
    pill: 'bg-[#0d1224] border border-[#1b2c68] text-[#16f2b3]',
    border: 'border-[#1b2c68]',
    muted: 'text-slate-300',
    layout: 'standard',
  },
  swiss_grid: {
    page: 'bg-white text-black',
    card: 'bg-white border-2 border-black',
    accent: 'text-[#ff3e00]',
    button: 'bg-black text-white',
    pill: 'border border-black text-black',
    border: 'border-black',
    muted: 'text-neutral-700',
    layout: 'standard',
  },
  spotlight_slate: {
    page: 'bg-[#fafafa] text-zinc-800',
    card: 'bg-white border border-zinc-100',
    accent: 'text-teal-500',
    button: 'bg-zinc-900 text-white',
    pill: 'bg-teal-50 text-teal-700',
    border: 'border-zinc-100',
    muted: 'text-zinc-600',
    layout: 'standard',
  },
};

export default function App() {
  const p = portfolioData;
  const cfg = THEME_CONFIG[p.theme_id] || THEME_CONFIG.bento_grid;
  const extra = p.content_json || {};
  const customLinks = Array.isArray(extra.customLinks) ? extra.customLinks : [];
  const customSections = Array.isArray(extra.customSections) ? extra.customSections : [];
  const [vcardTab, setVcardTab] = useState('about');
  const initials = (p.full_name || 'P').split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join('');

  const links = [
    p.social_links?.github ? { label: 'GitHub', url: p.social_links.github } : null,
    p.social_links?.linkedin ? { label: 'LinkedIn', url: p.social_links.linkedin } : null,
    p.social_links?.twitter ? { label: 'Twitter', url: p.social_links.twitter } : null,
    p.social_links?.website ? { label: 'Website', url: p.social_links.website } : null,
    ...customLinks.filter((l) => l && l.url),
  ].filter(Boolean);

  const renderProjects = () => (
    p.projects?.length > 0 && (
      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {p.projects.map((proj, idx) => (
            <div key={proj.id || idx} className={`rounded-2xl p-6 space-y-3 ${cfg.card}`}>
              <h3 className="text-lg font-bold">{proj.title}</h3>
              <p className={`text-sm leading-relaxed ${cfg.muted}`}>{proj.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {(proj.technologies || []).map((t, i) => (
                  <span key={i} className={`text-xs px-2.5 py-0.5 rounded-md font-semibold ${cfg.pill}`}>{t}</span>
                ))}
              </div>
              <div className={`flex gap-4 text-xs font-bold pt-2 ${cfg.accent}`}>
                {proj.demo_url && <a href={proj.demo_url} target="_blank" rel="noreferrer" className="hover:underline">Live Demo</a>}
                {proj.github_url && <a href={proj.github_url} target="_blank" rel="noreferrer" className="hover:underline">Source Code</a>}
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  );

  const renderExperienceAndEdu = () => (
    (p.experience?.length > 0 || p.education?.length > 0) && (
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {p.experience?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Experience</h2>
            {p.experience.map((exp, i) => (
              <div key={i} className={`rounded-xl p-5 ${cfg.card}`}>
                <h3 className="font-bold">{exp.role}</h3>
                <p className={`text-sm font-semibold ${cfg.accent}`}>{exp.company}</p>
                <p className={`text-xs mt-0.5 ${cfg.muted}`}>{exp.duration}</p>
                <p className={`text-sm mt-2 ${cfg.muted}`}>{exp.description}</p>
              </div>
            ))}
          </div>
        )}
        {p.education?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Education</h2>
            {p.education.map((edu, i) => (
              <div key={i} className={`rounded-xl p-5 ${cfg.card}`}>
                <h3 className="font-bold">{edu.degree}</h3>
                <p className={`text-sm font-semibold ${cfg.accent}`}>{edu.institution}</p>
                <p className={`text-xs mt-0.5 ${cfg.muted}`}>{edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    )
  );

  if (cfg.layout === 'sidebar' || cfg.layout === 'vcard') {
    return (
      <div className={`min-h-screen font-sans ${cfg.page}`}>
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className={`lg:col-span-4 rounded-3xl p-7 space-y-5 lg:sticky lg:top-8 ${cfg.card}`}>
            <div className="text-center space-y-3">
              {p.avatar_url ? (
                <img src={p.avatar_url} alt={p.full_name} className="w-28 h-28 rounded-3xl mx-auto object-cover" />
              ) : (
                <div className={`w-28 h-28 rounded-3xl mx-auto flex items-center justify-center text-3xl font-extrabold ${cfg.button}`}>{initials}</div>
              )}
              <h1 className="text-2xl font-bold">{p.full_name}</h1>
              <p className={`text-sm font-semibold ${cfg.accent}`}>{p.headline}</p>
            </div>
            <div className={`border-t pt-4 space-y-2 text-xs ${cfg.border}`}>
              {p.contact_email && <p>Email: <a href={'mailto:' + p.contact_email} className={cfg.accent}>{p.contact_email}</a></p>}
              {extra.phone && <p>Phone: {extra.phone}</p>}
              {extra.location && <p>Location: {extra.location}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              {links.map((lnk, idx) => (
                <a key={idx} href={lnk.url} target="_blank" rel="noreferrer" className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${cfg.pill}`}>
                  {lnk.label}
                </a>
              ))}
            </div>
          </aside>

          <main className={`lg:col-span-8 rounded-3xl p-7 space-y-8 ${cfg.card}`}>
            {cfg.layout === 'vcard' && (
              <div className="flex flex-wrap gap-2">
                {['about', 'resume', 'portfolio'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setVcardTab(t)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize ${vcardTab === t ? cfg.button : cfg.pill}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            {(cfg.layout !== 'vcard' || vcardTab === 'about') && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold">About</h2>
                <p className={`leading-relaxed ${cfg.muted}`}>{p.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {(p.skills || []).map((s, idx) => (
                    <span key={idx} className={`px-3 py-1 rounded-lg text-xs font-semibold ${cfg.pill}`}>{s}</span>
                  ))}
                </div>
              </section>
            )}
            {(cfg.layout !== 'vcard' || vcardTab === 'portfolio') && renderProjects()}
            {(cfg.layout !== 'vcard' || vcardTab === 'resume') && renderExperienceAndEdu()}
            {p.certifications?.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xl font-bold">Certifications</h2>
                <ul className={`space-y-1 text-sm ${cfg.muted}`}>
                  {p.certifications.map((c, i) => <li key={i}>• {c.name}{c.issuer ? ` — ${c.issuer}` : ''}</li>)}
                </ul>
              </section>
            )}
            {customSections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-xl font-bold">{sec.title}</h2>
                <ul className={`space-y-1 text-sm ${cfg.muted}`}>
                  {(sec.items || []).map((item, j) => <li key={j}>• {item}</li>)}
                </ul>
              </section>
            ))}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans ${cfg.page}`}>
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-14">
        <header className={`flex flex-wrap justify-between items-center gap-6 border-b pb-8 ${cfg.border}`}>
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold">{p.full_name}</h1>
            <p className={`text-lg font-semibold ${cfg.accent}`}>{p.headline}</p>
            {extra.location && <p className={`text-xs ${cfg.muted}`}>{extra.location}</p>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {links.map((lnk, idx) => (
              <a key={idx} href={lnk.url} target="_blank" rel="noreferrer" className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${cfg.pill}`}>
                {lnk.label}
              </a>
            ))}
            {p.contact_email && (
              <a href={'mailto:' + p.contact_email} className={`px-4 py-2 rounded-lg text-sm font-semibold ${cfg.button}`}>
                Contact
              </a>
            )}
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">About Me</h2>
          <p className={`leading-relaxed ${cfg.muted}`}>{p.bio}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {(p.skills || []).map((s, idx) => (
              <span key={idx} className={`px-3 py-1 rounded-md text-xs font-semibold ${cfg.pill}`}>{s}</span>
            ))}
          </div>
        </section>

        {renderProjects()}
        {renderExperienceAndEdu()}

        {p.certifications?.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold">Certifications</h2>
            <ul className={`space-y-1 text-sm ${cfg.muted}`}>
              {p.certifications.map((c, i) => <li key={i}>• {c.name}{c.issuer ? ` — ${c.issuer}` : ''}</li>)}
            </ul>
          </section>
        )}

        {customSections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-bold">{sec.title}</h2>
            <ul className={`space-y-1 text-sm ${cfg.muted}`}>
              {(sec.items || []).map((item, j) => <li key={j}>• {item}</li>)}
            </ul>
          </section>
        ))}

        <footer className={`border-t pt-8 text-center text-xs ${cfg.border} ${cfg.muted}`}>
          {p.contact_email || p.full_name}
        </footer>
      </div>
    </div>
  );
}
