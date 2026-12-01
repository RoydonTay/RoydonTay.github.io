import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface ArticleSummary {
  id: string;
  title: string;
  slug: string;
  date: string;
  summary: string;
  tags: string[];
  coverImage: string | null;
}

export interface ArticleDetail extends ArticleSummary {
  content: string;
  readingTime: string;
}

interface NotionRichTextItem {
  plain_text?: string;
}

interface NotionTagItem {
  name?: string;
}

interface NotionFileItem {
  external?: { url?: string };
  file?: { url?: string };
}

interface NotionPageProperties {
  Title?: { title?: NotionRichTextItem[] };
  Slug?: { rich_text?: NotionRichTextItem[] };
  Date?: { date?: { start?: string } | null };
  Summary?: { rich_text?: NotionRichTextItem[] };
  Tags?: { multi_select?: NotionTagItem[] };
  Cover?: { url?: string | null; files?: NotionFileItem[] };
}

interface NotionPage {
  id: string;
  cover?: NotionFileItem | null;
  properties?: NotionPageProperties;
}

async function getNotionClients() {
  let apiKey = process.env.NOTION_API_KEY;
  let databaseId = process.env.NOTION_DATABASE_ID;

  if (!apiKey || !databaseId) {
    try {
      const { env } = await getCloudflareContext({ async: true });
      const cfEnv = env as Record<string, string | undefined>;
      apiKey = apiKey || cfEnv.NOTION_API_KEY;
      databaseId = databaseId || cfEnv.NOTION_DATABASE_ID;
    } catch {
      // Not running inside Cloudflare context (e.g., next build).
    }
  }

  if (!apiKey || !databaseId) {
    console.warn("[notion] Missing Notion configuration", {
      hasKey: Boolean(apiKey),
      hasDbId: Boolean(databaseId),
    });
    return null;
  }

  const notion = new Client({ auth: apiKey });
  const n2m = new NotionToMarkdown({ notionClient: notion });

  n2m.setCustomTransformer("embed", async (block) => {
    const embedBlock = block as {
      embed?: { url?: string; caption?: NotionRichTextItem[] };
    };
    const url = embedBlock.embed?.url?.trim();
    if (!url) return "";

    const caption = joinPlainText(embedBlock.embed?.caption);
    const isImageUrl =
      /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(url) ||
      /^https?:\/\/(images\.unsplash\.com|i\.imgur\.com|res\.cloudinary\.com)\//i.test(url);

    if (isImageUrl) {
      return `![${caption}](${url})`;
    }
    return `[${caption || url}](${url})`;
  });

  return { notion, n2m, databaseId };
}

function joinPlainText(items?: NotionRichTextItem[]): string {
  if (!items || items.length === 0) return "";
  return items
    .map((item) => item.plain_text ?? "")
    .join("")
    .trim();
}

function extractCoverImage(page: NotionPage): string | null {
  const coverProp = page.properties?.Cover;
  if (coverProp?.url) {
    return coverProp.url;
  }
  const propFile = coverProp?.files?.[0];
  if (propFile?.external?.url) {
    return propFile.external.url;
  }
  if (propFile?.file?.url) {
    return propFile.file.url;
  }
  if (page.cover?.external?.url) {
    return page.cover.external.url;
  }
  if (page.cover?.file?.url) {
    return page.cover.file.url;
  }
  return null;
}

function mapPageToSummary(page: NotionPage): ArticleSummary {
  const props = page.properties ?? {};
  const title = joinPlainText(props.Title?.title) || "Untitled";
  const slug = joinPlainText(props.Slug?.rich_text) || page.id;
  const date = props.Date?.date?.start ?? "";
  const summary = joinPlainText(props.Summary?.rich_text);
  const tags = (props.Tags?.multi_select ?? [])
    .map((tag) => tag.name ?? "")
    .filter(Boolean);

  return {
    id: page.id,
    title,
    slug,
    date,
    summary,
    tags,
    coverImage: extractCoverImage(page),
  };
}

export function estimateReadingTime(markdown: string): string {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~`|-]/g, " ")
    .trim();

  if (!plainText) return "1 min read";
  const words = plainText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function formatArticleDate(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

async function resolveDataSourceId(notion: Client, databaseId: string): Promise<string> {
  try {
    const db = await notion.databases.retrieve({ database_id: databaseId });
    if ("data_sources" in db && Array.isArray(db.data_sources) && db.data_sources[0]?.id) {
      return db.data_sources[0].id;
    }
  } catch {
    // NOTION_DATABASE_ID may already be a data_source_id rather than a database_id.
  }
  return databaseId;
}

export async function getPublishedPosts(): Promise<ArticleSummary[]> {
  const clients = await getNotionClients();
  if (!clients) {
    return [];
  }

  try {
    const dataSourceId = await resolveDataSourceId(clients.notion, clients.databaseId);
    const response = await clients.notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Published",
        checkbox: { equals: true },
      },
      sorts: [{ property: "Date", direction: "descending" }],
    });

    return response.results
      .filter((item): item is NotionPage & { object: "page" } => "properties" in item)
      .map(mapPageToSummary);
  } catch (error) {
    console.error("Failed to fetch published posts from Notion:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<ArticleDetail | null> {
  const clients = await getNotionClients();
  if (!clients) {
    return null;
  }

  try {
    const dataSourceId = await resolveDataSourceId(clients.notion, clients.databaseId);
    const response = await clients.notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        and: [
          { property: "Published", checkbox: { equals: true } },
          { property: "Slug", rich_text: { equals: slug } },
        ],
      },
      page_size: 1,
    });

    const page = response.results.find(
      (item): item is NotionPage & { object: "page" } => "properties" in item,
    );

    if (!page) {
      return null;
    }

    const mdBlocks = await clients.n2m.pageToMarkdown(page.id);
    const mdString = clients.n2m.toMarkdownString(mdBlocks);
    const content = mdString.parent ?? "";

    return {
      ...mapPageToSummary(page),
      content,
      readingTime: estimateReadingTime(content),
    };
  } catch (error) {
    console.error(`Failed to fetch post "${slug}" from Notion:`, error);
    return null;
  }
}
