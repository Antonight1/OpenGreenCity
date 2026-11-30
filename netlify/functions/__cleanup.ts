import type { Config } from "@netlify/functions";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { feedbackResponses } from "../../db/schema.js";

export default async () => {
  const deleted = await db
    .delete(feedbackResponses)
    .where(eq(feedbackResponses.id, 2))
    .returning({ id: feedbackResponses.id });
  return Response.json({ deleted });
};

export const config: Config = { path: "/api/__cleanup-7f3a" };
