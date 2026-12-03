import { photosIn } from "@/lib/photos";
import { PhotoColumns } from "./PhotoColumns";

export function Life() {
  const photos = photosIn("life").slice(0, 24).map((p) => ({ src: p.src, alt: p.caption || "Photo of Shazan" }));
  return (
    <section id="life" className="section" aria-labelledby="life-title">
      <div className="wrap">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Life</p>
            <h2 id="life-title" className="h-section mt-3">Off the <span className="grad-text grad-aurora">clock.</span></h2>
          </div>
          <p className="lede">Tennis, the California coast, and a reading list that keeps growing.</p>
        </div>

        {photos.length > 2 && <div className="reveal mt-10"><PhotoColumns photos={photos} /></div>}
      </div>
    </section>
  );
}
