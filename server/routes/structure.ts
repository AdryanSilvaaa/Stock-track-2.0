import { RequestHandler } from "express";
import type { StructurePayload } from "@shared/api";

export const handleCreateStructure: RequestHandler = (req, res) => {
  const body = req.body as StructurePayload;
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({ error: "payload vazio" });
  }
  return res.status(201).json({ ok: true, receivedAt: new Date().toISOString() });
};
