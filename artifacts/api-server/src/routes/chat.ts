import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { chatMessagesTable } from "@workspace/db/schema";
import { desc, count, sql } from "drizzle-orm";
import {
  CreateChatMessageBody,
  DeleteChatMessageParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/chat/messages", async (req, res) => {
  try {
    const messages = await db
      .select()
      .from(chatMessagesTable)
      .orderBy(desc(chatMessagesTable.createdAt))
      .limit(100);
    res.json(messages);
  } catch (err) {
    req.log.error({ err }, "Failed to get chat messages");
    res.status(500).json({ error: "Failed to get messages" });
  }
});

router.post("/chat/messages", async (req, res) => {
  const parsed = CreateChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  try {
    const [message] = await db
      .insert(chatMessagesTable)
      .values({
        username: parsed.data.username,
        message: parsed.data.message,
        model: parsed.data.model ?? null,
      })
      .returning();
    res.status(201).json(message);
  } catch (err) {
    req.log.error({ err }, "Failed to create chat message");
    res.status(500).json({ error: "Failed to create message" });
  }
});

router.delete("/chat/messages/:id", async (req, res) => {
  const parsed = DeleteChatMessageParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  try {
    await db.delete(chatMessagesTable).where(
      sql`${chatMessagesTable.id} = ${parsed.data.id}`
    );
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete chat message");
    res.status(500).json({ error: "Failed to delete message" });
  }
});

router.get("/chat/stats", async (req, res) => {
  try {
    const [totalRow] = await db
      .select({ count: count() })
      .from(chatMessagesTable);

    const totalMessages = totalRow?.count ?? 0;

    const userRows = await db
      .select({ username: chatMessagesTable.username })
      .from(chatMessagesTable);
    const uniqueUsers = new Set(userRows.map((r) => r.username)).size;

    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const [last24hRow] = await db
      .select({ count: count() })
      .from(chatMessagesTable)
      .where(sql`${chatMessagesTable.createdAt} > ${yesterday}`);
    const messagesLast24h = last24hRow?.count ?? 0;

    const modelRows = await db
      .select({
        model: chatMessagesTable.model,
        cnt: count(),
      })
      .from(chatMessagesTable)
      .groupBy(chatMessagesTable.model)
      .orderBy(desc(count()));

    const mostDiscussedModel =
      modelRows.filter((r) => r.model)[0]?.model ?? null;

    res.json({
      totalMessages,
      totalUsers: uniqueUsers,
      mostDiscussedModel,
      messagesLast24h,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get chat stats");
    res.status(500).json({ error: "Failed to get stats" });
  }
});

export default router;
