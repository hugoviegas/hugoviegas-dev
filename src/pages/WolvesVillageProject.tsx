import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Footer from "@/components/Footer";
import {
  CompactList,
  KeyFacts,
  NextProject,
  PageSection,
  ProjectAssistant,
  ProjectHero,
  pageContainer,
} from "@/components/project/ProjectParts";
import { useLanguage } from "@/hooks/useLanguage";
import { resolveContentImage } from "@/content/images";
import { useContentLang, useCoreContent } from "@/content/store";
import { useProjectDetail } from "@/content/useProjectDetail";
import type { DetailSection } from "@/content/types";
import logo from "@/assets/project-wolves-village.webp";
import roleReveal from "@/assets/wolves-village/role-reveal.webp";
import players from "@/assets/wolves-village/players.webp";
import night from "@/assets/wolves-village/night.webp";
import dawn from "@/assets/wolves-village/dawn.webp";
import vote from "@/assets/wolves-village/vote.webp";
import end from "@/assets/wolves-village/end.webp";

// Real game screens, in the same order as the items of the "screens" section
// (the captions live in the project detail doc, EN and PT).
const SCREENS = [
  { src: roleReveal, width: 770, height: 1604 },
  { src: players, width: 508, height: 1058 },
  { src: night, width: 508, height: 1058 },
  { src: dawn, width: 408, height: 852 },
  { src: vote, width: 408, height: 852 },
  { src: end, width: 538, height: 1126 },
];

const SectionBody = ({ section, children }: { section: DetailSection; children?: ReactNode }) => (
  <>
    {section.body && <p className="mb-4 max-w-[60ch] text-ink-2">{section.body}</p>}
    {children}
  </>
);

// Playable demo confirmed by Hugo. The repository is private, so it is never linked.
const DEMO_URL = "https://wolves.hugoviegas.dev";
const WolvesVillageProject = () => {
  const { t } = useLanguage();
  const lang = useContentLang();
  const detail = useProjectDetail("wolves-village");
  const text = detail?.[lang];
  const { projects } = useCoreContent();
  const card = projects.find((p) => p.id === "wolves-village");
  const next = projects.find((p) => p.id === "big-bang-duel");
  const stack = detail?.stack ?? [];
  const section = (id: string) => text?.sections.find((item) => item.id === id);
  const status = section("status");
  const screens = section("screens");

  // Plain list sections rendered after the status block, in page order.
  const listSections = ["about", "how", "modes", "features"].map(section);
  const closingSections = ["built", "challenges"].map(section);

  const renderList = (item: DetailSection | undefined) =>
    item && (
      <PageSection key={item.id} id={item.id} title={item.title}>
        <SectionBody section={item}>
          <CompactList items={item.items} />
        </SectionBody>
      </PageSection>
    );

  return (
    <div className="relative min-h-screen text-foreground">
      <main id="main-content" tabIndex={-1} className={`${pageContainer} focus:outline-none`}>
        <ProjectHero
          kind={t("nav.projectTypeWolves")}
          title={text?.title ?? t("projectsMenuWolvesVillage")}
          summary={text?.summary}
          // The bundled logo is the fallback if the project doc is not published yet.
          image={(card ? resolveContentImage(card.image) : undefined) ?? logo}
          imageAlt={card?.[lang].imageAlt ?? t("wolvesLogoAlt")}
          actions={
            <>
              <Button asChild variant="primary" size="lg">
                <a href={card?.liveUrl || DEMO_URL} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                  {t("wolvesOpenDemo")}
                </a>
              </Button>
              <p className="inline-flex min-h-11 items-center rounded-lg border border-line-strong bg-card px-4 text-sm font-semibold text-foreground">
                {t("wolvesStatusBadge")}
              </p>
            </>
          }
        />

        <KeyFacts
          facts={[
            { label: t("factType"), value: t("wolvesPlatformsValue") },
            { label: t("factStack"), value: stack.slice(0, 3).join(", ") },
            { label: t("factStatus"), value: t("wolvesStatusValue") },
          ]}
        />

        <PageSection id="status" title={status?.title ?? t("factStatus")}>
          <p className="max-w-[60ch] text-ink-2">{status?.body || t("wolvesStatusNote")}</p>
          <p className="mt-2 max-w-[60ch] text-sm text-ink-3">{t("wolvesDemoNote")}</p>
          {status && status.items.length > 0 && (
            <div className="mt-4">
              <CompactList items={status.items} />
            </div>
          )}
        </PageSection>

        {listSections.map(renderList)}

        {screens && (
          <PageSection id="screens" title={screens.title}>
            <SectionBody section={screens}>
              <ul className="flex snap-x gap-4 overflow-x-auto pb-3">
                {SCREENS.map((shot, index) => (
                  <li key={shot.src} className="w-[200px] shrink-0 snap-start sm:w-[220px]">
                    <figure>
                      <img
                        src={shot.src}
                        alt={screens.items[index] ?? ""}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        className="h-auto w-full rounded-xl border border-border bg-stage shadow-e2"
                      />
                      <figcaption className="mt-2 text-sm text-ink-2">{screens.items[index]}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </SectionBody>
          </PageSection>
        )}

        {closingSections.map(renderList)}

        {text && text.faq.length > 0 && (
          <PageSection id="faq" title={t("bigBangFaqTitle")}>
            <Accordion type="single" collapsible className="grid max-w-[820px] gap-3">
              {text.faq.slice(0, 7).map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`} className="rounded-lg border border-border bg-card px-5 shadow-e2">
                  <AccordionTrigger className="min-h-14 text-left text-base font-semibold text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-7 text-ink-2">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </PageSection>
        )}

        <ProjectAssistant
          projectId="wolves-village"
          titleKey="wolvesAskTitle"
          descriptionKey="wolvesChatDescription"
          suggestionsKey="bigBangSuggestedQuestions"
          safetyKey="wolvesSafetyNote"
          questionKeys={[
            "wolvesQuestionStatus",
            "wolvesQuestionPlay",
            "wolvesQuestionHow",
            "wolvesQuestionModes",
            "wolvesQuestionBuilt",
            "wolvesQuestionStack",
          ]}
        />

        {next && next.detailPath && (
          <NextProject
            to={next.detailPath}
            title={next[lang].title}
            line={next[lang].description}
            image={resolveContentImage(next.image)}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default WolvesVillageProject;
