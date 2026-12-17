import Image from "next/image";
import { getLatestPosts } from "@/lib/facebook";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

const cardClass = "lift flex flex-col overflow-hidden rounded-3xl bg-white";

function PlaceholderPosts() {
  return [0, 1, 2].map((i) => (
    <article key={i} className={cardClass}>
      <div className="flex h-[190px] items-center justify-center bg-sand text-sm text-muted">Post image from Facebook</div>
      <div className="flex flex-col gap-2 p-6">
        <span className="text-[13px] text-muted">[Post date]</span>
        <h3 className="font-display text-[21px] leading-tight font-bold tracking-[-0.01em]">
          [Latest Facebook post appears here once the Page token is added]
        </h3>
      </div>
    </article>
  ));
}

export async function Updates() {
  const posts = await getLatestPosts(3);

  return (
    <section id="updates" className="bg-paper">
      <div className={`${container} flex flex-col gap-9 py-20 sm:py-[104px]`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
            Fresh from our Facebook
          </h2>
          <a
            href={SITE.social.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:text-label"
          >
            Follow us on Facebook
          </a>
        </Reveal>

        <Reveal className="grid gap-[18px] md:grid-cols-3">
          {posts ? (
            posts.map((p) => (
              <article key={p.id} className={`${cardClass} relative`}>
                <div className="relative h-[190px] bg-sand">
                  {p.imageUrl ? (
                    <Image src={p.imageUrl} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <time className="text-[13px] text-muted">{p.date}</time>
                  <h3 className="font-display text-[21px] leading-tight font-bold tracking-[-0.01em]">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:underline">
                      {p.title}
                    </a>
                  </h3>
                </div>
              </article>
            ))
          ) : (
            <PlaceholderPosts />
          )}
        </Reveal>
      </div>
    </section>
  );
}
