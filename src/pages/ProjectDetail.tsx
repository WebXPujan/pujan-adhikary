import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import QeleoCaseStudy from '@/components/case-studies/QeleoCaseStudy';
import SevenCaseStudy from '@/components/case-studies/SevenCaseStudy';
import DgLearningCaseStudy from '@/components/case-studies/DgLearningCaseStudy';
import NotFound from '@/pages/NotFound';

const caseStudies = {
  qeleo: { label: 'Qeleo Inc. / Product design portfolio', Content: QeleoCaseStudy },
  '7en': { label: '7en.ai / Product design portfolio', Content: SevenCaseStudy },
  'dg-learning': { label: 'Digital Gurkha Academy / UX case study', Content: DgLearningCaseStudy },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const study = id && Object.prototype.hasOwnProperty.call(caseStudies, id)
    ? caseStudies[id as keyof typeof caseStudies]
    : undefined;

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!study) return <NotFound />;
  const { Content } = study;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />
      <main className="bg-background text-foreground">
        <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-32 md:pt-40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
            </Link>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{study.label}</span>
          </div>
          <Content />
        </div>
      </main>
      <Footer />
    </div>
  );
}
