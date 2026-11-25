import Head from 'next/head';
import Link from 'next/link';

import Layout from '../../../components/layout';
import Date from '../../../components/date';
import BackButton from '../../../components/back-button';
import { getAllPublished } from '../../../lib/notion';
import { siteTitle } from '../../../utils';
import utilStyles from '../../../styles/utils.module.scss';

export default function EnglishBlog({ posts }) {
  return (
    <Layout
      title={`${siteTitle} — Blog`}
      description="Articles by Isabel Rubim about work, learning, and ideas."
      canonical="https://isarubim.com/en/blog"
      locale="en_US"
    >
      <Head>
        <title>{siteTitle} — Blog</title>
      </Head>
      <BackButton path="/en" label="Home" />
      <nav aria-label="Language" className={utilStyles.languageSwitcher}>
        <a className={utilStyles.languageLink} href="/blog" lang="pt-BR">Português</a>
        <a className={utilStyles.languageLink} href="/en/blog" lang="en" aria-current="page">English</a>
      </nav>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h1 className={utilStyles.headingLg}>📝 Blog</h1>
        <ul className={utilStyles.list}>
          {posts.map(({ id, publishedAt, slug, title }) => (
            <li
              className={`${utilStyles.listItem} ${utilStyles.postTitle}`}
              key={id}
            >
              <Link href={`/en/blog/${slug}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={publishedAt} locale="en" />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}

export const getStaticProps = async () => ({
  props: { posts: await getAllPublished(true) },
  revalidate: 60,
});
