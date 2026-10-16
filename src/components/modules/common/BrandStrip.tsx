import { Picture } from "@/components/ui/Picture";
import { BRAND_LOGOS } from "@/data/constants";

export function BrandStrip() {
  return (
    <div className="brand-strip container" data-reveal="up">
      <p>Trusted by 5+ million people at companies like</p>
      <div>
        {BRAND_LOGOS.map(({ file, alt }) => (
          <Picture
            key={file}
            file={file}
            alt={alt}
          />
        ))}
      </div>
    </div>
  );
}
