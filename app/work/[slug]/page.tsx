import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Sparkles, Layers, ShieldCheck, Terminal } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study | Rayan Zaib`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Case Study | Rayan Zaib`,
      description: project.description,
      url: `https://rayanzaib.vercel.app/work/${project.slug}`,
    },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-emerald-accent/25 selection:text-accent-secondary">
      <Navbar />

      <main className="pt-36 pb-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          
          {/* Back link */}
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-emerald-accent transition-colors mb-10 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Selected Work</span>
          </Link>

          {/* Header */}
          <div className="border-b border-border-graphite pb-10 mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-emerald-accent/10 border border-emerald-accent/25 text-emerald-accent">
                {project.number} / CASE STUDY
              </span>
              <span className="text-xs font-mono uppercase text-text-dim">
                {project.category}
              </span>
              {project.parentBrand && (
                <span className="text-xs font-mono text-accent-secondary px-2 py-0.5 rounded bg-accent-secondary/10 border border-accent-secondary/20">
                  A product of {project.parentBrand}
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-text-primary mb-4">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-text-muted leading-relaxed mb-6 font-medium">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-emerald-accent text-bg-primary hover:opacity-90 shadow-md shadow-emerald-accent/20 transition-all"
                >
                  Launch Live Experience
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href="#contact-inquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-border-graphite bg-bg-card hover:border-emerald-accent/40 text-text-primary transition-all"
              >
                Inquire About Similar Build
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Quick Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 p-6 rounded-2xl border border-border-graphite bg-bg-card/70">
            <div>
              <span className="block text-[11px] font-mono uppercase text-text-dim mb-1">
                Role & Responsibility
              </span>
              <strong className="text-xs text-text-primary font-medium">
                {project.role}
              </strong>
            </div>

            <div>
              <span className="block text-[11px] font-mono uppercase text-text-dim mb-1">
                Project Status
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-accent font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent" />
                {project.status}
              </span>
            </div>

            <div>
              <span className="block text-[11px] font-mono uppercase text-text-dim mb-1">
                Primary Stack
              </span>
              <span className="text-xs text-text-muted">
                {project.techStack.slice(0, 3).join(", ")}
              </span>
            </div>
          </div>

          {/* Case Study Body Content */}
          <div className="space-y-12 text-text-muted leading-relaxed">
            
            {/* The Challenge */}
            <section className="p-8 rounded-2xl border border-border-graphite bg-bg-card">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                <span className="text-emerald-accent">01.</span> The Challenge & Problem Statement
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-text-muted mb-4">
                {project.problem}
              </p>
            </section>

            {/* The Solution */}
            <section className="p-8 rounded-2xl border border-border-graphite bg-bg-card">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                <span className="text-emerald-accent">02.</span> Strategic Solution & Approach
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-text-muted mb-6">
                {project.solution}
              </p>

              <h3 className="text-xs font-mono uppercase tracking-wider text-text-dim mb-3">
                Key Features Delivered
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-text-primary bg-bg-secondary/60 p-3 rounded-xl border border-white/[0.04]">
                    <CheckCircle2 size={15} className="text-emerald-accent shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technical Architecture */}
            <section className="p-8 rounded-2xl border border-border-graphite bg-bg-card">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                <span className="text-emerald-accent">03.</span> Technical Implementation & Stack
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-bg-elevated border border-white/[0.08] text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="text-xs font-mono uppercase tracking-wider text-text-dim mb-3">
                Core Deliverables
              </h3>
              <ul className="space-y-2">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-text-muted">
                    <span className="text-emerald-accent font-mono font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Outcome & Impact */}
            <section className="p-8 rounded-2xl border border-emerald-accent/30 bg-gradient-to-b from-[#0D1511] to-bg-card">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                <span className="text-emerald-accent">04.</span> Outcome & Current Milestone
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {project.impact}
              </p>
            </section>

          </div>

          {/* Case Study Footer CTA */}
          <div className="mt-16 pt-12 border-t border-border-graphite text-center" id="contact-inquiry">
            <h3 className="text-2xl font-bold text-text-primary mb-3">
              Need a similar product or application built?
            </h3>
            <p className="text-sm text-text-muted mb-6 max-w-md mx-auto">
              I can help architect, design, and develop your digital product from ground zero to production.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-emerald-accent to-accent-secondary text-bg-primary hover:opacity-95 shadow-lg shadow-emerald-accent/20 transition-all"
            >
              Start a Conversation
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
