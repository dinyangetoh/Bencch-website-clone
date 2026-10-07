import { Picture } from "@/components/ui/Picture";

export function BrandStrip() {
  return (
    <div className="brand-strip container" data-reveal="up">
      <p>Trusted by 5+ million people at companies like</p>
      <div>
        {[
          "SoaPRo0jq2nrOtJY6ja9fqRyyY.svg",
          "U4vU4snbqYi3SE8MApOTWXkPCs.svg",
          "ew03tJnLMVEXD4cwN2nFlymH9mE.svg",
          "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg",
        ].map((file, i) => (
          <Picture
            key={file}
            file={file}
            alt={["Quixana", "Aethera", "Zenithia", "Lumessa"][i]}
          />
        ))}
      </div>
    </div>
  );
}
