// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: 'Нүүр хуудас',
      //social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
      sidebar: [
        {
          label: 'Даалгавар',
          items: [
            // Each item here is one entry in the navigation menu.
            { label: 'Даалгаварын мэдээлэл', slug: 'task/01-inf' },
            { label: 'Ажилтны мэдээлэл', slug: 'task/02-emp' },
            { label: 'IT шаардлага', slug: 'task/03-it-requirements' },
            { label: 'Нэмэлт мэдээлэл', slug: 'task/04-additional-info' }
          ],
        },
        {
          label: 'Үйл ажиллагаа 1',
          autogenerate: { directory: 'activity1' },
        },
        {
          label: 'Үйл ажиллагаа 2',
          autogenerate: { directory: 'activity2' },
        },
        {
          label: 'Заавар',
          autogenerate: { directory: 'guides' },
        },
      ],
    }),
  ],
});