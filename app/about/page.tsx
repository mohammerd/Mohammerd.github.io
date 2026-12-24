import type { Metadata } from 'next';

import AboutContent from '@/components/About/Sections';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { aboutMarkdown } from '@/data/about';
import { createPageMetadata } from '@/lib/metadata';
import { publishedMarkdown } from '@/lib/published-markdown.mjs';
import { profilePageNode, sectionPageNodes } from '@/lib/schema';
import { AUTHOR_NAME } from '@/lib/utils';

const ABOUT_DESCRIPTION = `Learn about ${AUTHOR_NAME}, a software engineering student and independent AI safety researcher working across agricultural AI and robotics, AI control, quantitative investing, and personal AI.`;

export const metadata: Metadata = createPageMetadata({
  title: 'About',
  description: ABOUT_DESCRIPTION,
  path: '/about/',
});

export default function AboutPage() {
  return (
    <PageWrapper>
      <SchemaGraph
        nodes={sectionPageNodes(
          profilePageNode,
          '/about/',
          'About',
          ABOUT_DESCRIPTION,
        )}
      />
      <section className="about-page">
        <header className="about-header">
          <h1 className="page-title">About</h1>
        </header>
        <AboutContent markdown={publishedMarkdown(aboutMarkdown)} />
      </section>
    </PageWrapper>
  );
}
