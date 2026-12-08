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

// No demo or public repository exists yet, so the page has no external links.
const WolvesVillageProject = () => {
  const { t } = useLanguage();
  const lang = useContentLang();
  const detail = useProjectDetail("wolves-village");
  const text = detail?.[lang];
  const { projects } = useCoreContent();
  const card = projects.find((p) => p.id === "wolves-village");
  const next = projects.find((p) => p.id === "big-bang-duel");
  const stack = detail?.stack ?? [];
  const built = text?.sections.find((item) => item.id === "built");

  return (
    <div className="relative min-h-screen text-foreground">
      <main id="main-content" tabIndex={-1} className={`${pageContainer} focus:outline-none`}>
        <ProjectHero
          kind={t("nav.projectTypeWolves")}
          title={text?.title ?? t("projectsMenuWolvesVillage")}
          summary={text?.summary}
          image={card ? resolveContentImage(card.image) : undefined}
          imageAlt={card?.[lang].imageAlt ?? ""}
          actions={
            <p className="inline-flex min-h-11 items-center rounded-lg border border-line-strong bg-card px-4 text-sm font-semibold text-foreground">
              {t("wolvesStatusBadge")}
            </p>
          }
        />

        <KeyFacts
          facts={[
            { label: t("factType"), value: t("wolvesPlatformsValue") },
            { label: t("factStack"), value: stack.slice(0, 3).join(", ") },
            { label: t("factStatus"), value: t("wolvesStatusValue") },
          ]}
        />

        <PageSection id="status" title={text?.sections.find((item) => item.id === "status")?.title ?? t("factStatus")}>
          <p className="max-w-[60ch] text-ink-2">{t("wolvesStatusNote")}</p>
        </PageSection>

        {built && (
          <PageSection id="built" title={built.title}>
            <CompactList items={built.items} />
          </PageSection>
        )}

        <ProjectAssistant
          projectId="wolves-village"
          titleKey="wolvesAskTitle"
          descriptionKey="wolvesChatDescription"
          suggestionsKey="bigBangSuggestedQuestions"
          safetyKey="wolvesSafetyNote"
          questionKeys={["wolvesQuestionStatus", "wolvesQuestionPlay", "wolvesQuestionStack"]}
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
