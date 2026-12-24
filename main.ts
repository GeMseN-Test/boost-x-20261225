// Boost X 25 December 2026
// SPDX-License-Identifier: MIT
//
// Validates POSTS.json (1-4 X post URLs from a single handle) and,
// when MAKEFUN_OUTPUT_DIR is set, copies POSTS.json into that directory.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (data as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("posts must be an array with 1-4 items");
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{15,})$/;
const seenUrls = new Set<string>();
const seenIds = new Set<string>();
let handle: string | null = null;
let lastStatusId = 0n;

for (const item of posts) {
  if (typeof item !== "string") {
    throw new Error("each post must be a string URL");
  }
  const match = pattern.exec(item);
  if (!match) {
    throw new Error(`invalid X post URL: ${item}`);
  }
  const [, itemHandle, statusId] = match;
  if (statusId.startsWith("0")) {
    throw new Error(`invalid X status id (must not start with 0): ${statusId}`);
  }
  if (seenUrls.has(item)) {
    throw new Error(`duplicate URL: ${item}`);
  }
  if (seenIds.has(statusId)) {
    throw new Error(`duplicate status id: ${statusId}`);
  }
  seenUrls.add(item);
  seenIds.add(statusId);

  // X status ids grow with time; keep the list in posting order so the
  // entry reads chronologically and a pasted-out-of-order list is caught.
  const numericId = BigInt(statusId);
  if (numericId <= lastStatusId) {
    throw new Error(`posts must be in chronological order: ${item}`);
  }
  lastStatusId = numericId;

  const lowerHandle = itemHandle.toLowerCase();
  if (lowerHandle === "makefunai") {
    throw new Error("handle must not be makefunai");
  }
  if (handle === null) {
    handle = itemHandle;
  } else if (handle.toLowerCase() !== lowerHandle) {
    throw new Error("all posts must come from the same handle");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
}

console.log(`Boost X: ${posts.length} post(s) from @${handle}`);
for (const url of posts as string[]) {
  console.log(`- ${url}`);
}
