import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { NavBarDemo } from "@/components/NavBarDemo";
import Footer from "@/components/Footer";
import { posts } from "@/content/posts";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!post) return <NotFound />;
  const { Content } = post;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-6 md:pb-28 md:pt-40">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All stories
        </Link>
        <article>
          <header className="mx-auto max-w-4xl pt-8 md:pt-20">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.17em] text-muted-foreground">
              <span>{post.category}</span><span aria-hidden="true">/</span><span>{post.readingTime}</span>
              {post.draft && <><span aria-hidden="true">/</span><span>Draft</span></>}
            </div>
            <h1 className="mt-6 break-words font-playfair text-4xl leading-[1.1] md:text-6xl lg:text-7xl">{post.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{post.description}</p>
            <div className="mt-10 border-t border-border pt-6 text-sm">
              <span className="font-medium">Pujan Adhikary</span>
              <span className="ml-3 text-muted-foreground">Product designer</span>
            </div>
          </header>
          <div className="blog-cover relative mt-12 min-h-[260px] md:mt-16 md:min-h-[420px]" aria-hidden="true">
            <span className="blog-cover-label">{post.category}</span>
            <div className="blog-cover-orbit blog-cover-orbit-one" />
            <div className="blog-cover-orbit blog-cover-orbit-two" />
            <span className="blog-cover-center">N<span>º</span></span>
            <span className="blog-cover-number">THE JOURNAL / PUJAN ADHIKARY</span>
          </div>
          {post.draft && (
            <div className="mx-auto mt-12 max-w-2xl border-l-2 border-primary bg-muted/50 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Editorial draft.</strong> First-person design decisions and project outcomes need verification; product screenshots are still to be added.
            </div>
          )}
          <div className="blog-article mx-auto mt-12 max-w-2xl">
            <Content />
          </div>
        </article>
        <div className="mx-auto mt-20 flex max-w-2xl flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <p className="font-playfair text-2xl">Thanks for reading.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary">More stories <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
