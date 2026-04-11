import "dotenv/config";

import prisma from "../lib/prisma";
import { STATIC_KIT_CATEGORIES } from "../lib/content/component-catalog";
import { STATIC_BLOG_POSTS } from "../lib/content/blog-posts";

async function main() {
  for (let ci = 0; ci < STATIC_KIT_CATEGORIES.length; ci++) {
    const cat = STATIC_KIT_CATEGORIES[ci]!;
    const row = await prisma.kitCatalogCategory.upsert({
      where: { slug: cat.id },
      create: {
        slug: cat.id,
        title: cat.title,
        description: cat.description,
        sortOrder: ci,
      },
      update: {
        title: cat.title,
        description: cat.description,
        sortOrder: ci,
      },
    });

    for (let ii = 0; ii < cat.items.length; ii++) {
      const item = cat.items[ii]!;
      await prisma.kitCatalogItem.upsert({
        where: { slug: item.slug },
        create: {
          categoryId: row.id,
          name: item.name,
          slug: item.slug,
          importPath: item.importPath,
          description: item.description,
          preview: item.preview,
          iframeHeight: item.iframeHeight ?? null,
          sortOrder: ii,
        },
        update: {
          categoryId: row.id,
          name: item.name,
          importPath: item.importPath,
          description: item.description,
          preview: item.preview,
          iframeHeight: item.iframeHeight ?? null,
          sortOrder: ii,
        },
      });
    }
  }

  for (const p of STATIC_BLOG_POSTS) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: {
        slug: p.slug,
        title: p.title,
        date: p.date,
        excerpt: p.excerpt,
        body: "",
        published: true,
      },
      update: {
        title: p.title,
        date: p.date,
        excerpt: p.excerpt,
      },
    });
  }
}

main()
  .then(() => {
    console.log("Seed finished.");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
