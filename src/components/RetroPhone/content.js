import { profile, experience as jobs, projects as allProjects, education, certifications } from '../../data/resume';

export const about = {
  name: profile.shortName,
  nick: profile.nick,
  role: profile.role,
  headline: profile.headline,
  city: profile.city,
  bio: profile.summary,
  education: `${education.degree}, ${education.school} (${education.period})`,
  languages: 'Português nativo, inglês intermediário-avançado',
  certifications,
};

export const experience = jobs.map((job) => ({
  company: job.company,
  note: job.note,
  period: `${job.start} – ${job.end}`,
  role: job.role,
  place: job.place,
  items: job.short,
}));

export const projects = allProjects.map((p) => ({
  name: p.name,
  tag: p.note ?? p.link ?? '',
  stack: p.stack,
  text: p.name === 'Portfólio interativo' ? `${p.text} E este celular aqui.` : p.text,
}));

export const contacts = [
  { label: 'WhatsApp', value: profile.phone, href: `https://wa.me/${profile.phoneIntl.slice(1)}` },
  { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'in/madu-viana', href: `https://www.${profile.linkedin}/` },
  { label: 'GitHub', value: profile.github, href: `https://${profile.github}` },
];
