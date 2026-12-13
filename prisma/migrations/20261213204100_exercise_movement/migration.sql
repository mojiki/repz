-- AlterTable
ALTER TABLE "exercises" ADD COLUMN "movement" TEXT;

-- 初期種目にジャンルを入れる (名前が一致するものだけ。改名した種目・自分で追加した種目は null のまま)
UPDATE "exercises" SET "movement" = 'horizontal_press' WHERE "name" IN ('ベンチプレス', 'インクラインベンチプレス', 'ダンベルプレス', 'チェストプレス');
UPDATE "exercises" SET "movement" = 'horizontal_pull' WHERE "name" IN ('ベントオーバーロウ', 'シーテッドロウ', 'ワンハンドロウ');
UPDATE "exercises" SET "movement" = 'vertical_press' WHERE "name" IN ('ショルダープレス', 'ディップス');
UPDATE "exercises" SET "movement" = 'vertical_pull' WHERE "name" IN ('懸垂', 'ラットプルダウン');
UPDATE "exercises" SET "movement" = 'hip_hinge' WHERE "name" IN ('デッドリフト', 'ルーマニアンデッドリフト', 'バックエクステンション');
UPDATE "exercises" SET "movement" = 'squat' WHERE "name" IN ('スクワット', 'レッグプレス', 'ブルガリアンスクワット');
