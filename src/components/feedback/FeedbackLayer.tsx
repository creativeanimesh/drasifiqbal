"use client";

import { Check, MessageSquarePlus, MessagesSquare, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Client review layer (preview deployments only).
 * Right-click (or tap "Add comment" on touch screens) any part of the page,
 * the part is highlighted, and the reviewer writes a message. Comments are
 * stored server-side and shown as numbered pins for everyone with the link.
 */

type Comment = {
  id: string;
  name: string;
  message: string;
  quote: string;
  selector: string;
  context: string;
  path: string;
  createdAt: string;
  resolved: boolean;
};

type Target = { el: Element; selector: string; context: string; quote: string; rects: DOMRect[] };

const UI_ATTR = "data-feedback-ui";
const NAME_KEY = "fb-reviewer-name";

function cssPath(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node.nodeType === 1 && node !== document.body) {
    if (node.id) {
      parts.unshift(`#${CSS.escape(node.id)}`);
      break;
    }
    const tag = node.tagName.toLowerCase();
    const parent: Element | null = node.parentElement;
    if (parent) {
      const same = Array.from(parent.children).filter((c) => c.tagName === node!.tagName);
      parts.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(node) + 1})` : tag);
    } else parts.unshift(tag);
    node = parent;
  }
  return parts.join(" > ");
}

function findEl(selector: string): Element | null {
  try {
    return selector ? document.querySelector(selector) : null;
  } catch {
    return null;
  }
}

/** Prefer a meaningful block (heading, card, image, button) over a tiny inline span. */
function meaningful(el: Element): Element {
  let n: Element | null = el;
  while (n && n !== document.body) {
    const r = n.getBoundingClientRect();
    if (r.width >= 40 && r.height >= 18) return n;
    n = n.parentElement;
  }
  return el;
}

const isUi = (el: EventTarget | null) => el instanceof Element && !!el.closest(`[${UI_ATTR}]`);

function readName() {
  try {
    return localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function FeedbackLayer() {
  const [mounted, setMounted] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadError, setLoadError] = useState("");
  const [menu, setMenu] = useState<{ x: number; y: number; target: Target } | null>(null);
  const [compose, setCompose] = useState<{ x: number; y: number; target: Target } | null>(null);
  const [picking, setPicking] = useState(false);
  const [panel, setPanel] = useState(false);
  const [openPin, setOpenPin] = useState<string | null>(null);
  const [flash, setFlash] = useState<DOMRect[] | null>(null);
  const [hint, setHint] = useState(true);
  const [toast, setToast] = useState("");
  const [, setTick] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- portal needs the DOM, read once on mount
    setMounted(true);
    setName(readName());
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/feedback", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setComments(data.comments ?? []);
      setLoadError("");
    } catch (e) {
      setLoadError(e instanceof Error && e.message ? e.message : "Comments could not be loaded.");
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(load, 0);
    const t = setInterval(load, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [load]);

  // Re-position pins on scroll / resize.
  useEffect(() => {
    let raf = 0;
    const onMove = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTick((n) => n + 1));
    };
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    const iv = setInterval(onMove, 1500); // catch layout shifts from animations
    return () => {
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
      clearInterval(iv);
      cancelAnimationFrame(raf);
    };
  }, []);

  const buildTarget = useCallback((rawEl: Element): Target => {
    const sel = window.getSelection();
    const quote = sel && !sel.isCollapsed ? sel.toString().trim().slice(0, 500) : "";
    let rects: DOMRect[] = [];
    let anchorEl = rawEl;
    if (quote && sel && sel.rangeCount) {
      const range = sel.getRangeAt(0);
      rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
      const common = range.commonAncestorContainer;
      anchorEl = common.nodeType === 1 ? (common as Element) : common.parentElement ?? rawEl;
    }
    const el = meaningful(anchorEl);
    if (!rects.length) rects = [el.getBoundingClientRect()];
    const context = (el.textContent || el.getAttribute("alt") || el.getAttribute("aria-label") || el.tagName)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 110);
    return { el, selector: cssPath(el), context, quote, rects };
  }, []);

  const openComposer = useCallback((x: number, y: number, target: Target) => {
    setMenu(null);
    setPicking(false);
    setError("");
    setMessage("");
    setCompose({ x, y, target });
    setTimeout(() => textRef.current?.focus(), 30);
  }, []);

  // Right-click anywhere opens the menu.
  useEffect(() => {
    const onContext = (e: MouseEvent) => {
      if (isUi(e.target) || !(e.target instanceof Element)) return;
      e.preventDefault();
      setHint(false);
      setMenu({ x: e.clientX, y: e.clientY, target: buildTarget(e.target) });
    };
    document.addEventListener("contextmenu", onContext);
    return () => document.removeEventListener("contextmenu", onContext);
  }, [buildTarget]);

  // Pick mode (touch screens / button): next tap selects an element.
  useEffect(() => {
    if (!picking) return;
    const onClick = (e: MouseEvent) => {
      if (isUi(e.target) || !(e.target instanceof Element)) return;
      e.preventDefault();
      e.stopPropagation();
      openComposer(e.clientX, e.clientY, buildTarget(e.target));
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPicking(false);
    document.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKey);
    document.body.style.cursor = "crosshair";
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKey);
      document.body.style.cursor = "";
    };
  }, [picking, buildTarget, openComposer]);

  // Close menus on Escape / outside click.
  useEffect(() => {
    if (!menu && !compose && !openPin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setCompose(null);
        setOpenPin(null);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!isUi(e.target)) {
        setMenu(null);
        setOpenPin(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menu, compose, openPin]);

  async function send() {
    if (!compose) return;
    if (message.trim().length < 2) {
      setError("Please write what you'd like changed.");
      return;
    }
    setSending(true);
    setError("");
    try {
      try {
        localStorage.setItem(NAME_KEY, name.trim());
      } catch {}
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          message: message.trim(),
          quote: compose.target.quote,
          selector: compose.target.selector,
          context: compose.target.context,
          path: location.pathname,
          viewport: `${innerWidth}x${innerHeight}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setComments((c) => [...c, data.comment]);
      setCompose(null);
      window.getSelection()?.removeAllRanges();
      setToast("Comment sent. Thank you!");
      setTimeout(() => setToast(""), 2600);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Couldn't send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function setResolved(id: string, resolved: boolean) {
    setComments((list) => list.map((c) => (c.id === id ? { ...c, resolved } : c)));
    try {
      const res = await fetch("/api/feedback", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, resolved }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setComments((list) => list.map((c) => (c.id === id ? { ...c, resolved: !resolved } : c)));
      setToast("Couldn't update that comment.");
      setTimeout(() => setToast(""), 2600);
    }
  }

  function goTo(c: Comment) {
    const el = findEl(c.selector);
    if (!el) {
      setToast("That part of the page has changed since this comment.");
      setTimeout(() => setToast(""), 2600);
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      setFlash([el.getBoundingClientRect()]);
      setOpenPin(c.id);
      setTimeout(() => setFlash(null), 1800);
    }, 550);
  }

  if (!mounted) return null;

  const open = comments.filter((c) => !c.resolved);
  const numbered = comments.map((c, i) => ({ ...c, n: i + 1 }));
  const highlightRects = compose?.target.rects ?? menu?.target.rects ?? flash;

  const place = (x: number, y: number, w: number, h: number) => ({
    left: Math.max(12, Math.min(x, innerWidth - w - 12)),
    top: Math.max(12, Math.min(y, innerHeight - h - 12)),
  });

  return createPortal(
    <div {...{ [UI_ATTR]: "" }} style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
      {/* Highlight of the part being commented on */}
      {highlightRects?.map((r, i) => (
        <div
          key={i}
          className="pointer-events-none fixed z-[9990] rounded-md bg-[#b3884f]/15 ring-2 ring-[#b3884f] transition-all"
          style={{ left: r.left - 3, top: r.top - 3, width: r.width + 6, height: r.height + 6 }}
        />
      ))}

      {/* Pins */}
      {numbered
        .filter((c) => !c.resolved && c.path === location.pathname)
        .map((c) => {
          const el = findEl(c.selector);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return null;
          const left = Math.min(r.right - 14, innerWidth - 36);
          const top = Math.max(r.top - 14, 8);
          return (
            <div key={c.id} className="fixed z-[9991]" style={{ left, top }}>
              <button
                type="button"
                onClick={() => setOpenPin(openPin === c.id ? null : c.id)}
                aria-label={`Comment ${c.n} by ${c.name}`}
                className="grid size-7 place-items-center rounded-full rounded-bl-none bg-[#b3884f] text-[0.72rem] font-bold text-white shadow-lg ring-2 ring-white transition-transform hover:scale-110"
              >
                {c.n}
              </button>
              {openPin === c.id && (
                <div
                  className="absolute top-9 right-0 w-72 rounded-2xl border border-black/10 bg-white p-4 text-left text-[0.88rem] text-[#0e1b2b] shadow-2xl"
                  style={{ maxWidth: "calc(100vw - 24px)" }}
                >
                  <CommentBody c={c} />
                  <button
                    type="button"
                    onClick={() => {
                      setResolved(c.id, true);
                      setOpenPin(null);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1e5b57] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Check className="size-3.5" /> Mark as done
                  </button>
                </div>
              )}
            </div>
          );
        })}

      {/* Right-click menu */}
      {menu && (
        <div
          role="menu"
          className="fixed z-[9995] w-60 overflow-hidden rounded-xl border border-black/10 bg-white py-1 text-[0.9rem] text-[#0e1b2b] shadow-2xl"
          style={place(menu.x, menu.y, 240, 96)}
        >
          <button
            role="menuitem"
            type="button"
            autoFocus
            onClick={() => openComposer(menu.x, menu.y, menu.target)}
            className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left font-semibold hover:bg-[#f6f2eb]"
          >
            <MessageSquarePlus className="size-4 text-[#b3884f]" />
            {menu.target.quote ? "Comment on selected text" : "Suggest a change here"}
          </button>
          <button
            role="menuitem"
            type="button"
            onClick={() => setMenu(null)}
            className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-black/60 hover:bg-[#f6f2eb]"
          >
            <X className="size-4" /> Cancel
          </button>
        </div>
      )}

      {/* Comment composer */}
      {compose && (
        <div
          role="dialog"
          aria-label="Suggest a change"
          className="fixed z-[9996] w-[22rem] rounded-2xl border border-black/10 bg-white p-4 text-[#0e1b2b] shadow-2xl"
          style={{ ...place(compose.x + 8, compose.y + 8, 352, 330), maxWidth: "calc(100vw - 24px)" }}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">Suggest a change</p>
            <button type="button" onClick={() => setCompose(null)} aria-label="Close" className="text-black/50 hover:text-black">
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-2 line-clamp-2 rounded-lg bg-[#f6f2eb] px-3 py-2 text-xs text-black/70">
            {compose.target.quote ? `“${compose.target.quote}”` : `On: ${compose.target.context || "this part"}`}
          </p>
          <label htmlFor="fb-name" className="mt-3 block text-xs font-semibold text-black/70">
            Your name
          </label>
          <input
            id="fb-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Dr. Iqbal"
            className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm outline-none focus:border-[#1e5b57]"
          />
          <label htmlFor="fb-message" className="mt-3 block text-xs font-semibold text-black/70">
            What should change?
          </label>
          <textarea
            id="fb-message"
            ref={textRef}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => (e.metaKey || e.ctrlKey) && e.key === "Enter" && send()}
            placeholder="e.g. Make this heading bigger, change this photo…"
            className="mt-1 w-full resize-none rounded-lg border border-black/15 px-3 py-2 text-sm outline-none focus:border-[#1e5b57]"
          />
          {error && <p className="mt-2 text-xs font-medium text-red-700">{error}</p>}
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" onClick={() => setCompose(null)} className="rounded-full px-4 py-2 text-sm font-semibold text-black/60 hover:text-black">
              Cancel
            </button>
            <button
              type="button"
              onClick={send}
              disabled={sending}
              className="rounded-full bg-[#0e1b2b] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1e5b57] disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send comment"}
            </button>
          </div>
        </div>
      )}

      {/* Review toolbar */}
      <div className="fixed bottom-24 left-3 z-[9994] flex flex-col items-start gap-2 md:bottom-5 md:left-5">
        {hint && (
          <div className="max-w-[17rem] rounded-xl bg-[#0e1b2b] px-3.5 py-2.5 text-[0.8rem] leading-snug text-white shadow-xl">
            <b>Review mode.</b> Right-click any part of the page (or tap “Add comment”) to suggest a change.
            <button type="button" onClick={() => setHint(false)} className="ml-1 underline opacity-70">
              Got it
            </button>
          </div>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setPicking((p) => !p);
              setHint(false);
            }}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-xl ring-1 ring-black/10 ${
              picking ? "bg-[#b3884f] text-white" : "bg-white text-[#0e1b2b]"
            }`}
          >
            <MessageSquarePlus className="size-4" /> {picking ? "Tap a part… (Esc)" : "Add comment"}
          </button>
          <button
            type="button"
            onClick={() => setPanel((p) => !p)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0e1b2b] px-4 text-sm font-semibold text-white shadow-xl"
          >
            <MessagesSquare className="size-4" /> {open.length}
          </button>
        </div>
      </div>

      {/* Comment list */}
      {panel && (
        <aside className="fixed top-3 right-3 bottom-3 z-[9997] flex w-[22rem] max-w-[calc(100vw-24px)] flex-col rounded-2xl border border-black/10 bg-white text-[#0e1b2b] shadow-2xl">
          <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
            <p className="font-bold">
              Client feedback <span className="font-normal text-black/50">· {open.length} open</span>
            </p>
            <button type="button" onClick={() => setPanel(false)} aria-label="Close feedback list">
              <X className="size-4" />
            </button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {loadError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{loadError}</p>}
            {!loadError && !comments.length && (
              <p className="p-3 text-sm text-black/60">
                No comments yet. Right-click any part of the page to add the first one.
              </p>
            )}
            {numbered
              .slice()
              .reverse()
              .map((c) => (
                <div key={c.id} className={`rounded-xl border border-black/10 p-3 text-[0.86rem] ${c.resolved ? "opacity-50" : ""}`}>
                  <button type="button" onClick={() => goTo(c)} className="block w-full text-left">
                    <span className="mr-2 inline-grid size-5 place-items-center rounded-full bg-[#b3884f] text-[0.65rem] font-bold text-white">
                      {c.n}
                    </span>
                    <CommentBody c={c} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setResolved(c.id, !c.resolved)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1e5b57]"
                  >
                    {c.resolved ? <RotateCcw className="size-3" /> : <Check className="size-3" />}
                    {c.resolved ? "Reopen" : "Mark as done"}
                  </button>
                </div>
              ))}
          </div>
        </aside>
      )}

      {toast && (
        <div className="fixed bottom-40 left-1/2 z-[9998] -translate-x-1/2 rounded-full bg-[#0e1b2b] px-4 py-2 text-sm font-medium text-white shadow-xl md:bottom-8">
          {toast}
        </div>
      )}
    </div>,
    document.body,
  );
}

function CommentBody({ c }: { c: Comment }) {
  return (
    <>
      <span className="font-semibold">{c.name}</span>
      <span className="ml-1.5 text-xs text-black/45">
        {new Date(c.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
      </span>
      {c.quote && <span className="mt-1.5 block border-l-2 border-[#b3884f] pl-2 text-xs text-black/60">“{c.quote}”</span>}
      {!c.quote && c.context && <span className="mt-1.5 block truncate text-xs text-black/45">On: {c.context}</span>}
      <span className="mt-1.5 block whitespace-pre-wrap">{c.message}</span>
    </>
  );
}
