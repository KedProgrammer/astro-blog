import { defineCollection, reference, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      description: z.string(),
      image: image(),

      // Relación
      // author: z.string(),
      //
      // Relación
      author: reference('author'),
      tags: z.array(z.string()),
    }),
});


const authorCollection = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      avatar: image(),
      name: z.string(),
    }),
});


export const collections = {
  blog: blogCollection
  author: authorCollection
};
