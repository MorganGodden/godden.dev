import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { projectImageAnchors } from './app/utils/projectImage'

const createBaseSchema = () =>
  z.object({
    title: z.string(),
    description: z.string()
  })

const createButtonSchema = () =>
  z.object({
    label: z.string(),
    icon: z.string().optional(),
    to: z.string().optional(),
    color: z
      .enum(['primary', 'neutral', 'success', 'warning', 'error', 'info'])
      .optional(),
    size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
    variant: z
      .enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link'])
      .optional(),
    target: z.enum(['_blank', '_self']).optional()
  })

const createImageSchema = () =>
  z.object({
    src: z.string().editor({ input: 'media' }),
    alt: z.string()
  })

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: 'index.yml',
      schema: z.object({
        about: createBaseSchema(),
        experience: createBaseSchema().extend({
          items: z.array(
            z.object({
              date: z.string(),
              position: z.string(),
              company: z.object({
                name: z.string(),
                url: z.string(),
                logo: z.string().editor({ input: 'icon' }).optional(),
                color: z.string()
              })
            })
          )
        })
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.yml',
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        image: z.string().editor({ input: 'media' }).optional(),
        imageDark: z.string().editor({ input: 'media' }).optional(),
        imageAnchor: z.enum(projectImageAnchors).optional(),
        url: z.string().nonempty().optional(),
        tags: z.array(z.string()),
        year: z.number(),
        links: z.array(z.object({ label: z.string(), to: z.string() })).optional()
      })
    }),
    pages: defineCollection({
      type: 'page',
      source: [{ include: 'projects.yml' }],
      schema: z.object({
        links: z.array(createButtonSchema())
      })
    }),
    montcs: defineCollection({
      type: 'page',
      source: 'montcs/*.md'
    }),
    about: defineCollection({
      type: 'page',
      source: 'about.yml',
      schema: z.object({
        content: z.object({}),
        images: z.array(createImageSchema())
      })
    })
  }
})
