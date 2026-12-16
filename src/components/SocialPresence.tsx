import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

type SocialPlatform = {
  name: string;
  description: string;
  profile: string;
  profileLabel: string;
  stickyClass: string;
  stickyOffset: number;
  stackWidth: string;
  projects: { title: string; href: string; image: string; video?: boolean }[];
};

const platforms: SocialPlatform[] = [
  {
    name: "YouTube",
    description: "I share design tutorials and break down my process, from building design systems to exploring the details behind digital products.",
    profile: "https://www.youtube.com/@PujanAdhikary",
    profileLabel: "Visit my channel",
    stickyClass: "md:top-28",
    stickyOffset: 112,
    stackWidth: "md:w-[calc(100%-40px)]",
    projects: [
      {
        title: "How to Create a Design System",
        href: "https://www.youtube.com/watch?v=XkKrJo8tzlg",
        image: "https://i.ytimg.com/vi/XkKrJo8tzlg/hqdefault.jpg",
        video: true,
      },
      {
        title: "How to Create a Design System",
        href: "https://www.youtube.com/watch?v=BINj_fM8bXc",
        image: "https://i.ytimg.com/vi/BINj_fM8bXc/hqdefault.jpg",
        video: true,
      },
    ],
  },
  {
    name: "Behance",
    description: "A closer look at my interface design work, from landing pages to web applications and the ideas behind them.",
    profile: "https://www.behance.net/WebXPujan",
    profileLabel: "Visit my Behance",
    stickyClass: "md:top-32",
    stickyOffset: 128,
    stackWidth: "md:w-[calc(100%-20px)]",
    projects: [
      {
        title: "Qeleo Web Landing Page",
        href: "https://www.behance.net/gallery/259978195/Qeleo-Web-Landing-Page",
        image: "https://mir-s3-cdn-cf.behance.net/projects/808/ef3f4c259978195.Y3JvcCwxMDU2LDgyNiwxOTAsMA.jpg",
      },
      {
        title: "Web App Project",
        href: "https://www.behance.net/gallery/61403411/Web-App-Project",
        image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/0e779d61403411.Y3JvcCw4MDUsNjMwLDk1LDIwMDE.jpg",
      },
      {
        title: "LLCU UI Design",
        href: "https://www.behance.net/gallery/61403533/LLCU-UI-Design",
        image: "https://mir-cdn.behance.net/v1/rendition/projects/404_webp/6fbbd261403533.Y3JvcCwxMzY5LDEwNzEsMCwxMw.jpg",
      },
    ],
  },
  {
    name: "Dribbble",
    description: "A space for sharing visual ideas and creative explorations, from brand identities to individual design details.",
    profile: "https://dribbble.com/WebXPujan",
    profileLabel: "Visit my Dribbble",
    stickyClass: "md:top-36",
    stickyOffset: 144,
    stackWidth: "md:w-full",
    projects: [
      {
        title: "Fizzi Brand Identity",
        href: "https://dribbble.com/shots/27961655-Logo-Idea-and-Brand-Identity-for-Probiotic-Drink-Fizzi",
        image: "https://cdn.dribbble.com/userupload/49885244/file/d6c65c38a22e55401c56128106f30699.jpg?crop=0x3132-2040x4662&format=webp&resize=400x300&vertical=center",
      },
    ],
  },
];

const externalLink = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

function StackedSocialCard({ platform, index, animate }: { platform: SocialPlatform; index: number; animate: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${platform.stickyOffset}px`, `start ${platform.stickyOffset - 250}px`],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);

  return (
    <>
      <li ref={ref} aria-hidden="true" className="h-0" />
      <li className={`relative mx-auto mb-6 last:mb-0 md:sticky ${platform.stickyClass} ${platform.stackWidth} [@media(max-height:700px)]:static [@media(max-height:700px)]:w-full focus-within:z-40`}>
        <motion.article
          style={animate && index < platforms.length - 1 ? { scale, transformOrigin: "center top" } : undefined}
          className="overflow-hidden rounded-2xl border-2 border-foreground/60 bg-background shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
        >
          <div className="flex items-start justify-between gap-4 border-b-2 border-foreground/60 px-6 py-4 text-sm md:px-8">
            <span className="font-medium">{platform.name}</span>
            <span className="text-muted-foreground">Social presence <span aria-hidden="true" className="ml-3 font-playfair text-lg italic text-primary">{String(index + 1).padStart(2, "0")}</span></span>
          </div>
          <div className="grid md:grid-cols-2 md:overflow-hidden">
            <div className="flex flex-col items-start p-6 md:p-8">
              <h3 className="text-3xl font-light tracking-tight md:text-4xl lg:text-5xl">{platform.name}</h3>
              <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{platform.description}</p>
              <a href={platform.profile} {...externalLink} className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
                {platform.profileLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
            </div>
            <div className={`grid content-center gap-3 p-6 md:p-8 ${platform.projects.length > 1 ? "grid-cols-3" : "grid-cols-1"}`}>
              {platform.projects.map((project) => (
                <a
                  key={project.href}
                  href={project.href}
                  {...externalLink}
                  className="group min-w-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <div className={`relative overflow-hidden rounded-xl border border-border bg-secondary ${platform.projects.length > 1 ? "aspect-[4/3]" : "aspect-video"}`}>
                    <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-2 text-center text-xs text-muted-foreground">Preview unavailable</span>
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      onError={(event) => {
                        console.error(`Failed to load preview for ${project.title}: ${project.image}`);
                        event.currentTarget.hidden = true;
                      }}
                    />
                    {project.video && (
                      <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-xl">
                        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className="mt-3 flex items-start justify-between gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                    {project.title} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                  </a>
              ))}
            </div>
          </div>
        </motion.article>
      </li>
    </>
  );
}

export default function SocialPresence() {
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [canStack, setCanStack] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (min-height: 701px)");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanStack(media.matches);
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    update();
    updateMotion();
    media.addEventListener("change", update);
    motionPreference.addEventListener("change", updateMotion);
    return () => {
      media.removeEventListener("change", update);
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <section aria-labelledby="social-presence-heading" className="relative bg-background px-6 py-24 md:py-32">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary">Beyond the timeline</p>
            <h2 id="social-presence-heading" className="max-w-2xl text-4xl font-light tracking-tight sm:text-5xl md:text-6xl">
              Creating, sharing,<br />{" "}and <span className="font-playfair italic">connecting</span>.
            </h2>
          </div>
        </div>

        <ol>
          {platforms.map((platform, index) => (
            <StackedSocialCard key={platform.name} platform={platform} index={index} animate={canStack && !reducedMotion} />
          ))}
        </ol>
      </div>
    </section>
  );
}
