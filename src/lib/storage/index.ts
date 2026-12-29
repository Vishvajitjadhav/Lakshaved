import "server-only";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";
import { env } from "@/lib/env";

/** Where uploaded files go (ADR-0012): Vercel Blob when a token is set, else public/uploads in dev. */
export interface FileStore {
  /** Saves bytes at `key` and returns a public URL. */
  save(key: string, bytes: Buffer, contentType: string): Promise<string>;
  /** Deletes a file previously returned by save(). Missing files are ignored. */
  remove(url: string): Promise<void>;
}

const LOCAL_DIR = path.join(process.cwd(), "public", "uploads");

const localStore: FileStore = {
  async save(key, bytes) {
    const file = path.join(LOCAL_DIR, key);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, bytes);
    return `/uploads/${key}`;
  },
  async remove(url) {
    if (!url.startsWith("/uploads/")) return;
    const file = path.join(LOCAL_DIR, url.slice("/uploads/".length));
    if (!file.startsWith(LOCAL_DIR + path.sep)) return; // never escape the uploads folder
    await unlink(file).catch(() => {});
  },
};

const blobStore: FileStore = {
  async save(key, bytes, contentType) {
    const blob = await put(key, bytes, {
      access: "public",
      contentType,
      token: env.BLOB_READ_WRITE_TOKEN,
    });
    return blob.url;
  },
  async remove(url) {
    if (!url.includes(".blob.vercel-storage.com")) return;
    await del(url, { token: env.BLOB_READ_WRITE_TOKEN }).catch(() => {});
  },
};

export const fileStore: FileStore = env.BLOB_READ_WRITE_TOKEN ? blobStore : localStore;
