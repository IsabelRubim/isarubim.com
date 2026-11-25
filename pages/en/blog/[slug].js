import Head from 'next/head';

import { getAllPublished, getSinglePost } from '../../../lib/notion';
import Layout from '../../../components/layout';
import Date from '../../../components/date';
import Markdown from '../../../components/markdown';
import Comments from '../../../components/comments';
import BackButton from '../../../components/back-button';
import utilStyles from '../../../styles/utils.module.scss';
import { siteTitle } from '../../../utils';

export default function EnglishPost({ post }) {
  const { title, description, content, publishedAt, slug, image } = post;

  return (
    <Layout
      title={`${title} — ${siteTitle}`}
      description={description}
      image={image}
      canonical={`https://isarubim.com/en/blog/${slug}`}
      locale="en_US"
    >
      <Head>
        <title>{title} — {siteTitle}</title>
      </Head>
      <BackButton path="/en/blog" label="Back to blog" />
      <nav aria-label="Language" className={utilStyles.languageSwitcher}>
        <a className={utilStyles.languageLink} href="/blog" lang="pt-BR">Português</a>
        <a className={utilStyles.languageLink} href="/en/blog" lang="en" aria-current="true">English</a>
      </nav>
      <article>
        <h1 className={utilStyles.title}>{title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={publishedAt} locale="en" />
        </div>
        <Markdown content={content} />
      </article>
      <Comments />
    </Layout>
  );
}

export const getStaticProps = async ({ params }) => {
  const post = await getSinglePost(params?.slug, true);
  if (!post) return { notFound: true };

  return { props: { post }, revalidate: 60 };
};

export const getStaticPaths = async () => {
  const posts = await getAllPublished(true);
  return {
    paths: posts.map(({ slug }) => ({ params: { slug } })),
    fallback: 'blocking',
  };
};
