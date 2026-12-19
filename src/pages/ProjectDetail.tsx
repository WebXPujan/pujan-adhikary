import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import ProximitySidebar, { type ProximitySection } from '@/components/ProximitySidebar';
import QeleoCaseStudy from '@/components/case-studies/QeleoCaseStudy';
import SevenCaseStudy from '@/components/case-studies/SevenCaseStudy';
import DgLearningCaseStudy from '@/components/case-studies/DgLearningCaseStudy';
import { CaseStudyHeroText } from '@/components/case-studies/CaseStudyHeroText';
import { projectMetadata } from '@/content/projects';
import NotFound from '@/pages/NotFound';

const caseStudies = {
  qeleo: { label: 'Qeleo Inc. / Product design portfolio', Content: QeleoCaseStudy, image: '/qeleo-case-study/image8.png' },
  '7en': { label: '7en.ai / Product design portfolio', Content: SevenCaseStudy, image: '/7en-case-study/banner.png' },
  'dg-learning': { label: 'Digital Gurkha Academy / UX case study', Content: DgLearningCaseStudy, image: undefined },
} satisfies Record<keyof typeof projectMetadata, { label: string; Content: typeof QeleoCaseStudy; image: string | undefined }>;

function useImageAccent(src: string | undefined) {
  const [color, setColor] = useState<string>();

  useEffect(() => {
    setColor(undefined);
    if (!src) return;

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 80;
      canvas.height = 80;
      const context = canvas.getContext('2d');
      if (!context) {
        console.error('Unable to sample the project image: canvas is unavailable.');
        return;
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let red = 0;
      let green = 0;
      let blue = 0;
      let weight = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        const [r, g, b, alpha] = pixels.subarray(i, i + 4);
        const max = Math.max(r, g, b);
        const chroma = max - Math.min(r, g, b);
        if (alpha < 128 || max < 32 || chroma < 20) continue;
        red += r * chroma;
        green += g * chroma;
        blue += b * chroma;
        weight += chroma;
      }
      if (weight === 0) return;

      const multiplier = 220 / Math.max(red / weight, green / weight, blue / weight);
      setColor([red, green, blue].map(channel => Math.round(channel / weight * multiplier)).join(' '));
    };
    image.onerror = () => console.error(`Unable to load project image for the background: ${src}`);
    image.src = src;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  return color;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const study = id && Object.prototype.hasOwnProperty.call(caseStudies, id)
    ? caseStudies[id as keyof typeof caseStudies]
    : undefined;
  const metadata = id && Object.prototype.hasOwnProperty.call(projectMetadata, id)
    ? projectMetadata[id as keyof typeof projectMetadata]
    : undefined;
  const accent = useImageAccent(study?.image);
  const contentRef = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<ProximitySection[]>([]);
  const [showNavigation, setShowNavigation] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  useEffect(() => {
    if (!metadata) return;
    document.title = metadata.title;
    return () => {
      document.title = 'Pujan Adhikary | Senior UX Designer | AI Product Design Expert';
    };
  }, [metadata]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const elements = Array.from(content.querySelectorAll<HTMLElement>('[data-case-section]'));
    setSections(elements.map(element => ({
      id: element.id,
      label: element.dataset.caseSection || '',
    })));

    const updateVisibility = () => {
      const bounds = content.getBoundingClientRect();
      setShowNavigation(bounds.top < window.innerHeight && bounds.bottom > window.innerHeight * 0.3);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [id, study]);

  if (!study) return <NotFound />;
  const { Content } = study;

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <NavBarDemo />
      <main>
        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-background"
            style={{
              backgroundImage: accent
                ? `radial-gradient(ellipse at 15% 15%, rgb(${accent} / 0.2), transparent 50%), radial-gradient(ellipse at 85% 70%, rgb(${accent} / 0.12), transparent 45%)`
                : 'radial-gradient(ellipse at 15% 15%, hsl(var(--primary) / 0.14), transparent 50%), radial-gradient(ellipse at 85% 70%, hsl(var(--primary) / 0.09), transparent 45%)',
            }}
          />
    
        </div>
        <div className="mx-auto max-w-[1000px] px-5 sm:px-6 md:pr-36 xl:px-8 pt-16">
          
          <div ref={contentRef} className="min-w-0">
            <Content />
          </div>
          {sections.length > 0 && showNavigation && (
            <div className="pointer-events-none fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 md:block">
              <ProximitySidebar
                sections={sections}
                side="right"
                className="pointer-events-auto h-auto"
              />
            </div>
          )}
        </div>
      </main>
      <div className="[&>footer]:bg-transparent">
        <Footer />
      </div>
    </div>
  );
}
