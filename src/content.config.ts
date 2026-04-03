import { defineCollection, z } from "astro:content";

const works = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.string(),
    discipline: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    featured: z.boolean().default(false),
    pages: z.number().optional(),
    coverStyle: z.enum(["equation", "gradient", "image"]).default("gradient"),
    coverImage: z.string().optional(),
    coverImageDisplay: z.enum(["full", "framed", "landscape-framed"]).default("full"),
    coverEquation: z.string().optional(),
    pdfAsset: z.string().optional(),
    externalUrl: z.string().url().optional(),
    plainEnglishSummary: z.string(),
    originalContribution: z.string().optional(),
    useCases: z.array(z.string()).default([]),
    highlights: z
      .array(
        z.object({
          title: z.string(),
          body: z.string()
        })
      )
      .default([])
  })
});

export const collections = { works };
