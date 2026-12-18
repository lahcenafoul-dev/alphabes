// POST /api/games/<slug>/progress { childId, score }: saves one finished game
// for a signed-in parent's child, as a Progress row (score in %, shown under
// "Quiz results" on the child's dashboard). Only the games listed in SAVED
// save scores; for now that is Match the Sign (English only). Its Game row is
// created here on the first save, so no seed step is needed (the GameType
// value comes from prisma/migrations/20261218120000_match_the_sign_game).
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import type { GameType } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { getGame } from "@/lib/games-data";

const SAVED: Record<string, GameType> = {
  "match-the-sign": "MATCH_THE_SIGN",
};

const schema = z.object({
  childId: z.string().min(1),
  score: z.number().int().min(0).max(100),
});

export async function POST(req: NextRequest, props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const type = SAVED[slug];
  const game = getGame(slug);
  if (!type || !game) {
    return NextResponse.json({ error: "Game not found.", code: "not_found" }, { status: 404 });
  }

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Please log in first.", code: "unauthorized" }, { status: 401 });
  }

  const json = await req.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data.", code: "invalid_data" }, { status: 400 });
  }

  const prisma = getPrisma();
  const child = await prisma.childProfile.findUnique({
    where: { id: parsed.data.childId },
    include: { parent: true },
  });
  if (!child || child.parent.email !== session.user.email) {
    return NextResponse.json({ error: "Profile not found.", code: "profile_not_found" }, { status: 404 });
  }

  const row = await prisma.game.upsert({
    where: { slug },
    update: {},
    create: { type, slug, title: game.title, description: game.description, isPremium: false, config: {} },
  });
  const progress = await prisma.progress.create({
    data: { childId: child.id, gameId: row.id, score: parsed.data.score },
  });

  return NextResponse.json({ progress: { id: progress.id, score: progress.score } });
}
