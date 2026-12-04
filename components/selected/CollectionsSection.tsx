import { ShareLink } from "@/components/ui/ShareLink";
import { collectionsIntro, collectionsBoards } from "@/content/selected";
import { listCorpusMedia, pickByName, fileDimensions } from "@/lib/media";
import { CollectionLightbox } from "./CollectionLightbox";
import styles from "./CollectionsSection.module.css";

export function CollectionsSection() {
  const files = listCorpusMedia("collections");
  const groups = collectionsBoards
    .map((group) => ({ name: group.name, boards: pickByName(files, group.filenames) }))
    .filter((group) => group.boards.length > 0);

  return (
    <section className={styles.section} id="fashion-archive">
      <h2>FASHION — PREVIOUS WORKS &amp; STUDIES<ShareLink id="fashion-archive" title="Fashion archive" /></h2>
      <p className={styles.intro}>{collectionsIntro}</p>
      {groups.map((group) => (
          <div className={styles.group} key={group.name}>
            <h3 className={styles.groupName}>{group.name}</h3>
            <div className={styles.boards}>
              {group.boards.map((board) => {
                const dim = fileDimensions(board);
                return (
                  <CollectionLightbox
                    key={board.filename}
                    src={board.url}
                    alt={`${group.name} — ${board.filename.replace(/\.[^.]+$/, "")}`}
                    aspectRatio={dim ? `${dim.width} / ${dim.height}` : "2 / 3"}
                  />
                );
              })}
            </div>
          </div>
      ))}
      <div className={styles.group}>
        <h3 className={styles.groupName}>Guardian</h3>
        <p>Guardian 1 and Guardian 2 — wearable works.</p>
      </div>
      <div className={styles.group}>
        <h3 className={styles.groupName}>Sageum B</h3>
        <p>Study for five looks with textile figures held or manipulated by the models.</p>
      </div>
    </section>
  );
}
