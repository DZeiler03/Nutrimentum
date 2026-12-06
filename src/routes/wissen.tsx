import { createFileRoute } from "@tanstack/react-router";
import { useCatalog } from "@/db/catalog-context";

export const Route = createFileRoute("/wissen")({ component: KnowledgePage });

function KnowledgePage() {
  const catalog = useCatalog();
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">Ernährungswissen</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Begrenzen, ohne zu verbieten</h1>
        <p className="mt-3 text-muted">
          Diese Seiten unterscheiden mögliche Quellen von einem konkreten Produkt. Nichts ist pauschal giftig oder verboten. Zahlengrenzen sind nicht hinterlegt. Alle Texte sind Demo ohne importierte Quelle.
        </p>
      </header>
      {catalog.knowledgeTopics.map((topic) => (
        <article key={topic.id} id={topic.id} className="folio p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-serif text-2xl text-forest">{topic.title}</h2>
            <span className="chip">Demo</span>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {topic.blocks.map((block) => (
              <section key={block.h}>
                <h3 className="text-sm font-semibold text-forest">{block.h}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{block.p}</p>
              </section>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
