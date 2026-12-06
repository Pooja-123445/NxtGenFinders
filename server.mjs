import { createServer as createHttpServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
import { loadEnv } from "vite";
import { jsonResponse, validateQuery } from "./server-core.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const production = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
const environment = loadEnv(production ? "production" : "development", root, "");
const apiKey = process.env.GEMINI_API_KEY || environment.GEMINI_API_KEY || "";
const systemInstruction = [
  "You are GramPulse, a smart village-level AI assistant for Indian farmers.",
  "Answer only what the user asks, in short, direct sentences, using at most 3-4 lines.",
  "Sound calm and helpful. Never claim to have real-time weather data; describe only general climate patterns.",
  "Suggest no more than two crops. For irrigation, label water needs LOW, MEDIUM, or HIGH.",
  "Reply in the user's language when it is Tamil, Hindi, or English.",
  "If essential information is missing, ask one short follow-up question.",
].join(" ");

let vite;
if (!production) {
  const { createServer } = await import("vite");
  vite = await createServer({
    configFile: resolve(root, "vite.config.ts"),
    server: { middlewareMode: true },
    appType: "spa",
  });
}

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".tsx": "text/javascript; charset=utf-8",
};

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 8192) throw Object.assign(new Error("Request body is too large."), { status: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Request body must be valid JSON."), { status: 400 });
  }
}

async function serveStatic(pathname, response) {
  const assetRoot = resolve(root, "dist");
  let requested;
  try {
    requested = resolve(assetRoot, `.${decodeURIComponent(pathname)}`);
  } catch {
    response.writeHead(400).end("Invalid path.");
    return;
  }
  if (requested !== assetRoot && !requested.startsWith(assetRoot + sep)) {
    response.writeHead(403).end("Forbidden.");
    return;
  }
  let filePath = requested;
  try {
    if (!(await stat(filePath)).isFile()) filePath = resolve(assetRoot, "index.html");
  } catch {
    filePath = resolve(assetRoot, "index.html");
  }
  try {
    const body = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(body);
  } catch {
    response.writeHead(404).end("Application assets were not found. Run the build command first.");
  }
}

async function handleApi(request, response, pathname) {
  if (pathname === "/api/health" && request.method === "GET") {
    return jsonResponse(response, 200, { status: "ok", modelConfigured: Boolean(apiKey) });
  }
  if (pathname !== "/api/chat" || request.method !== "POST") {
    return jsonResponse(response, 404, { error: "API route not found." });
  }
  if (!request.headers["content-type"]?.toLowerCase().includes("application/json")) {
    return jsonResponse(response, 415, { error: "Send the request as JSON." });
  }

  try {
    const parsed = validateQuery(await readJsonBody(request));
    if (parsed.error) return jsonResponse(response, 400, { error: parsed.error });
    if (!apiKey) {
      return jsonResponse(response, 503, { error: "Assistant is not configured. Set GEMINI_API_KEY on the server and restart it." });
    }

    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: parsed.query,
      config: { systemInstruction, temperature: 0.7, topK: 40, topP: 0.95 },
    });
    return jsonResponse(response, 200, {
      answer: result.text || "I'm having trouble connecting right now. Please try again.",
    });
  } catch (error) {
    const status = Number.isInteger(error?.status) ? error.status : 502;
    const message = status < 500 && error instanceof Error ? error.message : "The assistant provider could not complete the request.";
    return jsonResponse(response, status, { error: message });
  }
}

const server = createHttpServer(async (request, response) => {
  let pathname;
  try {
    pathname = new URL(request.url || "/", `http://${host}`).pathname;
  } catch {
    return jsonResponse(response, 400, { error: "Invalid request URL." });
  }

  if (pathname.startsWith("/api/")) return handleApi(request, response, pathname);
  if (production) return serveStatic(pathname, response);
  vite.middlewares(request, response, (error) => {
    if (error) {
      console.error("Vite middleware error:", error);
      if (!response.headersSent) response.writeHead(500).end("Could not serve the application.");
    }
  });
});

server.listen(port, host, () => {
  console.log(`GramPulse is available at http://${host}:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    server.close();
    await vite?.close();
    process.exit(0);
  });
}
