import Image from "next/image";
import { withBasePath } from "@/lib/base-path";
import styles from "./CoutureSection.module.css";

const exhibits = [
  { id: "002", colour: "Blue", silhouette: "Blue sculptural face dress with fluorescent green socks", width: 1086, height: 1448, paperWidth: 960, paperHeight: 1210 },
  { id: "003", colour: "Yellow and orange", silhouette: "Yellow textile face sculpture with an orange outline held in both hands", width: 1024, height: 1536, paperWidth: 1060, paperHeight: 1335 },
];

export function CoutureSection() {
  return (
    <section id="collections" className={styles.section} aria-labelledby="couture-title">
      <div>
        <p className="mono">FASHION</p>
        <h2 id="couture-title">COUTURE 001</h2>
        <p className="mono">SPRING / SUMMER 2027</p>
        <p className={styles.statement}>From watercolour to wearable sculpture.</p>
      </div>
      {exhibits.map((work) => {
        const base = `/media/couture-001/robe-visage-${work.id}`;
        return (
          <figure key={work.id} className={styles.exhibit}>
            <div className={styles.pair}>
              <Image unoptimized src={withBasePath(base + "-silhouette.webp")} alt={work.silhouette} width={work.width} height={work.height} />
              <Image unoptimized src={withBasePath(base + "-watercolour.webp")} alt={work.colour + " face in watercolour on paper"} width={work.paperWidth} height={work.paperHeight} />
            </div>
            <figcaption className="mono">ROBE-VISAGE {work.id}</figcaption>
          </figure>
        );
      })}
      <p className={styles.note}>Collection in development — Concept visualisations.</p>
    </section>
  );
}
