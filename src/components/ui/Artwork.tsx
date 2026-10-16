import Image from "next/image";

const assets = {
  logo: "uG0mDNeyfereFC5Wr6xjlhs7eg.svg",
  check: "MyiDDflDtjFcAfWe5CVCsnys0g.svg",
  employee: "yFzlHpajsR524y7PlIQMrYpN850.png",
  payroll: "6QtsIhAIAVoKvwfFGdNHetokxFM.png",
  people: "G8vp6plF6q5q1s9bLjyorsefMbc.png",
  startup: "9goUU5SCmJvViFQFlsoPTHlmHU.svg",
  recruiting: "DFOLh8TRefk34cGFTrMIt6NgGfQ.svg",
  consulting: "emIlChuEefnDHww31YKwC2izfRw.svg",
  amount: "jyjlrn6GoxA7Wb6M81j6MQeM78.png",
  sent: "5MLRIvXIn4HEL1Jt3fyXeiSgVc.png",
  sparkle: "BZnzPImkkguKpjAOjhd9wS5L9s.svg",
  deduction: "okLNQ3mLuOOkFwTafhXUtVbDc.png",
  taxes: "ssRQDfcSvHLkpENsS2GEM0CLxlw.png",
  pension: "DDkhJ57YoMp2D7OvCq3bvPgKDu4.png",
  total: "8mNkvkPsCUjZbGW0cr1QGzls.png",
  eor: "o5LRWZYQOs6MiWibGVnpttV6hQ.png",
  contractors: "DOutdl58L0nZFJgqn32UMgp0ZQ.png",
  headcount: "TtlAElxJBsKPQwq6p6OzAHjWx14.png",
  workforce: "OdsagmNF7bqWXsTYC1soWGNtiE.png",
  team: "0rXsrgUyLJJcTDf7VwTDpfLBU.png",
  lumessa: "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg",
  brooklyn: "eufoPAVGlMndPb5sykcYMOFNMBg.png",
  novadex: "kA3gzNH3FvjqzXoerZp7GCoLF4.svg",
  martin: "fPn1gWhaKrYhJsxgG938ycJe0.png",
  previous: "pVM7DjPG5m63mqxYceDKwviS0s.svg",
  next: "CX2shO6yPsn06NCh6nU0d4flu1M.svg",
  efficiency: "oWQCTNGUHHV8rVfeVNqfxqf14tg.png",
  payments: "YeHkkYFO1804FFzpVuTM79OTqU.png",
  businesses: "ENZsfF6p6wCJE1UsU2iOxuy8jI.png",
};

export type AssetName = keyof typeof assets;

export function Artwork({
  name,
  alt = "",
  className = "",
  eager = false,
  reveal,
  delay = 0,
}: {
  name: AssetName;
  alt?: string;
  className?: string;
  eager?: boolean;
  reveal?: "up" | "scale";
  delay?: number;
}) {
  return (
    <Image
      src={name === "brooklyn" ? "/avatars/contributor-maya.webp" : name === "martin" ? "/avatars/contributor-david.webp" : `/assets/${assets[name]}`}
      alt={alt}
      width={1000}
      height={1000}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={className}
      data-reveal={reveal}
      data-delay={delay}
      data-damping={reveal === "scale" ? 30 : undefined}
    />
  );
}
