import Head from 'next/head';
import Layout from '../components/layout';
import styles from '../styles/home.module.scss';

const copy = {
  pt: {
    about: 'Sobre', work: 'Atuação', greeting: 'Sou Isabel Rubim, engenheira de software,',
    headline: 'da ideia à entrega.',
    intro: 'Sou engenheira de software sênior, com mais de seis anos de experiência construindo aplicações web escaláveis. Já trabalhei em fintechs, edtechs e startups de impacto social, contribuindo para produtos confiáveis, úteis e preparados para crescer.',
    aboutTitle: 'Experiência e olhar de produto.',
    aboutText: 'Gosto de entender o contexto antes de propor caminhos. Estou sempre aberta a trocar ideias, resolver problemas reais e colaborar em iniciativas que gerem impacto positivo.',
    workTitle: 'RubimTech',
    workText: 'Na RubimTech, conduzo a entrega completa de software: entendo o desafio, ajudo a definir a solução e o escopo, desenvolvo o produto e preparo seu lançamento. Você acompanha cada etapa com comunicação clara, do início à entrega.',
    contact: 'Contato', contactTitle: 'Vamos conversar?',
    language: 'English', langLabel: 'Mudar idioma para inglês',
    blog: 'Blog',
  },
  en: {
    about: 'About', work: 'What I do', greeting: 'I’m Isabel Rubim a software engineer,',
    headline: 'from idea to delivery.',
    intro: 'I’m a senior software engineer with over six years of experience building scalable web applications. I’ve worked across fintech, edtech, and social impact startups, contributing to reliable, useful products built to grow.',
    aboutTitle: 'Experience with a product perspective.',
    aboutText: 'I like to understand the context before suggesting a direction. I’m always open to exchanging ideas, solving real problems, and working on initiatives that make a positive impact.',
    workTitle: 'RubimTech',
    workText: 'At RubimTech, I lead end-to-end software delivery: understanding the challenge, shaping the solution and scope, building the product, and preparing it for launch. I keep communication clear from kickoff through delivery.',
    contact: 'Contact', contactTitle: "Let's talk.",
    language: 'Português', langLabel: 'Change language to Portuguese',
    blog: 'Blog',
  },
};

export default function Home({ lang = 'pt' }) {
  const t = copy[lang];
  const isEnglish = lang === 'en';
  const description = isEnglish
    ? 'Isabel Rubim — thoughtful work, shaped around people and purpose.'
    : 'Isabel Rubim — trabalho com atenção às pessoas e ao que importa.';
  return (
    <Layout
      title="Isabel Rubim"
      description={description}
      canonical={`https://isarubim.com${isEnglish ? '/en' : ''}`}
      locale={isEnglish ? 'en_US' : 'pt_BR'}
    >
      <Head><title>Isabel Rubim</title><meta name="description" content={description} /></Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="Isabel Rubim, início">IR<span>.</span></a>
        <nav aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}>
          <a href="#sobre">{t.about}</a><a href="#atuacao">{t.work}</a>
          <a href={isEnglish ? '/en/blog' : '/blog'}>{t.blog}</a>
          <a className={styles.language} href={lang === 'pt' ? '/en' : '/'} lang={lang === 'pt' ? 'en' : 'pt-BR'} aria-label={t.langLabel}>{t.language}</a>
        </nav>
      </header>
      <div id="top">
        <section className={styles.hero} aria-labelledby="intro-title">
          <p className={styles.eyebrow}>Isabel Rubim · RubimTech</p>
          <h1 id="intro-title">{t.greeting}<br /><span>{t.headline}</span></h1>
          <p className={styles.lead}>{t.intro}</p>
        </section>
        <section className={styles.section} id="sobre">
          <div className={styles.sectionLabel}><span>01</span> {t.about}</div>
          <div className={styles.sectionBody}><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
        </section>
        <section className={styles.section} id="atuacao">
          <div className={styles.sectionLabel}><span>02</span> {t.work}</div>
          <div className={styles.sectionBody}><h2>{t.workTitle}</h2><p>{t.workText}</p></div>
        </section>
        <section className={styles.contact}>
          <p className={styles.eyebrow}>{t.contact}</p><h2>{t.contactTitle}</h2>
          <div className={styles.contactRows}>
            <a href="mailto:isabelaraujorubim@gmail.com">isabelaraujorubim@gmail.com</a>
            <div className={styles.contactSocial}>
              <a href="https://www.linkedin.com/in/isabelrubim/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/IsabelRubim" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
