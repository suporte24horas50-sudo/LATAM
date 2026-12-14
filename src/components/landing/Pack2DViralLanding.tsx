import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clapperboard,
  Download,
  Film,
  FolderOpen,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { OFFER, isConfigured, type PlanId } from "@/config/offer";
import { goToCheckout } from "@/lib/tracking/checkout";
import { trackViewContent } from "@/lib/tracking/pixel";
import { captureTrackingParams } from "@/lib/tracking/utm";
import { CheckoutButton } from "./CheckoutButton";
import { OfferNotice } from "./OfferNotice";

const VIDEO_SRC =
  "https://app.litevideo.net/embed/b470b357-3437-4312-8e4b-16570c6e4de5?ar=9%3A16&sc=0&sv=0&st=0&sp=0&ap=1&cs=n&io=10&ps=small&ct=%5B%5B%5D%5D&utm_source=organic&utm_campaign=&utm_medium=&utm_content=&utm_term=";
const ASSETS = "https://pack2dviral.vercel.app/assets";

const POSTS = [
  { cover: `${ASSETS}/capa-peixe.webp`, title: "¿Cómo muerde el pez la carnada con el anzuelo a la vista?", views: "1,6 millones de vistas", platform: "Instagram", published: "publicado hace 9 días" },
  { cover: `${ASSETS}/capa-mosquito.webp`, title: "¿Por qué el mosquito te pica más a ti?", views: "401.760 vistas", platform: "YouTube", published: "publicado hace 8 días" },
  { cover: `${ASSETS}/capa-gato.webp`, title: "¿Por qué el gato siempre cae de pie?", views: "331.549 vistas", platform: "YouTube", published: "publicado hace 8 días" },
  { cover: `${ASSETS}/capa-piramides.webp`, title: "Te mintieron sobre las pirámides", views: "250.059 vistas", platform: "YouTube", published: "publicado hace 9 días" },
  { cover: `${ASSETS}/capa-cachorro.webp`, title: "¿Por qué el perro no puede comer chocolate?", views: "194.061 vistas en 22 horas", platform: "YouTube", published: "publicado hace 7 días" },
];

const STEPS = [
  { n: "01", t: "Elige una historia", d: "Elige una categoría que combine con el tema de tu perfil." },
  { n: "02", t: "Descarga el video", d: "Descarga el archivo en tu celular o computadora." },
  { n: "03", t: "Prepara la publicación", d: "Agrega tu descripción y haz los ajustes que quieras." },
  { n: "04", t: "Publica y da seguimiento", d: "Publica y sigue el rendimiento en tu propia cuenta." },
];
const MOBILE_STEP_ICONS = [FolderOpen, Download, MousePointerClick, Zap];
const DESKTOP_STEP_ICONS = [Download, FolderOpen, MousePointerClick, Zap];

const CATEGORIES = [
  { number: "01", icon: "◈", title: "Supervivencia", description: "Desafíos, decisiones y situaciones extremas." },
  { number: "02", icon: "⌕", title: "Misterio", description: "Historias que despiertan curiosidad." },
  { number: "03", icon: "◇", title: "Drama y emoción", description: "Narrativas con giros y conflictos." },
  { number: "04", icon: "↗", title: "Acción y aventura", description: "Movimiento, tensión y escenas dinámicas." },
  { number: "05", icon: "✳", title: "Motivación", description: "Historias de perseverancia y superación." },
  { number: "06", icon: "◉", title: "Terror y suspenso", description: "Tensión de principio a fin." },
];

const AI_ITEMS = [
  "Encuentra ideas para nuevas historias",
  "Organiza el guion con inicio, desarrollo y final",
  "Planifica escenas y personajes",
  "Prepara el contenido para edición y publicación",
];

const COMMENTS = [
  "¡Necesito ver la continuación de esta historia!",
  "El final me tomó por sorpresa 😳",
  "¡Haz la parte 2, por favor!",
  "No me esperaba ese giro.",
  "¡Ya quiero ver la próxima!",
];
const AVATAR_COLORS = ["#8c63ff", "#2386e9", "#17a477", "#f0a02d", "#e55d42"];
const AVATAR_LETTERS = ["L", "M", "J", "A", "R"];

const FAQ = [
  { q: "¿Cómo recibo el acceso al Pack 2D Viral?", a: "El acceso es digital y se entrega después de la confirmación del pago, a través de los datos que indiques en el checkout." },
  { q: "¿Qué encuentro dentro de la biblioteca?", a: "La oferta incluye más de 5.000 videos Stickman organizados por tema, listos para descargar y preparar para publicar." },
  { q: "¿En qué plataformas puedo publicar?", a: "Los videos están pensados para formatos de videos cortos, como TikTok, Instagram Reels y YouTube Shorts. Revisa siempre las reglas y los derechos de uso de cada archivo." },
  { q: "¿Necesito saber editar videos?", a: "El pack está pensado para facilitar el acceso a videos listos. Si quieres, puedes ajustar la descripción, el texto u otros elementos en tu editor favorito." },
  { q: "¿El plan completo tiene materiales extra?", a: "Sí. El plan Acceso completo + materiales extra incluye materiales complementarios sobre ideas, guiones y creación de videos con IA." },
  { q: "¿El pago es mensual?", a: "No. El pago es único, sin mensualidades." },
  { q: "¿Puedo pedir un reembolso?", a: "Cuentas con una garantía de 7 días, según las condiciones indicadas en el checkout." },
];

function Section({ id, muted, className, children }: { id: string; muted?: boolean; className: string; children: ReactNode }) {
  return (
    <section id={id} className={`pack2d-section ${muted ? "pack2d-section--muted " : ""}${className}`}>
      <div className="pack2d-container">{children}</div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, text, center }: { eyebrow: string; title: ReactNode; text?: string; center?: boolean }) {
  return (
    <div className={`pack2d-section-title${center ? " pack2d-section-title--center" : ""}`}>
      <p className="pack2d-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="pack2d-section-intro">{text}</p>}
    </div>
  );
}

function Checklist({ items, compact }: { items: string[]; compact?: boolean }) {
  return (
    <ul className={`pack2d-checklist${compact ? " pack2d-checklist--compact" : ""}`}>
      {items.map((i) => (
        <li key={i}>
          <span>
            <Check size={13} />
          </span>
          {i}
        </li>
      ))}
    </ul>
  );
}

function Price({ label }: { label: string }) {
  if (!label) return <span className="pack2d-price-pending">{OFFER.pricePending}</span>;
  const [int, dec] = label.split(",");
  return (
    <span>
      {OFFER.currencySymbol && <sup>{OFFER.currencySymbol}</sup>}
      {int}
      {dec && <em>,{dec}</em>}
    </span>
  );
}

function Plan({ planId, onBasicClick }: { planId: PlanId; onBasicClick?: () => void }) {
  const plan = OFFER.plans[planId];
  const full = planId === "completo";
  return (
    <article className={`pack2d-plan ${full ? "pack2d-plan--featured" : ""}`}>
      {full && <span className="pack2d-plan-badge">MÁS CONVENIENTE</span>}
      <div className="pack2d-plan-head">
        <span className="pack2d-plan-eyebrow">{full ? "ACCESO COMPLETO" : "ACCESO ESENCIAL"}</span>
        <h3>{plan.name}</h3>
        <p>{plan.summary}</p>
      </div>
      <Checklist items={plan.features} compact />
      <div className="pack2d-plan-price">
        <small>Pago único</small>
        <Price label={plan.priceLabel} />
        <small>Acceso digital</small>
      </div>
      <CheckoutButton planId={planId} className="pack2d-cta" {...(onBasicClick ? { onClick: onBasicClick } : {})}>
        {full ? "QUIERO EL ACCESO COMPLETO" : "QUIERO EL PACK BÁSICO"} <ArrowRight size={16} />
      </CheckoutButton>
      <p className="pack2d-plan-safe">
        <ShieldCheck size={13} /> Garantía de {OFFER.guaranteeDays} días
      </p>
    </article>
  );
}

function Comment({ text, index }: { text: string; index: number }) {
  return (
    <article className="pack2d-comment">
      <div className="pack2d-comment-avatar" style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}>
        {AVATAR_LETTERS[index]}
      </div>
      <div>
        <span>EJEMPLO DE COMENTARIO</span>
        <p>{text}</p>
        <small>Responder · Me gusta · Ver continuación</small>
      </div>
    </article>
  );
}

function CommentsBlock() {
  return (
    <>
      <SectionTitle
        eyebrow="HISTORIAS QUE GENERAN CONVERSACIÓN"
        title={
          <>
            Cuando la historia es buena, los comentarios se ven <strong>así.</strong>
          </>
        }
        text="Ejemplos demostrativos de reacciones que una narrativa atrapante puede despertar. No son testimonios reales."
        center
      />
      <div className="pack2d-comments-grid">
        {COMMENTS.map((c, i) => (
          <Comment key={c} text={c} index={i} />
        ))}
      </div>
    </>
  );
}

function UpsellModal({ seconds, onClose }: { seconds: number; onClose: () => void }) {
  const { upsell, plans } = OFFER;
  const upsellReady = isConfigured(upsell.checkoutUrl);
  const basicReady = isConfigured(plans.essencial.checkoutUrl);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-overlay px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pack2d-upsell-title"
    >
      <div className="relative max-h-full w-full max-w-md overflow-y-auto rounded-2xl border border-primary/30 bg-background p-6 text-foreground shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Cerrar oferta" className="absolute right-3 top-3 rounded-full p-2 text-muted-foreground hover:bg-muted">
          ×
        </button>
        <p className="mb-2 text-center text-xs font-extrabold uppercase tracking-[.18em] text-primary">Oferta única · Solo en esta pantalla</p>
        <h2 id="pack2d-upsell-title" className="mb-2 text-center text-2xl font-black leading-tight">
          ¡Espera! Oferta única
        </h2>
        <p className="mb-4 text-center text-base font-semibold">
          Llévate el <em>Completo</em> por solo{" "}
          <strong className="text-primary">{upsell.extraLabel || "un poco más"}</strong>
        </p>
        <p className="mb-4 text-center text-sm text-muted-foreground">
          Llévate <strong>+5.000 videos</strong> y el bono. Solo ahora.
        </p>
        <ul className="mb-5 space-y-3 text-sm">
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong>+5.000 videos</strong> en lugar de 200
            </span>
          </li>
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Organizados por tema y series</span>
          </li>
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong>Bono:</strong> materiales para crear desde cero con IA
            </span>
          </li>
        </ul>
        <div className="mb-4 text-center">
          {upsell.originalPriceLabel && (
            <p className="text-sm text-muted-foreground">
              De <s>{upsell.originalPriceLabel}</s> a
            </p>
          )}
          <p className={upsell.priceLabel ? "text-4xl font-black text-primary" : "text-base font-semibold text-muted-foreground"}>
            {upsell.priceLabel || OFFER.pricePending}
          </p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">
            Esta condición termina en {mm}:{ss}
          </p>
        </div>
        <button
          type="button"
          disabled={!upsellReady}
          onClick={() => goToCheckout({ url: upsell.checkoutUrl, contentName: "Upgrade a Acceso completo", value: upsell.value })}
          className="mb-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-extrabold text-primary-foreground shadow-lg hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Quiero el Completo {upsell.priceLabel ? `por ${upsell.priceLabel}` : ""} <ArrowRight size={17} />
        </button>
        <button
          type="button"
          disabled={!basicReady}
          onClick={() =>
            goToCheckout({ url: plans.essencial.checkoutUrl, contentName: plans.essencial.name, value: plans.essencial.value })
          }
          className="block min-h-11 w-full text-center text-xs text-muted-foreground underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-60"
        >
          No, solo quiero el Básico de 200 videos
        </button>
      </div>
    </div>
  );
}

export function Pack2DViralLanding() {
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [seconds, setSeconds] = useState(OFFER.upsellTimerSeconds);

  useEffect(() => {
    captureTrackingParams();
    trackViewContent();
  }, []);

  useEffect(() => {
    if (!upsellOpen || seconds <= 0) return;
    const t = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [upsellOpen, seconds]);

  return (
    <main className="pack2d-page">
      <div className="pack2d-topline">
        <span>
          <span className="pack2d-live-dot" /> PACK 2D VIRAL
        </span>
        <span>+5.000 VÍDEOS STICKMAN · ACCESO DIGITAL</span>
      </div>

      <section id="inicio" className="pack2d-hero">
        <div className="pack2d-container pack2d-hero-grid">
          <div className="pack2d-hero-copy">
            <span className="pack2d-kicker">
              <span /> +5.000 VÍDEOS STICKMAN
            </span>
            <h1>
              Ten <strong>+5.000 vídeos Stickman</strong> listos para descargar y publicar.
            </h1>
            <p>
              Encuentra historias en video 2D para TikTok, Reels y YouTube Shorts. Elige el contenido, descárgalo y prepara tu próxima
              publicación sin empezar desde cero.
            </p>
            <a className="pack2d-hero-cta" href="#planos">
              QUIERO VER LOS PLANES{" "}
              <span>
                <ArrowRight size={18} />
              </span>
            </a>
            <div className="pack2d-trust-row">
              <span>
                <Check size={13} /> Acceso digital
              </span>
              <span>
                <Check size={13} /> Videos organizados
              </span>
              <span>
                <Check size={13} /> Garantía de 7 días
              </span>
            </div>
          </div>
          <div className="pack2d-hero-visual">
            <div className="pack2d-hero-video">
              <iframe
                src={VIDEO_SRC}
                title="Ejemplo de video Stickman en formato vertical"
                loading="eager"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

      <nav className="pack2d-anchor-nav" aria-label="Secciones de la página">
        <div className="pack2d-container">
          <a href="#beneficios">Qué recibes</a>
          <i>•</i>
          <a href="#alcance">Videos cortos</a>
          <i>•</i>
          <a href="#como-funciona">Cómo funciona</a>
          <i>•</i>
          <a href="#biblioteca">Temas</a>
          <i>•</i>
          <a href="#ia">Creación con IA</a>
          <i>•</i>
          <a href="#planos">Planes</a>
          <i>•</i>
          <a href="#duvidas">Preguntas</a>
        </div>
      </nav>

      <Section id="beneficios" className="pack2d-benefits">
        <SectionTitle
          eyebrow="CONTENIDO PARA PUBLICAR"
          title="Más opciones de contenido para publicar sin empezar desde cero."
          text="Accede a videos Stickman organizados por tema y elige lo que combina con tu perfil."
        />
        <div className="pack2d-benefit-grid">
          <article>
            <span>
              <Film size={19} />
            </span>
            <h3>Videos Stickman listos</h3>
            <p>Contenidos animados en 2D para armar tus publicaciones.</p>
          </article>
          <article>
            <span>
              <FolderOpen size={19} />
            </span>
            <h3>Temas fáciles de encontrar</h3>
            <p>Navega por las categorías y encuentra el tipo de historia que buscas.</p>
          </article>
          <article>
            <span>
              <Download size={19} />
            </span>
            <h3>Descarga y publica</h3>
            <p>Selecciona el archivo, descárgalo y prepara tu próxima publicación.</p>
          </article>
        </div>
      </Section>

      <Section id="alcance" muted className="pack2d-reach">
        <SectionTitle
          eyebrow="RESULTADOS DE CONTENIDO · YOUTUBE STUDIO"
          title={
            <>
              Los videos Stickman listos pueden alcanzar <strong>millones.</strong>
            </>
          }
          text="Mira ejemplos de publicaciones y las cifras presentadas en esta página. Los resultados varían según el perfil y el contenido, y no están garantizados."
          center
        />
        <img
          src={`${ASSETS}/youtube-28-dias-1600.webp`}
          alt="Captura de YouTube Studio: 11,9 millones de vistas en 28 días, 1,5 millones en las últimas 48 horas y 2,2 mil suscriptores nuevos en el mes"
          className="pack2d-youtube-studio-proof"
          loading="lazy"
          decoding="async"
          width={820}
          height={471}
        />
        <div className="pack2d-mini-stats">
          <div>
            <b>11,9 M</b>
            <span>vistas en 28 días</span>
          </div>
          <div>
            <b>1,5 M</b>
            <span>vistas en 48 horas</span>
          </div>
          <div>
            <b>+2,2 mil</b>
            <span>suscriptores nuevos en el mes</span>
          </div>
        </div>
        <div className="pack2d-featured-posts">
          <div className="pack2d-featured-posts-heading">
            <div>
              <p className="pack2d-eyebrow">PUBLICACIONES DESTACADAS</p>
              <h3>Ejemplos de videos y vistas.</h3>
            </div>
            <span>5 ejemplos</span>
          </div>
          <div className="pack2d-featured-post-grid">
            {POSTS.map((p) => (
              <article key={p.title} className="pack2d-featured-post">
                <div className="pack2d-featured-cover">
                  <img src={p.cover} alt={`Portada del video: ${p.title}`} loading="lazy" decoding="async" />
                </div>
                <div className="pack2d-featured-post-copy">
                  <h4>{p.title}</h4>
                  <strong>{p.views}</strong>
                  <p>
                    {p.platform} <span>·</span> {p.published}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="pack2d-illustrative-note">
            Vistas y fechas según la información proporcionada para esta página. El rendimiento varía según cada publicación y perfil; los
            resultados no están garantizados.
          </p>
        </div>
      </Section>

      <Section id="como-funciona" className="pack2d-how">
        <div className="pack2d-reference-mobile px-1 py-8">
          <div className="mb-7 text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[.18em] text-primary">FÁCIL DE USAR</p>
            <h2 className="mx-auto max-w-sm text-2xl font-black leading-tight text-foreground">Cómo usar el pack: elige, descarga y publica.</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Son pocos pasos: encuentra el video, descarga el archivo y prepara la publicación.
            </p>
            <a
              href="#planos"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-extrabold tracking-wide text-primary-foreground"
            >
              VER OPCIONES DE ACCESO <ArrowRight size={15} />
            </a>
          </div>
          <ol className="mx-auto grid max-w-md grid-cols-1 gap-3">
            {STEPS.map((s, i) => {
              const Icon = MOBILE_STEP_ICONS[i] ?? Zap;
              return (
                <li key={s.n} className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-primary">PASO {s.n}</p>
                    <h3 className="mt-1 text-base font-extrabold leading-snug text-foreground">{s.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="pack2d-reference-desktop pack2d-how-grid">
          <div className="pack2d-how-copy">
            <SectionTitle
              eyebrow="FÁCIL DE USAR"
              title="Cómo usar el pack: elige, descarga y publica."
              text="Son pocos pasos: encuentra el video, descarga el archivo y prepara la publicación."
            />
            <a href="#planos" className="pack2d-secondary-link">
              VER OPCIONES DE ACCESO <ArrowRight size={15} />
            </a>
          </div>
          <ol className="pack2d-timeline">
            {STEPS.map((s, i) => {
              const Icon = DESKTOP_STEP_ICONS[i] ?? Zap;
              return (
                <li key={s.n}>
                  <span className={i === 0 || i === 2 ? "pack2d-timeline-mark pack2d-timeline-mark--active" : "pack2d-timeline-mark"}>
                    <Icon size={15} />
                  </span>
                  <div>
                    <small>PASO {s.n}</small>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section id="biblioteca" className="pack2d-library">
        <SectionTitle
          eyebrow="BIBLIOTECA COMPLETA"
          title="Encuentra tu próximo video entre +5.000 opciones."
          text="Explora las categorías y elige un tema para tu próxima publicación."
        />
        <div className="pack2d-mobile-categories">
          {CATEGORIES.map((c) => (
            <article key={c.number}>
              <span className="pack2d-mobile-category-icon">{c.icon}</span>
              <span className="pack2d-mobile-category-number">{c.number}</span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </article>
          ))}
        </div>
        <div className="pack2d-reference-desktop pack2d-category-grid">
          {CATEGORIES.map((c) => (
            <article key={c.number}>
              <span className="pack2d-category-number">{c.number}</span>
              <span className="pack2d-category-icon">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <span className="pack2d-category-watermark">{c.number}</span>
            </article>
          ))}
        </div>
      </Section>

      <Section id="ia" muted className="pack2d-ai">
        <div className="pack2d-mobile-ai">
          <span className="pack2d-mini-label">BONO DEL PLAN COMPLETO</span>
          <h2>¿Quieres crear tus propios videos? El plan completo incluye material de apoyo sobre IA.</h2>
          <p>En el plan completo también recibes orientaciones para desarrollar ideas, guiones y escenas con herramientas de IA.</p>
          <div className="pack2d-mobile-ai-list">
            {AI_ITEMS.map((t, i) => (
              <div key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
                <Check size={15} />
              </div>
            ))}
          </div>
          <span className="pack2d-ai-pill">
            <Sparkles size={14} /> EXCLUSIVO DEL ACCESO STICKMAN + BONO
          </span>
        </div>
        <div className="pack2d-reference-desktop pack2d-ai-panel">
          <div className="pack2d-ai-copy">
            <span className="pack2d-mini-label">BONO DEL PLAN COMPLETO</span>
            <h2>¿Quieres crear tus propios videos? El plan completo incluye material de apoyo sobre IA.</h2>
            <p>En el plan completo también recibes orientaciones para desarrollar ideas, guiones y escenas con herramientas de IA.</p>
            <span className="pack2d-ai-pill">
              <Sparkles size={14} /> EXCLUSIVO DEL ACCESO STICKMAN + BONO
            </span>
          </div>
          <div className="pack2d-ai-list">
            {AI_ITEMS.map((t, i) => (
              <div key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {t}
                <Check size={15} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="comentarios" className="pack2d-comments">
        <div className="pack2d-mobile-comments">
          <CommentsBlock />
        </div>
        <div className="pack2d-reference-desktop">
          <CommentsBlock />
        </div>
      </Section>

      <Section id="para-quem" muted className="pack2d-audience">
        <div className="pack2d-audience-grid">
          <article className="pack2d-audience-card pack2d-audience-card--yes">
            <p className="pack2d-eyebrow">ES PARA TI SI...</p>
            <h2>Ten más opciones para mantener tu perfil activo.</h2>
            <Checklist
              items={[
                "Te gustan las historias cortas y las animaciones Stickman.",
                "Quieres tener videos listos para descargar y publicar.",
                "Buscas temas variados para alimentar tu perfil.",
                "Quieres ahorrar tiempo buscando contenido.",
              ]}
            />
          </article>
          <article className="pack2d-audience-card pack2d-audience-card--no">
            <p className="pack2d-eyebrow">QUIZÁS NO ES PARA TI SI...</p>
            <h2>Buscas resultados garantizados.</h2>
            <Checklist
              items={[
                "Buscas garantía de vistas o de volverte viral.",
                "Esperas ingresos o monetización automática.",
                "No piensas revisar el contenido antes de publicar.",
                "Buscas un servicio que publique automáticamente por ti.",
              ]}
            />
          </article>
        </div>
      </Section>

      <Section id="como-recibir" muted className="pack2d-delivery">
        <div className="mx-auto max-w-5xl">
          <img
            src="/como-recibir-pack-2d.svg"
            alt="Cómo recibir tu Pack 2D Viral: elige tu plan, confirma tu compra, recibe tu acceso y descarga los videos Stickman."
            className="h-auto w-full rounded-2xl border border-border/70 shadow-2xl"
            loading="lazy"
            decoding="async"
            width={1200}
            height={610}
          />
        </div>
      </Section>

      <Section id="planos" className="pack2d-pricing">
        <SectionTitle
          eyebrow="ELIGE TU PLAN"
          title="Elige el acceso ideal para ti."
          text="Compara los dos planes y mira cuál se adapta mejor a lo que necesitas."
          center
        />
        <div className="pack2d-plan-grid">
          <Plan
            planId="essencial"
            onBasicClick={() => {
              setSeconds(OFFER.upsellTimerSeconds);
              setUpsellOpen(true);
            }}
          />
          <Plan planId="completo" />
        </div>
        <div className="pack2d-guarantee-strip">
          <span>
            <ShieldCheck size={24} />
          </span>
          <div>
            <b>Pruébalo durante 7 días. El riesgo es todo nuestro.</b>
            <p>Tienes el plazo de garantía para evaluar el material y solicitar el reembolso según las condiciones de la oferta.</p>
          </div>
        </div>
      </Section>

      <Section id="duvidas" className="pack2d-faq">
        <SectionTitle eyebrow="¿TODAVÍA TIENES DUDAS?" title="Resuelve tus dudas antes de acceder." center />
        <div className="pack2d-faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="pack2d-faq-item">
              <summary>
                {f.q}
                <ChevronDown size={18} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="comecar" muted className="pack2d-closing">
        <div className="pack2d-closing-inner">
          <p className="pack2d-eyebrow">PACK 2D VIRAL</p>
          <h2>Tu próximo contenido puede empezar aquí.</h2>
          <p>Elige tu plan y recibe acceso digital a los videos Stickman para descargar y publicar.</p>
          <a href="#planos" className="pack2d-hero-cta">
            ELEGIR MI PLAN{" "}
            <span>
              <ArrowRight size={18} />
            </span>
          </a>
          <div className="pack2d-closing-meta">
            <span>
              <Check size={13} /> Acceso digital
            </span>
            <span>
              <Check size={13} /> Garantía de 7 días
            </span>
          </div>
        </div>
      </Section>

      <footer className="pack2d-footer">
        <div className="pack2d-container">
          <a href="#inicio" className="pack2d-brand">
            <span className="pack2d-brand-mark">
              <Clapperboard size={18} />
            </span>
            <span>
              PACK<span>2D</span>VIRAL
            </span>
          </a>
          <p>Biblioteca digital de videos Stickman.</p>
          <div>
            <a href="#planos">Planes</a>
            <a href="#duvidas">Preguntas frecuentes</a>
          </div>
          <small>
            © {new Date().getFullYear()} {OFFER.brand}. Todos los derechos reservados.
          </small>
        </div>
      </footer>

      {upsellOpen && <UpsellModal seconds={seconds} onClose={() => setUpsellOpen(false)} />}
      <OfferNotice />
    </main>
  );
}
