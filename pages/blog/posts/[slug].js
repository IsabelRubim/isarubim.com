import Head from 'next/head';

import { getSinglePost, getAllPublished } from '../../../lib/notion';

import Layout from '../../../components/layout';
import Date from '../../../components/date';
import Markdown from '../../../components/markdown';
import Comments from '../../../components/comments';
import BackButton from '../../../components/back-button';

import utilStyles from '../../../styles/utils.module.scss';
import { siteTitle } from '../../../utils';

export default function Post({ post }) {
  const { title, description, content, publishedAt, slug, image } = post;

  return (
    <Layout
      title={`${title} — ${siteTitle}`}
      description={description}
      image={image}
      canonical={`https://isarubim.com/blog/posts/${slug}`}
    >
      <Head>
        <title>
          {title} — {siteTitle}
        </title>
      </Head>
      <BackButton path='/blog' label='Voltar ao blog' />
      <nav aria-label="Idioma" className={utilStyles.languageSwitcher}>
        <a className={utilStyles.languageLink} href="/blog" lang="pt-BR" aria-current="true">Português</a>
        <a className={utilStyles.languageLink} href="/en/blog" lang="en">English</a>
      </nav>
      <article>
        <h1 className={utilStyles.title}>{title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={publishedAt} />
        </div>
        <Markdown content={content} />
      </article>
      <Comments />
    </Layout>
  );
}

export const getStaticProps = async ({ params }) => {
  const post = await getSinglePost(params?.slug, false);

  if (!post) return { notFound: true };

  return {
    props: {
      post,
    },
    revalidate: 60,
  };
};

export const getStaticPaths = async () => {
  const posts = await getAllPublished();
  const paths = posts.map(({ slug }) => ({ params: { slug } }));

  return {
    paths,
    fallback: 'blocking',
  };
};
