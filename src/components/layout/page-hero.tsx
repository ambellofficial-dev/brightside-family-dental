import { Container } from "@/components/ui/container";

export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="bg-mint py-14 sm:py-19">
      <Container>
        <div className="mx-auto max-w-[730px]">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-[52px]">
            {title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft sm:text-[19px]">
            {intro}
          </p>
        </div>
      </Container>
    </section>
  );
}
