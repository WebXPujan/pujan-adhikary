import { useState, type MouseEvent, type ReactNode } from 'react';
import * as HoverCard from '@radix-ui/react-hover-card';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type ProjectLinkPreviewProps = {
  to: string;
  children: ReactNode;
  image: string;
  video?: string;
  className?: string;
};

export default function ProjectLinkPreview({ to, children, image, video, className }: ProjectLinkPreviewProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const translateX = useSpring(x, { stiffness: 100, damping: 15 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) / 2);
  };

  return (
    <HoverCard.Root openDelay={50} closeDelay={100} onOpenChange={(open) => {
      if (open) setVideoFailed(false);
      else x.set(0);
    }}>
      <HoverCard.Trigger asChild>
        <Link
          to={to}
          onMouseMove={handleMouseMove}
          className={cn("inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", className)}
        >
          {children}
        </Link>
      </HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content side="top" align="center" sideOffset={10} collisionPadding={16} className="z-50">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={reducedMotion ? undefined : { x: translateX }}
            className="w-56 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-background p-1 shadow-xl"
          >
            {video && !reducedMotion && !videoFailed ? (
              <video
                src={video}
                poster={image}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="aspect-video w-full rounded-lg object-cover"
                onError={() => {
                  console.error(`Could not load project preview video: ${video}`);
                  setVideoFailed(true);
                }}
              />
            ) : (
              <img src={image} alt="" className="aspect-video w-full rounded-lg object-cover" />
            )}
          </motion.div>
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
