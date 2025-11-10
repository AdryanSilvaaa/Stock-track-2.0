import { RequestHandler } from "express";
import type { PackagingPayload } from "@shared/api";

export const handleCreatePackaging: RequestHandler = (req, res) => {
  const body = req.body as PackagingPayload;
  if (!body?.id) return res.status(400).json({ error: "id obrigatório" });
  return res.status(201).json({ id: body.id, receivedAt: new Date().toISOString() });
};
