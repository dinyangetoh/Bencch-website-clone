import { createElement } from "react";

export function RichText({
  blocks,
}: {
  blocks: { tag: string; text: string }[];
}) {
  return (
    <>
      {blocks.map((block, i) =>
        createElement(
          block.tag === "li"
            ? "p"
            : ["h2", "h3", "h4"].includes(block.tag)
              ? block.tag
              : "p",
          {
            key: i,
            className: block.tag === "li" ? "rich-list-item" : undefined,
          },
          block.text,
        ),
      )}
    </>
  );
}
