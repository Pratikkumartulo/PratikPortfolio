import { profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { skills } from '../data/skills'
import { experience } from '../data/experience'
import { useGsap } from '../hooks/useGsap'
import { useMeta } from '../hooks/useMeta'
import { gsap, revealOnScroll } from '../utils/animations'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ProjectGrid from '../components/ProjectGrid'
import ContactForm from '../components/ContactForm'
import Socials from '../components/Socials'
import { scramble } from '../utils/scramble'
import Marquee from '../components/Marquee'
import TypingLine from '../components/TypingLine'
import FillText from '../components/FillText'

export default function Home() {
  useMeta('', profile.intro)
  const ref = useGsap((el, { reduced }) => {
    if (reduced) return
    el.querySelectorAll('.hero__meta, .hero__line > span').forEach((n, i) =>
      gsap.delayedCall(0.15 + i * 0.14, () => scramble(n, { duration: 0.9 })))
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.hero__line span', { yPercent: 110, duration: 1, stagger: 0.12 })
      .from('.hero__fade', { opacity: 0, y: 16, duration: 0.7, stagger: 0.08 }, '-=0.5')
        const accentLine = el.querySelector('.hero__line .accent')
    gsap.timeline({ repeat: -1, repeatDelay: 6, delay: 5 })
      .call(() => scramble(accentLine, { duration: 0.6 }))
    revealOnScroll(el)
  })
  const grouped = ['work', 'placement', 'achievement', 'certification']

  return (
    <div ref={ref}>
      <section id="top" className="hero">
        <p className="hero__meta hero__fade">{profile.location} · {profile.role}</p>
        <div className="hero__top">
          <h1 aria-label={profile.headline.join(' ')}>
            {profile.headline.map((l, i) => (
              <span className="hero__line" key={l} aria-hidden="true"><span className={i === 2 ? 'accent' : ''}>{l}</span></span>
            ))}
          </h1>
          {profile.potrait && (
            <figure className="hero__photo hero__fade">
              <img src={profile.potrait} alt={profile.photoAlt} width="600" height="750" />
            </figure>
          )}
        </div>
        <div className="hero__foot">
            <div className="hero__about">
              <TypingLine />
              <p className="hero__fade hero__intro">{profile.intro}</p>
            </div>
          <div className="hero__cta hero__fade">
            <Button href="#work" onClick={(e) => { e.preventDefault(); document.getElementById('work').scrollIntoView({ behavior: 'smooth' }) }}>Explore my work</Button>
            <Button variant="ghost" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) }}>Get in touch</Button>
          </div>
        </div>
      </section>
      <Marquee />
      <section id="work" className="section" aria-labelledby="work-h">
        <SectionHeading id="work-h" title="Selected work" note="Projects across full-stack, backend and machine learning." />
        <ProjectGrid projects={featuredProjects} />
        <p className="more" data-reveal><Button to="/work" variant="ghost">View all projects</Button></p>
      </section>

      <section id="about" className="section about" aria-labelledby="about-h">
        <div className="about__side">
          <SectionHeading id="about-h" title="About" />
          {profile.photo && (
            <figure className="portrait" data-reveal>
              <img src={profile.photo} alt={profile.photoAlt} loading="lazy" width="600" height="750" />
            </figure>
          )}
          <p className="edu" data-reveal><strong>{profile.education.degree}</strong><br />{profile.education.school}<br /><span className="muted">{profile.education.detail}</span></p>
        </div>
        <div className="about__body">
          {profile.about.map((p) => <FillText key={p} text={p} className="lead" />)}
          <h3 className="sub" data-reveal>Skills</h3>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group} data-reveal><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="experience" className="section" aria-labelledby="exp-h">
        <SectionHeading id="exp-h" title="Experience and achievements" />
        <ul className="xp">
          {grouped.flatMap((t) => experience.filter((e) => e.type === t)).map((e) => (
            <li key={e.title} data-reveal>
              <span className="xp__type muted">{{ work: 'Experience', placement: 'Placement', achievement: 'Achievement', certification: 'Certification' }[e.type]}</span>
              <div><h3>{e.title}</h3><p className="muted">{e.org}{e.note ? ` · ${e.note}` : ''}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-h">
        <h2 id="contact-h" className="contact__title" data-reveal>{profile.contactHeadline}</h2>
        <div className="contact__cols">
          <div data-reveal><p className="lead">{profile.contactText}</p><Socials /></div>
          <div data-reveal><ContactForm /></div>
        </div>
      </section>
    </div>
  )
}
