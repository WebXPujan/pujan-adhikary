import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';
import ProjectLinkPreview from '@/components/ProjectLinkPreview';
import { TextRevealByWord } from '@/components/ui/text-reveal';
import { projectMedia } from '@/lib/project-media';

const linkClassName = 'text-[length:inherit] font-normal';

function CollaboratorCursor({ progress, label, color, x, y }: {
  progress: MotionValue<number>;
  label: string;
  color: string;
  x: [string, string, string, string];
  y: [string, string, string, string];
}) {
  const left = useTransform(progress, [0, 0.3, 0.7, 1], x);
  const top = useTransform(progress, [0, 0.3, 0.7, 1], y);
  const opacity = useTransform(progress, [0, 0.08, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.div className="absolute" style={{ left, top, opacity, color }}>
      <MousePointer2 className="h-5 w-5 fill-current stroke-white stroke-[1.5]" />
      <span className="ml-4 block w-max rounded-full rounded-tl-none px-2 py-1 text-[10px] font-medium leading-none text-white" style={{ backgroundColor: color }}>
        {label}
      </span>
    </motion.div>
  );
}

function SelectionFrame({ progress, label, color, className, range }: {
  progress: MotionValue<number>;
  label: string;
  color: string;
  className: string;
  range: [number, number, number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const scaleX = useTransform(progress, [range[0], range[1]], [0.2, 1]);

  return (
    <motion.div
      className={`absolute origin-left border border-current ${className}`}
      style={{ color, opacity, scaleX }}
    >
      <span className="absolute -top-5 left-0 text-[10px] font-medium uppercase tracking-wider">{label}</span>
      {['-left-1 -top-1', '-right-1 -top-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((corner) => (
        <span key={corner} className={`absolute h-2 w-2 border border-current bg-background ${corner}`} />
      ))}
      <div className="flex h-full flex-col justify-center gap-2 px-4 opacity-40">
        <span className="h-px w-3/4 bg-current" />
        <span className="h-px w-1/2 bg-current" />
      </div>
    </motion.div>
  );
}

function CollaborativeCanvas({ progress }: { progress: MotionValue<number> }) {
  const reducedMotion = useReducedMotion();
  const gridReveal = useTransform(progress, [0, 0.8], ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)']);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          clipPath: reducedMotion ? 'none' : gridReveal,
          backgroundImage: 'linear-gradient(to right, hsl(var(--foreground) / 0.12) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.12) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 motion-reduce:hidden">
        <SelectionFrame progress={progress} label="Research" color="#8b6fe8" className="left-[4%] top-[15%] h-16 w-[42%] sm:h-20 sm:w-[30%]" range={[0.08, 0.23, 0.52, 0.7]} />
        <SelectionFrame progress={progress} label="Ideas" color="#d46f65" className="bottom-[15%] right-[4%] h-16 w-[42%] sm:h-20 sm:w-[30%]" range={[0.3, 0.45, 0.75, 0.95]} />
        <CollaboratorCursor progress={progress} label="Research" color="#8061d5" x={['-5%', '34%', '45%', '68%']} y={['10%', '22%', '26%', '12%']} />
        <CollaboratorCursor progress={progress} label="Design" color="#d46f65" x={['90%', '69%', '48%', '17%']} y={['85%', '73%', '70%', '85%']} />
        <CollaboratorCursor progress={progress} label="Product" color="#168b80" x={['75%', '58%', '72%', '90%']} y={['-5%', '13%', '23%', '38%']} />
      </div>
    </div>
  );
}

const ProfessionalJourney = () => {
  return (
    <section aria-label="Professional journey" className="bg-stone-200 px-6 py-24 text-foreground dark:bg-black">
      <div className="mx-auto max-w-screen-xl">

        <TextRevealByWord
          className="min-h-[160vh]"
          textClassName="font-playfair font-normal"
          text="From interaction design at Designpac to leading UX at Digital Gurkha, now shaping AI experiences with Qeleo and 7en."
          renderDecoration={(progress) => <CollaborativeCanvas progress={progress} />}
          renderWord={(word) => {
            if (word === 'Qeleo') {
              return <ProjectLinkPreview to="/project/qeleo" {...projectMedia.qeleo} className={linkClassName}>{word}</ProjectLinkPreview>;
            }
            if (word === '7en.') {
              return <><ProjectLinkPreview to="/project/7en" {...projectMedia.seven} className={linkClassName}>7en</ProjectLinkPreview>.</>;
            }
            return word;
          }}
        />
      </div>
    </section>
  );
};

export default ProfessionalJourney;
