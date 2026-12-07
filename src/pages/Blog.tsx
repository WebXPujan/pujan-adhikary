import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { NavBarDemo } from "@/components/NavBarDemo";
import Footer from "@/components/Footer";
import { posts } from "@/content/posts";

export default function Blog() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />
      <main className="mx-auto max-w-6xl px-6 pb-28 pt-36 md:pt-48">
        <div className="grid gap-8 border-b border-border pb-12 md:grid-cols-[1fr_auto] md:items-end md:pb-16">
          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">The journal / By Pujan Adhikary</p>
            <h1 className="font-playfair text-5xl font-light leading-[1.05] md:text-7xl">Notes on design<span className="text-primary">.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">Thoughts on designing thoughtful experiences for an increasingly complex world.</p>
          </div>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Explore the writing <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span>All stories</span>
          <span>{String(posts.length).padStart(2, "0")}</span>
        </div>
        <div className="mt-6">
          {posts.map((post, index) => (
            <article key={post.slug} className="border-t border-border py-8 md:py-12">
              <Link to={`/blog/${post.slug}`} className="group grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16">
                <div className="blog-cover min-h-[250px] md:min-h-[320px]" aria-hidden="true">
                  <span className="blog-cover-label">{post.category}</span>
                  <div className="blog-cover-orbit blog-cover-orbit-one" />
                  <div className="blog-cover-orbit blog-cover-orbit-two" />
                  <span className="blog-cover-center">N<span>º</span></span>
                  <span className="blog-cover-number">{String(index + 1).padStart(2, "0")} / JOURNAL</span>
                </div>
                <div className="flex flex-col items-start justify-center">
                  <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    <span>{post.category}</span><span aria-hidden="true">/</span><span>{post.readingTime}</span>
                    {post.draft && <><span aria-hidden="true">/</span><span>Draft</span></>}
                  </div>
                  <h2 className="mt-5 font-playfair text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">{post.title}</h2>
                  <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{post.description}</p>
                  <span className="mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium">Read story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></span>
                </div>
              </Link>
            </article>
          ))}
          {posts.length === 0 && <p className="border-t border-border py-10 text-muted-foreground">More stories are coming soon.</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
