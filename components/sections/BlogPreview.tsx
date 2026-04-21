import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/lib/data/blog";

const categoryIcon: Record<string, string> = {
  Legislație: "§",
  Tehnic: "⚙",
  Financiar: "¤",
  Guvernanță: "◇",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ro-RO", {
    month: "long",
    year: "numeric",
  });
}

export function BlogPreview() {
  return (
    <Section id="ghiduri" tone="ivory">
      <SectionHeading
        eyebrow="Ghiduri și articole"
        title="Conținut util pentru comitete și proprietari."
        description="Am transformat experiența din teren în ghiduri scrise clar — pentru președinți care vor să înțeleagă, nu doar să semneze. Primele articole apar în curând."
      />

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="card-premium p-0 overflow-hidden flex flex-col group"
          >
            <div className="relative aspect-[5/3] bg-navy-900 overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(207,174,111,0.28), transparent 55%), linear-gradient(135deg, #0d1b34 0%, #132546 100%)",
                }}
              />
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="relative z-10 h-full flex items-center justify-center font-display text-7xl text-gold-400/90">
                {categoryIcon[post.category] ?? "§"}
              </div>
              <span className="absolute top-4 left-4 z-10 inline-flex items-center rounded-full bg-ivory-50/95 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-navy-700">
                {post.category}
              </span>
            </div>

            <div className="flex flex-col p-6 flex-1">
              <div className="text-xs text-navy-400">
                {formatDate(post.date)} · {post.readTime} de citit
              </div>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug text-navy-900">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-500">
                {post.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center rounded-full bg-navy-900/5 px-2.5 py-1 text-[0.7rem] font-medium text-navy-600 self-start">
                În curând
              </span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
