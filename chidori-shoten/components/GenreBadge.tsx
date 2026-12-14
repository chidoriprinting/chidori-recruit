import { genres, type GenreId } from "@/data/site";
import { Icon } from "./icons";

/** ジャンルの色ラベル（色＋アイコン＋文字） */
export function GenreBadge({ genreId }: { genreId: GenreId }) {
  const g = genres.find((x) => x.id === genreId)!;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
      style={{ background: `${g.color}22`, color: g.dark }}
    >
      <Icon name={g.icon} className="h-3.5 w-3.5" />
      {g.name}
    </span>
  );
}
