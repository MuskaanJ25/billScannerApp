import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import admin from "firebase-admin";

const app = express();
app.use(cors());
app.use(express.json());

let firestore = null;

function initializeFirebase() {
  if (admin.apps.length) {
    firestore = admin.firestore();
    return;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKeyRaw) {
    console.log("Firebase credentials are missing. /api/bills will return an error until env vars are set.");
    return;
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey: privateKeyRaw.replace(/\\n/g, "\n"),
    }),
  });

  firestore = admin.firestore();
}

initializeFirebase();

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/bills", async (req, res) => {
  if (!firestore) {
    return res.status(500).json({
      error: "Firebase is not configured. Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.",
    });
  }

  const { companyName, totalCost, billDate, rawText, imageName } = req.body ?? {};

  if (!rawText || typeof rawText !== "string") {
    return res.status(400).json({ error: "Invalid OCR payload." });
  }

  try {
    const doc = await firestore.collection("bills").add({
      companyName: companyName || "Unknown Merchant",
      totalCost: typeof totalCost === "number" ? totalCost : null,
      billDate: billDate || null,
      rawText,
      imageName: imageName || null,
      createdAt: new Date().toISOString(),
    });

    return res.json({ ok: true, id: doc.id });
  } catch (error) {
    console.error("Failed saving bill:", error.message);
    return res.status(500).json({ error: "Failed to save bill in Firebase." });
  }
});

app.post("/api/__via/telemetry", (req, res) => {
  const logDir = "/var/log/via";
  fs.mkdirSync(logDir, { recursive: true });
  const events = Array.isArray(req.body) ? req.body : [req.body];
  for (const event of events) {
    const line = JSON.stringify(event) + "\n";
    fs.appendFileSync(path.join(logDir, "telemetry.jsonl"), line);
    if (event.type === "error" || (event.type === "console" && event.level === "error")) {
      fs.appendFileSync(path.join(logDir, "errors.jsonl"), line);
    }
  }
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Express listening on :${PORT}`));
