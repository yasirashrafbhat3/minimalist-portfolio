import { useEffect, useState } from "react";
import type { Project, ProjectStatus } from "@/content/portfolio";
import { deleteCustomProject, saveCustomProject, verifyOwnerCode } from "@/lib/owner-api";

type Props = {
  customProjects: Project[];
  onProjectsChange: (projects: Project[]) => void;
};

export function OwnerTerminal({ customProjects, onProjectsChange }: Props) {
  const [open, setOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("In progress");
  const [statusNote, setStatusNote] = useState("");
  const [tags, setTags] = useState("");
  const [github, setGithub] = useState("");
  const [liveUrl, setLiveUrl] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "y") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await verifyOwnerCode({ data: { code } });
      if (res.ok) {
        setUnlocked(true);
      } else {
        setError(res.error ?? "Access denied.");
      }
    } catch {
      setError("Connection error.");
    } finally {
      setBusy(false);
    }
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setError(null);
    setBusy(true);
    try {
      const project: Project = {
        title: title.trim(),
        description: description.trim(),
        status,
        ...(statusNote.trim() ? { statusNote: statusNote.trim() } : {}),
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        ...(github.trim() ? { github: github.trim() } : {}),
        ...(liveUrl.trim() ? { liveUrl: liveUrl.trim() } : {}),
      };
      const res = await saveCustomProject({ data: { code, project } });
      if (res.ok && res.projects) {
        onProjectsChange(res.projects);
        setTitle("");
        setDescription("");
        setStatusNote("");
        setTags("");
        setGithub("");
        setLiveUrl("");
      } else {
        setError(res.error ?? "Could not save project.");
      }
    } catch {
      setError("Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(projectTitle: string) {
    setBusy(true);
    try {
      const res = await deleteCustomProject({ data: { code, title: projectTitle } });
      if (res.ok && res.projects) {
        onProjectsChange(res.projects);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Owner terminal"
        title="Owner mode (Ctrl+Shift+Y)"
        className="fixed bottom-4 right-4 z-40 rounded-md border border-neutral-800 bg-neutral-950/80 px-2.5 py-1.5 font-mono text-xs text-neutral-500 backdrop-blur transition hover:border-orange-500/60 hover:text-orange-400"
      >
        &gt;_
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-lg border border-orange-500/40 bg-neutral-950 p-5 font-mono text-sm text-neutral-100 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-2">
              <span className="text-xs text-orange-400">yasir@portfolio:~$ owner_mode</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-xs text-neutral-500 hover:text-neutral-200"
              >
                [ESC]
              </button>
            </div>

            {!unlocked ? (
              <form onSubmit={handleUnlock} className="space-y-3">
                <p className="text-xs text-neutral-400">Enter access code to unlock owner panel.</p>
                <input
                  type="password"
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-orange-400 outline-none focus:border-orange-500"
                />
                {error && <p className="text-xs text-red-400">{error}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded bg-orange-500 py-2 text-xs font-semibold text-black transition hover:bg-orange-400 disabled:opacity-50"
                >
                  {busy ? "VERIFYING..." : "UNLOCK"}
                </button>
              </form>
            ) : (
              <div className="max-h-[70vh] space-y-5 overflow-y-auto pr-1">
                <form onSubmit={handleAdd} className="space-y-2.5">
                  <p className="text-xs text-orange-400">+ ADD PROJECT / IDEA</p>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Project title"
                    className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Short description"
                    className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      className="rounded border border-neutral-800 bg-black px-2 py-2 text-xs outline-none focus:border-orange-500"
                    >
                      <option value="Completed">Completed</option>
                      <option value="In progress">In progress</option>
                      <option value="Planned">Planned</option>
                      <option value="Concept">Concept</option>
                    </select>
                    <input
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="Tags (Python, RAG)"
                      className="rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                    />
                  </div>
                  <input
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="Status note (optional)"
                    className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <input
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="GitHub URL (optional)"
                    className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <input
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="Live Demo URL (optional)"
                    className="w-full rounded border border-neutral-800 bg-black px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  {error && <p className="text-xs text-red-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded bg-orange-500 py-2 text-xs font-semibold text-black transition hover:bg-orange-400 disabled:opacity-50"
                  >
                    {busy ? "SAVING..." : "SAVE TO LIVE SITE"}
                  </button>
                </form>

                {customProjects.length > 0 && (
                  <div className="space-y-2 border-t border-neutral-800 pt-3">
                    <p className="text-xs text-neutral-400">CUSTOM ITEMS ({customProjects.length})</p>
                    {customProjects.map((p) => (
                      <div
                        key={p.title}
                        className="flex items-center justify-between rounded border border-neutral-800 bg-black px-3 py-2 text-xs"
                      >
                        <span className="truncate pr-2 text-neutral-200">{p.title}</span>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.title)}
                          disabled={busy}
                          className="shrink-0 text-red-400 hover:text-red-300"
                        >
                          delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
