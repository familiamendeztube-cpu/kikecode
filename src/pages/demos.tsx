import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  Loader2,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  Radio,
  Power,
  Pencil,
  Eye,
  FolderOpen,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { IconSwap } from "@/components/icon-swap";
import { PRESS } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { getTemplate } from "@/templates";
import { callFn } from "@/lib/plw";
import { previewUrl, publishedUrl, type DomainStatus, type SiteStatus } from "@/lib/saved-site";
import { DOMAIN_STATUS_LABEL, STATUS_LABEL } from "@/editor/lifecycle";
import { pick } from "@/lib/i18n";
import { useOperatorLang } from "@/lib/operator-lang";

/** A row of the `kike-sites` "list" action. */
type SiteRow = {
  id: string;
  slug: string;
  title: string;
  city: string | null;
  client_id: string | null;
  client_name: string | null;
  custom_domain: string | null;
  domain_status: DomainStatus;
  status: SiteStatus;
  preview_token: string;
  /** The latest publish: a republish restarts it. */
  published_at: string | null;
  created_at: string;
  /** The signed-in staff member created this site or saved a change to it. */
  mine?: boolean;
};

const DAY_MS = 86_400_000;

/** Every site the staff member may see, or with `mine` ("Mis sitios") only the ones they created or edited. */
export default function Demos({ mine = false }: { mine?: boolean }) {
  const { lang } = useOperatorLang();
  const [allRows, setRows] = useState<SiteRow[] | null>(null);
  const rows = useMemo(() => (mine ? allRows?.filter((r) => r.mine) ?? null : allRows), [allRows, mine]);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    callFn<{ sites: SiteRow[] }>("kike-sites", { action: "list" })
      .then(({ sites }) => {
        if (!cancelled) setRows(sites);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : pick(lang, "Could not load sites", "No se pudieron cargar los sitios"));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const liveCount = useMemo(() => rows?.filter((r) => r.status === "published").length ?? 0, [rows]);

  /** Suspend or resume a site that has been published; drafts go live from the editor. */
  async function toggle(row: SiteRow, next: boolean) {
    const status: SiteStatus = next ? "published" : "suspended";
    setBusyId(row.id);
    setError(null);
    // Optimistic update
    setRows((cur) => cur?.map((r) => (r.id === row.id ? { ...r, status } : r)) ?? null);
    try {
      await callFn("kike-sites", { action: "set_status", id: row.id, status });
    } catch (e) {
      // Revert on failure
      setRows((cur) => cur?.map((r) => (r.id === row.id ? { ...r, status: row.status } : r)) ?? null);
      setError(e instanceof Error ? e.message : pick(lang, "Could not update", "No se pudo actualizar"));
    } finally {
      setBusyId(null);
    }
  }

  async function copyLink(row: SiteRow) {
    try {
      await navigator.clipboard.writeText(row.status === "published" ? publishedUrl(row) : previewUrl(row.preview_token));
      setCopiedId(row.id);
      setTimeout(() => setCopiedId((c) => (c === row.id ? null : c)), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <Layout>
      <div className="container mx-auto max-w-4xl px-4 py-10">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
              {mine ? <FolderOpen className="w-6 h-6 text-fuchsia-500" /> : <Radio className="w-6 h-6 text-emerald-500" />}
              {mine ? pick(lang, "My sites", "Mis sitios") : pick(lang, "Live Demos", "Demos en vivo")}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {mine
                ? pick(
                  lang,
                  "The sites you created or edited. Open one to keep editing, see its preview or copy its link.",
                  "Los sitios que usted creó o editó. Abra uno para seguir editándolo, ver su vista previa o copiar su enlace.",
                )
                : pick(
                  lang,
                  "Saved sites and demos. A draft can only be seen through its preview link; suspend a published site and it stops showing within a minute.",
                  "Sitios y demos guardados. Un borrador solo se ve con su enlace de vista previa; suspenda un sitio publicado y deja de verse en un minuto.",
                )}
            </p>
          </div>
          {rows && (
            <div className="text-sm font-semibold px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              {pick(lang, `${liveCount} live / ${rows.length} total`, `${liveCount} en vivo / ${rows.length} en total`)}
            </div>
          )}
        </div>

        {!mine && (
          <section className="mb-7 rounded-2xl overflow-hidden border border-border/70 bg-card flex flex-wrap items-center gap-4 p-4" aria-label="JBrito Restoration">
            <a href="/jbrito-restoration/" target="_blank" rel="noopener noreferrer" className="w-32 max-w-full rounded-xl overflow-hidden">
              <img src="/jbrito-restoration/media/glass.jpg" alt="JBrito Restoration" className="w-full aspect-[1.7] object-cover" />
            </a>
            <div className="flex-1 min-w-[150px]">
              <div className="font-semibold">JBrito Restoration</div>
              <p className="text-sm text-muted-foreground">{pick(lang, "Client preview · Miami Gardens, FL", "Presentación para el cliente · Miami Gardens, FL")}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              <a className="rounded-lg inline-flex items-center font-medium text-sm px-3 py-2.5 border gap-2" href="/jbrito-restoration/" target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4"/>{pick(lang,"Preview","Ver sitio")}</a>
              <button className="rounded-lg bg-primary text-primary-foreground inline-flex gap-2 items-center font-semibold text-sm px-3 py-2.5" onClick={async()=>{
                try {
                  await navigator.clipboard.writeText(new URL("/jbrito-restoration/",window.location.origin).href);
                  setCopiedId("jbrito-preview");
                  window.setTimeout(()=>setCopiedId(id=>id==="jbrito-preview"?null:id),1800);
                } catch { window.prompt(pick(lang,"Copy preview link","Copiar enlace"),new URL("/jbrito-restoration/",window.location.origin).href); }
              }}>
                {copiedId==="jbrito-preview"?<Check className="size-4"/>:<Copy className="size-4"/>}
                {copiedId==="jbrito-preview"?pick(lang,"Copied","Copiado"):pick(lang,"Copy link","Copiar enlace")}
              </button>
            </div>
          </section>
        )}
        {!mine && (
          <section className="mb-7 rounded-2xl overflow-hidden border border-border/70 bg-card flex flex-wrap items-center gap-4 p-4" aria-label="X'O Beauty Spa">
            <a href="/xo-beauty-spa/" target="_blank" rel="noopener noreferrer" className="w-32 max-w-full rounded-xl overflow-hidden">
              <img src="/xo-beauty-spa/estudio/5.jpg" alt="X'O Beauty Spa" className="w-full aspect-[1.7] object-cover" />
            </a>
            <div className="flex-1 min-w-[150px]">
              <div className="font-semibold">X'O Beauty Spa</div>
              <p className="text-sm text-muted-foreground">{pick(lang, "Client site · San José, Costa Rica", "Sitio del cliente · San José, Costa Rica")}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              <a className="rounded-lg inline-flex items-center font-medium text-sm px-3 py-2.5 border gap-2" href="/xo-beauty-spa/" target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4"/>{pick(lang,"Open site","Ver sitio")}</a>
              <button className="rounded-lg bg-primary text-primary-foreground inline-flex gap-2 items-center font-semibold text-sm px-3 py-2.5" onClick={async()=>{
                try {
                  await navigator.clipboard.writeText(new URL("/xo-beauty-spa/",window.location.origin).href);
                  setCopiedId("xo-preview");
                  window.setTimeout(()=>setCopiedId(id=>id==="xo-preview"?null:id),1800);
                } catch { window.prompt(pick(lang,"Copy site link","Copiar enlace"),new URL("/xo-beauty-spa/",window.location.origin).href); }
              }}>
                {copiedId==="xo-preview"?<Check className="size-4"/>:<Copy className="size-4"/>}
                {copiedId==="xo-preview"?pick(lang,"Copied","Copiado"):pick(lang,"Copy link","Copiar enlace")}
              </button>
            </div>
          </section>
        )}
        {!mine && (
          <section className="mb-7 rounded-2xl overflow-hidden border border-border/70 bg-card flex flex-wrap items-center gap-4 p-4" aria-label="Jireh Prime Electric">
            <a href="/jireh-prime-electric/" target="_blank" rel="noopener noreferrer" className="w-32 max-w-full rounded-xl overflow-hidden">
              <img src="/jireh-prime-electric/media/social.webp" alt="Jireh Prime Electric" className="w-full aspect-[1.7] object-cover" />
            </a>
            <div className="flex-1 min-w-[150px]">
              <div className="font-semibold">Jireh Prime Electric</div>
              <p className="text-sm text-muted-foreground">{pick(lang, "Client preview · Los Angeles, CA", "Presentación para el cliente · Los Angeles, CA")}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              <a className="rounded-lg inline-flex items-center font-medium text-sm px-3 py-2.5 border gap-2" href="/jireh-prime-electric/" target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4"/>{pick(lang,"Preview","Ver sitio")}</a>
              <button className="rounded-lg bg-primary text-primary-foreground inline-flex gap-2 items-center font-semibold text-sm px-3 py-2.5" onClick={async()=>{
                try {
                  await navigator.clipboard.writeText(new URL("/jireh-prime-electric/",window.location.origin).href);
                  setCopiedId("jireh-preview");
                  window.setTimeout(()=>setCopiedId(id=>id==="jireh-preview"?null:id),1800);
                } catch { window.prompt(pick(lang,"Copy preview link","Copiar enlace"),new URL("/jireh-prime-electric/",window.location.origin).href); }
              }}>
                {copiedId==="jireh-preview"?<Check className="size-4"/>:<Copy className="size-4"/>}
                {copiedId==="jireh-preview"?pick(lang,"Copied","Copiado"):pick(lang,"Copy link","Copiar enlace")}
              </button>
            </div>
          </section>
        )}

        {error && (
          <div className="flex items-center gap-2 text-sm text-red-500 mb-4">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        {!rows && !error && (
          <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
            <Loader2 className="w-5 h-5 animate-spin" /> {pick(lang, "Loading demos…", "Cargando demos…")}
          </div>
        )}

        {rows && rows.length === 0 && (
          <div className="text-center text-muted-foreground py-16">
            {mine
              ? pick(lang, "You have not created or saved a site yet. Pick a template to start one.", "Todavía no ha creado ni guardado ningún sitio. Elija una plantilla para empezar.")
              : pick(lang, "No demos created yet.", "No hay demos todavía.")}
          </div>
        )}

        <div className="space-y-3">
          {rows?.map((row) => {
            const tpl = getTemplate(row.slug);
            const live = row.status === "published";
            const locale = lang === "es" ? "es-US" : "en-US";
            const dateStr = new Date(row.created_at).toLocaleDateString(locale, {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            // How long a live site has been up, so staff can end a one-week trial (Suspend).
            const publishedAgo = live && row.published_at
              ? new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
                  -Math.floor((Date.now() - Date.parse(row.published_at)) / DAY_MS),
                  "day",
                )
              : null;
            return (
              <div
                key={row.id}
                className={`rounded-xl border p-4 flex items-center gap-4 transition-colors ${
                  live || row.status === "draft"
                    ? "bg-card border-border"
                    : "bg-muted/40 border-border/60 opacity-70"
                }`}
                data-testid={`demo-row-${row.id}`}
              >
                <span
                  className={`shrink-0 w-2.5 h-2.5 rounded-full ${
                    live ? "bg-emerald-500 animate-pulse" : row.status === "draft" ? "bg-amber-400" : "bg-slate-400"
                  }`}
                  title={STATUS_LABEL[row.status][lang]}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold truncate">{row.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {STATUS_LABEL[row.status][lang]} · {tpl ? `${pick(lang, tpl.industry, tpl.industryEs)} · ` : ""}
                    {row.city ? `${row.city} · ` : ""}
                    {row.client_name ?? "Demo"}
                    {row.custom_domain ? ` · ${row.custom_domain}${row.domain_status === "active" ? "" : ` (${DOMAIN_STATUS_LABEL[row.domain_status][lang]})`}` : ""}
                    {` · ${dateStr}`}
                    {publishedAgo && ` · ${pick(lang, "Published", "Publicado")} ${publishedAgo}`}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href={`/sites/${row.id}/edit`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-md border border-border hover:bg-foreground/5 transition-colors"
                    data-testid={`link-edit-${row.id}`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{pick(lang, "Edit", "Editar")}</span>
                  </Link>
                  {row.status !== "archived" && (
                    <a
                      href={previewUrl(row.preview_token)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-md border border-border hover:bg-foreground/5 transition-colors"
                      data-testid={`link-preview-${row.id}`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{pick(lang, "Preview", "Vista previa")}</span>
                    </a>
                  )}
                  {live ? (
                    <>
                      <a
                        href={publishedUrl(row)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-md border border-border hover:bg-foreground/5 transition-colors"
                        data-testid={`link-open-${row.id}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{pick(lang, "Open", "Abrir")}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyLink(row)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-md border border-border hover:bg-foreground/5 ${PRESS}`}
                        data-testid={`button-copy-${row.id}`}
                      >
                        <IconSwap swapped={copiedId === row.id} from={<Copy className="w-3.5 h-3.5" />} to={<Check className="w-3.5 h-3.5 text-emerald-500" />} />
                        <span className="hidden sm:inline">
                          {copiedId === row.id ? pick(lang, "Copied", "Copiado") : pick(lang, "Copy", "Copiar")}
                        </span>
                      </button>
                    </>
                  ) : row.status === "suspended" && (
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground px-2">
                      <Power className="w-3.5 h-3.5" /> {pick(lang, "Off", "Apagado")}
                    </span>
                  )}
                  {(live || row.status === "suspended") && (
                    <Switch
                      checked={live}
                      disabled={busyId === row.id}
                      onCheckedChange={(v) => toggle(row, v)}
                      aria-label={live ? pick(lang, "Suspend site", "Suspender sitio") : pick(lang, "Resume site", "Reactivar sitio")}
                      data-testid={`switch-${row.id}`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
