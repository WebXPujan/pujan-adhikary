
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { NavBarDemo } from "@/components/NavBarDemo";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";

const mindItems: ArcItem[] = [
  { image: "/mind/car.gif", title: "Travel", href: "/experiments" },
  { image: "/mind/food.gif", title: "Food", href: "/experiments" },
  { image: "/mind/sketch.gif", title: "Sketch", href: "/experiments" },
  { image: "/mind/travel.gif", title: "Explore", href: "/experiments" },
  { image: "/mind/quotes.gif", title: "Thoughts", href: "/experiments" },
];

const beyondItems: ArcItem[] = [
  { image: "/beyond-case/qeleo.webp", title: "Qeleo", href: "/project/qeleo" },
  { image: "/beyond-case/xpertpool-ui.webp", title: "XpertPool", href: "/experiments" },
  { image: "/beyond-case/gw-logo.webp", title: "GW Logo", href: "/experiments" },
  { image: "/beyond-case/ambigram.gif", title: "Ambigram", href: "/experiments" },
  { image: "/beyond-case/low-poly.gif", title: "Low Poly", href: "/experiments" },
  { image: "/beyond-case/cinqsnipe.gif", title: "Cinqsnipe", href: "/experiments" },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <NavBarDemo />
      <main className="min-h-screen overflow-hidden bg-background pb-20 pt-32 text-foreground md:pt-36">
        <div className="mx-auto max-w-screen-xl px-6 text-center">
          <h1 className="mt-4 text-[clamp(8rem,22vw,19rem)] font-light leading-[0.8] tracking-[-0.08em]">
            4<span className="font-playfair italic text-primary">0</span>4
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-2xl">
            Seems like you have been lost. Explore from here.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
            </Link>
            <Link to="/experiments" className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
              Explore Mindverse <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 w-full space-y-4">
          <div>
            <ArcGallery items={mindItems} label="Inside my mind gallery" horizontal autoplaySpeed={-0.45} className="h-64 w-full md:h-72" />
          </div>
          <div>
            
            <ArcGallery items={beyondItems} label="Beyond the case study gallery" horizontal autoplaySpeed={0.45} className="h-64 w-full md:h-72" />
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
