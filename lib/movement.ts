/**
 * 種目の「動き」のジャンル。DB (exercises.movement) には key を保存し、表示名はここで持つ。
 * どれにも当てはまらない種目 (単関節種目など) は null で、何も表示しない。
 * クライアントコンポーネントからも使うので prisma は import しない。
 */
export const MOVEMENTS = [
  { key: "horizontal_press", label: "ホリゾンタルプレス" },
  { key: "horizontal_pull", label: "ホリゾンタルプル" },
  { key: "vertical_press", label: "バーチカルプレス" },
  { key: "vertical_pull", label: "バーチカルプル" },
  { key: "hip_hinge", label: "ヒップヒンジ" },
  { key: "squat", label: "スクワット" },
] as const;

export type MovementKey = (typeof MOVEMENTS)[number]["key"];

/** 表示名。未設定・未知の値は null */
export function movementLabel(key: string | null | undefined): string | null {
  return MOVEMENTS.find((m) => m.key === key)?.label ?? null;
}

/** 外部からの値を保存用に丸める (未知の値・空文字は null = 指定なし) */
export function toMovement(value: string | null | undefined): MovementKey | null {
  return MOVEMENTS.find((m) => m.key === value)?.key ?? null;
}
