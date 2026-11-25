import Head from 'next/head';
import Link from 'next/link';

import Layout from '../../components/layout';
import Date from '../../components/date';
import BackButton from '../../components/back-button';

import { getAllPublished } from '../../lib/notion';

import { siteTitle } from '../../utils';

import utilStyles from '../../styles/utils.module.scss';

export default function Blog({ posts }) {
  return (
    <Layout
      title={`${siteTitle} — Blog`}
      description="Artigos de Isabel Rubim sobre trabalho, aprendizado e ideias."
      canonical="https://isarubim.com/blog"
    >
      <Head>
        <title>{siteTitle} — Blog</title>
      </Head>
      <BackButton path='/' label='Início' />
      <nav aria-label="Idioma" className={utilStyles.languageSwitcher}>
        <a className={utilStyles.languageLink} href="/blog" lang="pt-BR" aria-current="page">Português</a>
        <a className={utilStyles.languageLink} href="/en/blog" lang="en">English</a>
      </nav>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h1 className={utilStyles.headingLg}>📝 Blog</h1>
        <ul className={utilStyles.list}>
          {posts.map(({ id, publishedAt, slug, title }) => (
            <li
              className={`${utilStyles.listItem} ${utilStyles.postTitle}`}
              key={id}
            >
              <Link href={`/blog/posts/${slug}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={publishedAt} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const data = await getAllPublished(false);

  return {
    props: {
      posts: data,
    },
    revalidate: 60,
  };
};
