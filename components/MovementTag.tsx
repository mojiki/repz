import { movementLabel } from "@/lib/movement";

/** 選んだ種目の見出しに出すチップ (大分類チップの隣)。指定が無い種目は何も出さない */
export function MovementChip({ movement }: { movement: string | null | undefined }) {
  const label = movementLabel(movement);
  return label ? <span className="chip">{label}</span> : null;
}

/** 種目一覧のボタン内で、種目名の下に小さく出す行。指定が無い種目は何も出さない */
export function MovementLine({ movement }: { movement: string | null | undefined }) {
  const label = movementLabel(movement);
  return label ? (
    <span className="block text-xs font-normal text-muted">{label}</span>
  ) : null;
}
