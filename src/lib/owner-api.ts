import { createServerFn } from "@tanstack/react-start";
import type { Project } from "@/content/portfolio";

type CloudflareEnv = {
  PORTFOLIO_KV?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string) => Promise<void>;
  };
  OWNER_CODE?: string;
};

async function getEnv(): Promise<CloudflareEnv> {
  try {
    const modName = "cloudflare:workers";
    const mod = await import(/* @vite-ignore */ modName);
    return (mod.env ?? {}) as CloudflareEnv;
  } catch {
    return {};
  }
}

const KV_KEY = "custom_projects";

export const getCustomProjects = createServerFn({ method: "GET" }).handler(async () => {
  const env = await getEnv();
  if (!env.PORTFOLIO_KV) return [] as Project[];
  const raw = await env.PORTFOLIO_KV.get(KV_KEY);
  if (!raw) return [] as Project[];
  try {
    return JSON.parse(raw) as Project[];
  } catch {
    return [] as Project[];
  }
});

export const verifyOwnerCode = createServerFn({ method: "POST" })
  .inputValidator((data: { code: string }) => data)
  .handler(async ({ data }) => {
    const env = await getEnv();
    if (!env.OWNER_CODE) {
      return { ok: false, error: "OWNER_CODE secret is not configured on Cloudflare." };
    }
    const ok = data.code.trim() === env.OWNER_CODE.trim();
    return { ok, error: ok ? undefined : "Access denied: invalid code." };
  });

export const saveCustomProject = createServerFn({ method: "POST" })
  .inputValidator((data: { code: string; project: Project }) => data)
  .handler(async ({ data }) => {
    const env = await getEnv();
    if (!env.OWNER_CODE || data.code.trim() !== env.OWNER_CODE.trim()) {
      return { ok: false, error: "Unauthorized." };
    }
    if (!env.PORTFOLIO_KV) {
      return { ok: false, error: "PORTFOLIO_KV binding not found." };
    }
    const raw = await env.PORTFOLIO_KV.get(KV_KEY);
    const existing: Project[] = raw ? (JSON.parse(raw) as Project[]) : [];
    const updated = [data.project, ...existing.filter((p) => p.title !== data.project.title)];
    await env.PORTFOLIO_KV.put(KV_KEY, JSON.stringify(updated));
    return { ok: true, projects: updated };
  });

export const deleteCustomProject = createServerFn({ method: "POST" })
  .inputValidator((data: { code: string; title: string }) => data)
  .handler(async ({ data }) => {
    const env = await getEnv();
    if (!env.OWNER_CODE || data.code.trim() !== env.OWNER_CODE.trim()) {
      return { ok: false, error: "Unauthorized." };
    }
    if (!env.PORTFOLIO_KV) {
      return { ok: false, error: "PORTFOLIO_KV binding not found." };
    }
    const raw = await env.PORTFOLIO_KV.get(KV_KEY);
    const existing: Project[] = raw ? (JSON.parse(raw) as Project[]) : [];
    const updated = existing.filter((p) => p.title !== data.title);
    await env.PORTFOLIO_KV.put(KV_KEY, JSON.stringify(updated));
    return { ok: true, projects: updated };
  });
