import Link from "next/link";
import type { Listing } from "./catalog";
import { asset } from "@/config/config";
import { Ticket } from "./Passes";

const photos: Record<string, string> = {
  medimeet: "rx-basic.png",
  caretoc: "caretoc-rx.png",
  "weather-cat": "weather.png",
};

function Cover({ slug }: { slug: string }) {
  return (
    <span aria-hidden="true" className="cover">
      {slug === "kps" || slug === "incheon-airport" ? (
        <span className="mini">
          <Ticket index={slug === "kps" ? 1 : 0} />
        </span>
      ) : (
        <img
          src={asset(photos[slug] || "covers/" + slug + ".svg")}
          alt=""
          width="360"
          height="200"
        />
      )}
    </span>
  );
}

export default function List({
  items,
  grid = false,
  featured = false,
}: {
  items: Listing[];
  grid?: boolean;
  featured?: boolean;
}) {
  return (
    <ul
      className={
        grid ? "projects grid" : featured ? "projects featured" : "projects"
      }
    >
      {items.map((p) => (
        <li key={p.slug}>
          <Link
            href={"/work/" + p.slug + "/"}
            className={"project item-" + p.slug}
          >
            {grid && <Cover slug={p.slug} />}
            <strong>{p.title}</strong>
            <span className="desc">{p.short}</span>
            {!featured && <span className="years">{p.years}</span>}
            <span className="go" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
