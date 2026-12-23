import Link from "next/link";
import type { Listing } from "./catalog";
import { asset } from "@/config/config";
import { Ticket } from "./Passes";

const photos: Record<string, string> = {
  medimeet: asset("rx-basic.png"),
  caretoc: asset("caretoc-rx.png"),
  "weather-cat": asset("weather.png"),
};

export default function List({
  items,
  grid = false,
}: {
  items: Listing[];
  grid?: boolean;
}) {
  return (
    <ul className={grid ? "projects grid" : "projects"}>
      {items.map((p) => (
        <li key={p.slug}>
          <Link
            href={"/work/" + p.slug + "/"}
            className={"project item-" + p.slug}
          >
            <span aria-hidden="true" className="symbol">
              {grid && photos[p.slug] ? (
                <img
                  src={photos[p.slug]}
                  className="thumb"
                  alt=""
                  width="360"
                  height="200"
                />
              ) : grid && (p.slug === "kps" || p.slug === "incheon-airport") ? (
                <span className="mini">
                  <Ticket index={p.slug === "kps" ? 1 : 0} />
                </span>
              ) : p.slug === "medimeet" ? (
                <img
                  src={asset("medimeet.svg")}
                  width="40"
                  height="40"
                  alt=""
                />
              ) : (
                p.code
              )}
            </span>
            <strong>{p.title}</strong>
            <span className="desc">{p.short}</span>
            <span className="years">{p.years}</span>
            <span className="go" aria-hidden="true">
              ↗
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
