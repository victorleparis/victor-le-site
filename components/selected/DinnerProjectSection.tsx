import { dinnerProject, dinnerProjectPrinciple } from "@/content/selected";
import { listCorpusMedia, publicDocument } from "@/lib/media";
import { contact } from "@/content/about";
import { siteConfig } from "@/content/site.config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TiredImageNote } from "@/components/interaction/TiredImageNote";
import styles from "./DinnerProjectSection.module.css";

const SHEET_PDF_PATH = "media/dinner-project/the-dinner-project-victor-le-de-doisy.pdf";

export function DinnerProjectSection() {
  const files = listCorpusMedia("dinner-project");
  const hero = files[0] ?? null;
  const sheetUrl = publicDocument(SHEET_PDF_PATH);

  return (
    <section className={styles.section} id={dinnerProject.id}>
      <SectionHeading id={dinnerProject.id}
        number={dinnerProject.number}
        title={dinnerProject.title}
        years={dinnerProject.years}
        disciplines={dinnerProject.disciplines}
      />
      <div className={styles.feature}>
        <div className={styles.mediaSlot}>
          <MediaFrame
            src={hero?.url}
            alt={dinnerProject.title}
            aspectRatio="4 / 3"
            placeholderLabel="EPISODE 001 — IN PREPARATION"
          />
          {siteConfig.interaction.tiredImageEnabled && <TiredImageNote />}
        </div>
        <p className={styles.principle}>
          {dinnerProjectPrinciple.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        {sheetUrl && (
          <a href={sheetUrl} target="_blank" rel="noreferrer" className={styles.participateLink}>
            PROJECT SHEET ↗
          </a>
        )}
        <div className={styles.footerRow}>
          <span className={styles.openLabel}>OPEN — TO TAKE PART, WRITE TO</span>
          <a href={`mailto:${contact.email}`} className={styles.participateLink}>
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
