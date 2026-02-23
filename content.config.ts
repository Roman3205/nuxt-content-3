import { defineCollection, defineContentConfig, z  } from "@nuxt/content";

export default defineContentConfig({
    collections:{
        test: defineCollection({
            type: 'page',
            source: '*.md',
            schema: z.object({
                rawbody: z.string(),
                param: z.string()
            })
        }),
        authors: defineCollection({
            type: 'data',
            source: 'authors/**.json',
            schema: z.object({
        name: z.string(),
        avatar: z.string(),
        url: z.string()
      })
        }),
        posts: defineCollection({
            type: 'data',
            source: 'posts/**.md',
            schema: z.object({
                title: z.string(),
                description: z.string().optional()})
    })}
})