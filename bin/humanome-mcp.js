#!/usr/bin/env node

/**
 * Humanome MCP stdio bridge (zero-dependency Node >= 18).
 * Forwards newline-delimited JSON-RPC 2.0 MCP messages on stdin/stdout
 * to Humanome's stateless Streamable HTTP MCP server (https://humanome.co/mcp).
 */

import { readFileSync } from "node:fs";
import readline from "node:readline";

const VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const DEFAULT_ENDPOINT = "https://humanome.co/mcp";
const ENDPOINT = process.env.HUMANOME_MCP_URL || DEFAULT_ENDPOINT;
const TIMEOUT_MS = Number(process.env.HUMANOME_MCP_TIMEOUT_MS || 25000);

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write(`humanome-mcp ${VERSION}\n`);
  process.exit(0);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    [
      `humanome-mcp ${VERSION}`,
      "",
      "Zero-auth Model Context Protocol (MCP) stdio bridge for the Humanome 3D anatomy atlas.",
      `Endpoint: ${ENDPOINT}`,
      "",
      "Usage (Claude Desktop / Cursor / Windsurf / Cline / VS Code):",
      '  "command": "npx", "args": ["-y", "humanome-mcp"]',
      "",
      "Environment:",
      "  HUMANOME_MCP_URL         Override MCP endpoint (default: https://humanome.co/mcp)",
      "  HUMANOME_MCP_TIMEOUT_MS  Per-request timeout in ms (default: 25000)",
      "",
      "Docs: https://humanome.co/connect",
    ].join("\n") + "\n"
  );
  process.exit(0);
}

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function extractSsePayloads(text) {
  const results = [];
  const blocks = text.split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length > 0) {
      const joined = dataLines.join("\n").trim();
      if (joined) results.push(joined);
    }
  }
  return results;
}

async function handleLine(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let message;
  try {
    message = JSON.parse(trimmed);
  } catch (err) {
    writeMessage({
      jsonrpc: "2.0",
      id: null,
      error: {
        code: -32700,
        message: `Parse error: ${err instanceof Error ? err.message : String(err)}`,
      },
    });
    return;
  }

  const isNotification =
    !Array.isArray(message) &&
    message !== null &&
    typeof message === "object" &&
    !("id" in message);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "User-Agent": `humanome-mcp/${VERSION}`,
      },
      body: JSON.stringify(message),
      signal: controller.signal,
    });

    if (res.status === 202 || res.status === 204 || isNotification) {
      return;
    }

    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const text = await res.text();

    if (!res.ok) {
      if (!isNotification && message && typeof message === "object" && "id" in message) {
        writeMessage({
          jsonrpc: "2.0",
          id: message.id,
          error: {
            code: -32000,
            message: `Humanome MCP HTTP ${res.status}: ${text.slice(0, 300)}`,
          },
        });
      }
      return;
    }

    if (!text.trim()) return;

    if (contentType.includes("text/event-stream")) {
      for (const payload of extractSsePayloads(text)) {
        try {
          writeMessage(JSON.parse(payload));
        } catch {
          // Ignore non-JSON SSE comments or keepalives
        }
      }
      return;
    }

    const parsed = JSON.parse(text);
    writeMessage(parsed);
  } catch (err) {
    if (!isNotification && message && typeof message === "object" && "id" in message) {
      writeMessage({
        jsonrpc: "2.0",
        id: message.id,
        error: {
          code: -32603,
          message: `Humanome MCP bridge error: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    }
  } finally {
    clearTimeout(timer);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

let chain = Promise.resolve();
rl.on("line", (line) => {
  chain = chain.then(() => handleLine(line));
});

rl.on("close", () => {
  chain.finally(() => process.exit(0));
});
