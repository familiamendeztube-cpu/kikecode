import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { hasSecretariaSection, SiteRenderer } from "@/sites/site-renderer";
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import { supabase } from "@/lib/plw";
import { previewUrl, publishedUrl } from "@/lib/saved-site";
import { templateVersion } from "@/templates";
import type { BusinessTemplate, Lang } from "@/templates/types";
import { SiteEditor } from "./site-editor";
import { EditProvider } from "./editable";
import { blankLike, getByPath, setByPath, type EditPath } from "./edit-path";
import { compressImage, storeImage, validatePhotos, MAX_GALLERY_PHOTOS } from "./images";
import { formatPhone } from "@/lib/phone";
import { brandFields, saveErrorFields, saveErrorMessage, saveSite, type BrandFields, type SavedSiteRef } from "./save";
import { applyAiEdits, askAi, type ChatMsg } from "./ai";
import { useSiteLifecycle } from "./lifecycle";
import { AiChatLog, AiComposer, ClientInfoPanel, ContentCheckPanel, PhotosPanel, PublishPanel, SecretariaPanel, SharePanel, type ShareState } from "./panels";
import { isSampleContent } from "@/sites/business/ui";
import { pick } from "@/lib/i18n";
import { useOperatorLang } from "@/lib/operator-lang";

type ClientOption = { id: string; business_name: string };
type SeedPhotos = { hero?: string; gallery?: string[]; teamPortrait?: string };

const seedCount = (seed?: SeedPhotos) => (seed?.hero ? 1 : 0) + (seed?.gallery?.length ?? 0);

/** Put photos into the gallery from the start, replacing what is there. */
function fillGallery(existing: string[], urls: string[]): string[] {
  const merged = [...existing];
  urls.forEach((u, i) => {
    if (i < merged.length) merged[i] = u;
    else merged.push(u);
  });
  return merged;
}

/** The live site with the operator's editing drawer: every field, photos, AI copy and saving. */
export default function Customizer({
  original,
  seedPhotos,
  startOpen = false,
  initialMessage,
  savedSite,
}: {
  original: BusinessTemplate;
  /** Photos already baked into `original.media` (e.g. from the AI builder) that
   *  should also be persisted when the agent creates a share link. */
  seedPhotos?: SeedPhotos;
  /** Open the editor drawer immediately (used by the AI "create a site" flow). */
  startOpen?: boolean;
  /** If set, auto-send this to the AI once on mount (used by the AI "create a
   *  site" flow to fill the chosen template's copy for the described business). */
  initialMessage?: string;
  /** Editing a site already saved in PLW (the /sites/:id/edit page). */
  savedSite?: SavedSiteRef;
}) {
  const { lang } = useOperatorLang();
  const [tpl, setTpl] = useState<BusinessTemplate>(original);
  // "Personalizar" links here with ?customize=1; "Ver en vivo" links here without it and
  // shows the site alone, with no editor launcher over it.
  const customizeLink = new URLSearchParams(window.location.search).get("customize") === "1";
  const editing = startOpen || customizeLink || !!savedSite;
  const [open, setOpen] = useState(startOpen || customizeLink);
  const [editLang, setEditLang] = useState<Lang>(original.lockedLang ?? original.defaultLang ?? "es");
  const [fields, setFields] = useState<BrandFields>(() => brandFields(original.brand));

  // Once saved, later saves update the same site, so its link never changes.
  const [siteId, setSiteId] = useState<string | null>(savedSite?.id ?? null);
  const [clientId, setClientId] = useState(savedSite?.clientId ?? "");
  const [customDomain, setCustomDomain] = useState(savedSite?.customDomain ?? "");
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [share, setShare] = useState<ShareState>(null);
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  // Fields the last save rejected, flagged red until the next save.
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const lifecycle = useSiteLifecycle(siteId);
  const savedVersion = lifecycle.site?.template_version ?? null;
  const currentVersion = templateVersion(original.slug);
  const templateNotice = savedVersion !== null && savedVersion < currentVersion
    ? pick(
      lang,
      `This site was saved with version ${savedVersion} of its template; the template is now version ${currentVersion}. Check the preview before publishing.`,
      `Este sitio se guardó con la versión ${savedVersion} de su plantilla; la plantilla ahora está en la versión ${currentVersion}. Revise la vista previa antes de publicar.`,
    )
    : null;

  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoNotice, setPhotoNotice] = useState<string | null>(null);
  const [uploads, setUploads] = useState(0);
  // Photos the agent attached in the AI chat, staged until the next send. On
  // send they are placed on the site (hero + gallery) and passed to the AI.
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const photoCountRef = useRef(seedCount(seedPhotos));

  // PLW clients a site can be linked to; RLS returns only the ones this staff member may see.
  useEffect(() => {
    let cancelled = false;
    supabase.from("clients").select("id, business_name").order("business_name").then(({ data }) => {
      if (!cancelled && data) setClients(data as ClientOption[]);
    });
    return () => { cancelled = true; };
  }, []);

  // Re-seed if the incoming template changes (e.g. a new AI generation).
  useEffect(() => {
    setTpl(original);
  }, [original]);

  // AI "create a site" flow: once, after mount, send the user's description
  // through the proven /customize path so the copy is written in the correct
  // field shape for the chosen template.
  const autoSentRef = useRef(false);
  useEffect(() => {
    if (!initialMessage || autoSentRef.current) return;
    autoSentRef.current = true;
    void sendChat(initialMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage]);

  /** Every edit makes a shown share link stale. */
  function edit(update: (cur: BusinessTemplate) => BusinessTemplate) {
    setTpl(update);
    setShare(null);
  }

  // Generic field handlers used by the universal SiteEditor (and inline edit).
  function setField(path: EditPath, value: unknown) {
    edit((cur) => setByPath(cur, path, value));
  }
  /** Runs a photo upload while the drawer says "Uploading photos…" (compressing and storing take seconds). */
  async function uploading<T>(work: () => Promise<T>): Promise<T> {
    setUploads((n) => n + 1);
    try {
      return await work();
    } finally {
      setUploads((n) => n - 1);
    }
  }
  async function uploadField(path: EditPath, file: File) {
    if (!file.type.startsWith("image/")) return;
    setField(path, await uploading(async () => storeImage(await compressImage(file), siteId)));
  }
  function addItem(path: EditPath) {
    edit((cur) => {
      const arr = getByPath(cur, path);
      if (!Array.isArray(arr)) return cur;
      const sample = arr.length > 0 ? arr[arr.length - 1] : "";
      return setByPath(cur, [...path, arr.length], blankLike(sample));
    });
  }
  function removeItem(path: EditPath, index: number) {
    edit((cur) => {
      const arr = getByPath(cur, path);
      if (!Array.isArray(arr)) return cur;
      return setByPath(cur, path, arr.filter((_, i) => i !== index));
    });
  }

  function applyBrandFields() {
    setTpl((cur) => ({ ...cur, brand: { ...cur.brand, ...fields, ...formatPhone(fields.phone) } }));
  }

  function resetAll() {
    setTpl(original);
    setFields(brandFields(original.brand));
    setChat([]);
    setError(null);
    setPhotoNotice(null);
    photoCountRef.current = seedCount(seedPhotos);
    setPendingImages([]);
    setShare(null);
    setShareError(null);
  }

  async function shareWithClient() {
    if (sharing) return;
    setSharing(true);
    setShareError(null);
    setInvalidFields([]);
    try {
      const saved = await saveSite({ siteId, slug: original.slug, fields, tpl, clientId, customDomain });
      // A new id reloads the lifecycle by itself; the same id needs a refresh.
      if (saved.id === siteId) void lifecycle.refresh().catch(() => {});
      setSiteId(saved.id);
      setShare({ url: saved.url, copied: null });
    } catch (e) {
      setShareError(saveErrorMessage(e));
      // Take the operator to the first rejected field that has an input in the drawer.
      const bad = saveErrorFields(e);
      setInvalidFields(bad);
      const target = bad.map((name) => document.getElementById(`edit-${name}`)).find(Boolean);
      target?.scrollIntoView({ block: "center" });
      target?.focus({ preventScroll: true });
    } finally {
      setSharing(false);
    }
  }

  /** Copy the preview link, or both links for WhatsApp: the site first, then its Secretaria IA. */
  async function copyShareUrl(which: "site" | "both") {
    if (!share) return;
    try {
      await navigator.clipboard.writeText(which === "both" ? `${share.url}\n${share.url}/secretaria` : share.url);
      setShare({ ...share, copied: which });
      setTimeout(() => setShare((s) => (s ? { ...s, copied: null } : s)), 2000);
    } catch {
      /* ignore */
    }
  }

  /** Validated, compressed photos for an upload (counted against the limit), as data URLs. */
  async function takePhotos(files: File[]): Promise<string[]> {
    const { ok, reason } = validatePhotos(files, photoCountRef.current, lang);
    setPhotoNotice(reason);
    return Promise.all(ok.map((f) => compressImage(f)));
  }

  /** The same photos stored in PLW Storage: the URLs the site keeps. */
  async function storePhotos(files: File[]): Promise<string[]> {
    return uploading(async () => Promise.all((await takePhotos(files)).map((url) => storeImage(url, siteId))));
  }

  async function uploadHero(file: File) {
    const [url] = await storePhotos([file]);
    if (!url) return;
    edit((cur) => ({
      ...cur,
      media: cur.media ? { ...cur.media, hero: url } : { hero: url, gallery: [], teamPortrait: url },
    }));
    photoCountRef.current += 1;
  }

  async function uploadGallery(files: FileList) {
    const urls = await storePhotos(Array.from(files).slice(0, MAX_GALLERY_PHOTOS));
    if (!urls.length) return;
    edit((cur) => {
      const gallery = fillGallery(cur.media?.gallery ?? [], urls);
      return { ...cur, media: cur.media ? { ...cur.media, gallery } : { hero: urls[0], gallery, teamPortrait: urls[0] } };
    });
    photoCountRef.current += urls.length;
  }

  /** Place chat-attached photos onto the live site: first becomes the hero, all
   *  fill the gallery from the start. Saving stores them with the site. */
  function placeChatPhotos(urls: string[]) {
    if (!urls.length) return;
    // Only claim the hero slot if the user hasn't already chosen a custom hero
    // (i.e. it's still empty or the template default) — otherwise just fill gallery.
    const curHero = tpl.media?.hero;
    const heroIsDefault = !curHero || curHero === original.media?.hero;
    const hero = heroIsDefault ? urls[0] : curHero;
    edit((cur) => {
      const gallery = fillGallery(cur.media?.gallery ?? [], urls);
      return { ...cur, media: cur.media ? { ...cur.media, hero, gallery } : { hero, gallery, teamPortrait: hero } };
    });
    photoCountRef.current += urls.length;
  }

  async function attachChatPhotos(files: File[]) {
    const urls = await takePhotos(files);
    if (urls.length) setPendingImages((prev) => [...prev, ...urls].slice(0, 6));
  }

  async function sendChat(override?: string) {
    const imgs = pendingImages;
    const typed = (override ?? input).trim();
    const fallback =
      editLang === "es"
        ? "Aquí están las fotos del cliente — colócalas en el sitio y ajusta el texto y los pies de foto."
        : "Here are the client's photos — place them on the site and match the copy and captions to them.";
    const msg = typed || (imgs.length ? fallback : "");
    if (!msg || sending) return;
    if (override === undefined) setInput("");
    setPendingImages([]);
    setError(null);
    setSending(true);
    // Place attached photos on the site (stored copies), then tell the AI about
    // them: kike-ai reads the images themselves, so it gets the data URLs.
    if (imgs.length) placeChatPhotos(await Promise.all(imgs.map((url) => storeImage(url, siteId))));
    const nextChat: ChatMsg[] = [...chat, { role: "user", content: msg }];
    setChat(nextChat);

    try {
      const data = await askAi(tpl, chat, msg, photoCountRef.current, imgs);
      // Applied to the latest draft (the operator may have edited meanwhile); the
      // skipped count and the client-info fields come from the site the AI saw.
      setTpl((cur) => applyAiEdits(cur, data.edits).tpl);
      const seen = applyAiEdits(tpl, data.edits);
      setFields((f) => {
        const next = { ...f };
        for (const key of Object.keys(f) as (keyof BrandFields)[]) if (seen.tpl.brand[key] !== tpl.brand[key]) next[key] = seen.tpl.brand[key];
        return next;
      });
      const skippedNote = seen.skipped
        ? `\n\n⚠️ ${pick(
          lang,
          `${seen.skipped} of these changes could not be applied: it would have broken the page or used a photo the site does not have. Try asking in other words.`,
          `${seen.skipped} de estos cambios no se pudieron aplicar: habrían dañado la página o usado una foto que el sitio no tiene. Intente pedirlo de otra forma.`,
        )}`
        : "";
      setChat([...nextChat, { role: "assistant", content: data.reply + skippedNote }]);
    } catch (e) {
      const m = e instanceof Error ? e.message : pick(lang, "Request failed", "No se pudo completar la solicitud");
      setError(m);
      setChat([...nextChat, { role: "assistant", content: `⚠️ ${m}` }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="relative">
      <EditProvider editing={open} onText={setField} onImage={uploadField}>
        <SiteRenderer template={tpl} />
      </EditProvider>

      {/* Floating launcher — below the shared site's availability bar and nav (114px together), so it never covers them. */}
      {editing && !open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed top-32 right-4 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white text-sm font-semibold shadow-2xl shadow-fuchsia-500/30 hover:scale-105 active:scale-[0.97] transition"
          data-testid="button-open-customizer"
        >
          <Sparkles className="w-4 h-4" />
          {pick(lang, "Customize for client", "Personalizar para el cliente")}
        </button>
      )}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="hidden" />
        <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 bg-slate-950 text-white border-l border-slate-800">
          <SheetHeader className="px-5 py-4 border-b border-slate-800 bg-gradient-to-r from-fuchsia-950/40 to-purple-950/40">
            <SheetTitle className="text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-fuchsia-400" />
              {pick(lang, "Client Customizer", "Editor del cliente")}
            </SheetTitle>
            <p role="status" className="text-[11px] text-fuchsia-200 flex items-center gap-1.5 empty:hidden">
              {uploads > 0 && <><Loader2 className="w-3.5 h-3.5 animate-spin" /> {pick(lang, "Uploading photos…", "Subiendo fotos…")}</>}
            </p>
            <SheetDescription className="text-slate-400 text-xs">
              {pick(
                lang,
                "Fill in the client info, drop in their photos, then chat with the AI to tune the copy. Changes show here live; saving keeps a private draft, and only publishing makes it public.",
                "Llene los datos del cliente, agregue sus fotos y converse con la IA para ajustar los textos. Los cambios se ven aquí al instante; al guardar se crea un borrador privado y solo al publicar se hace público.",
              )}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
            <ClientInfoPanel fields={fields} invalid={invalidFields} onChange={setFields} onApply={applyBrandFields} />

            {/* Universal editor — every word and image */}
            <section className="space-y-3">
              <h3 className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{pick(lang, "Edit every field", "Editar cada campo")}</h3>
              <p className="text-[11px] text-slate-500">
                {pick(
                  lang,
                  "Click any section to expand it. Every word and image on the site is editable here — switch EN/ES to edit each language.",
                  "Haga clic en una sección para abrirla. Aquí puede editar cada palabra e imagen del sitio; cambie entre EN y ES para editar cada idioma.",
                )}
              </p>
              <SiteEditor
                tpl={tpl}
                lang={editLang}
                onLangChange={setEditLang}
                onChange={setField}
                onUpload={uploadField}
                onAddItem={addItem}
                onRemoveItem={removeItem}
              />
            </section>

            <PhotosPanel photoCount={photoCountRef.current} notice={photoNotice} onHero={uploadHero} onGallery={uploadGallery} />

            <SecretariaPanel
              applies={hasSecretariaSection(tpl)}
              on={!!tpl.secretaria}
              onChange={(on) => edit((cur) => ({ ...cur, secretaria: on }))}
            />

            <ContentCheckPanel
              applies={!tpl.realBusiness}
              confirmed={!!tpl.contentConfirmed}
              onConfirmed={(confirmed) => edit((cur) => ({ ...cur, contentConfirmed: confirmed }))}
            />

            <SharePanel
              clients={clients}
              clientId={clientId}
              onClientId={(id) => { setClientId(id); setShare(null); }}
              customDomain={customDomain}
              onCustomDomain={(domain) => { setCustomDomain(domain); setShare(null); }}
              saved={!!siteId}
              saving={sharing}
              error={shareError}
              invalid={invalidFields}
              share={share}
              secretaria={!!tpl.secretaria && hasSecretariaSection(tpl)}
              onSave={shareWithClient}
              onCopy={copyShareUrl}
            />

            {siteId && (
              <PublishPanel
                lifecycle={lifecycle}
                previewLink={lifecycle.site ? previewUrl(lifecycle.site.preview_token) : null}
                publicLink={lifecycle.site ? publishedUrl(lifecycle.site) : null}
                templateNotice={templateNotice}
                sampleNotice={isSampleContent(tpl)
                  ? pick(
                    lang,
                    "Visitors see this site's reviews and claims tagged as samples until you confirm them under \"Reviews & claims\" and save.",
                    "Los visitantes ven las reseñas y afirmaciones de este sitio marcadas como ejemplo hasta que usted las confirme en \"Reseñas y afirmaciones\" y guarde.",
                  )
                  : null}
              />
            )}

            <AiChatLog chat={chat} sending={sending} error={error} />
          </div>

          <AiComposer
            input={input}
            onInput={setInput}
            pendingImages={pendingImages}
            onRemoveImage={(i) => setPendingImages((prev) => prev.filter((_, j) => j !== i))}
            onAttach={attachChatPhotos}
            onSend={() => void sendChat()}
            sending={sending}
            onReset={resetAll}
            onClose={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
