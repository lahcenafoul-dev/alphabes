-- "Match the Sign" (/games/match-the-sign, English only): the first game that
-- saves a child's score. Additive: one new GameType value. The Game row itself
-- is created by POST /api/games/match-the-sign/progress on the first save.

-- AlterEnum
ALTER TYPE "GameType" ADD VALUE 'MATCH_THE_SIGN';
