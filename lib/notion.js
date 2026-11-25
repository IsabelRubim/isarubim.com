const { Client } = require("@notionhq/client");
const { NotionToMarkdown } = require("notion-to-md");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const n2m = new NotionToMarkdown({ notionClient: notion });

const getPageMetaData = (post) => {
  const properties = post.properties;
  return {
    id: post.id,
    title: properties.Title.title?.[0]?.plain_text ?? "",
    description: properties.Description.rich_text?.[0]?.plain_text ?? "",
    publishedAt: properties.PublishedAt.date?.start ?? null,
    slug:
      properties.Slug.rich_text?.[0]?.plain_text ??
      properties.Slug.formula?.string ??
      "",
    image: properties.Image.rich_text?.[0]?.plain_text ?? "",
  };
};

const getDatabaseId = (english) =>
  english ? process.env.NOTION_ENGLISH_DATABASE_ID : process.env.NOTION_DATABASE_ID;

export const getAllPublished = async (english = false) => {
  const posts = await notion.databases.query({
    database_id: getDatabaseId(english),
    filter: {
      property: "Published",
      checkbox: {
        equals: true,
      },
    },
    sorts: [
      {
        property: "PublishedAt",
        direction: "descending",
      },
    ],
  });

  const allPosts = posts.results;

  return allPosts.map((post) => {
    return getPageMetaData(post);
  });
};

export const getSinglePost = async (slug, english = false) => {
  const slugFilter = english
    ? { rich_text: { equals: slug } }
    : { formula: { string: { equals: slug } } };
  const response = await notion.databases.query({
    database_id: getDatabaseId(english),
    filter: {
      property: "Slug",
      ...slugFilter,
    },
  });

  const page = response.results[0];
  if (!page) return null;
  const metadata = getPageMetaData(page);
  const mdblocks = await n2m.pageToMarkdown(page.id);
  const mdString = n2m.toMarkdownString(mdblocks);

  return {
    ...metadata,
    content: mdString,
  };
};
