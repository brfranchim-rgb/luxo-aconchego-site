import { createFileRoute } from "@tanstack/react-router";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import heroImg from "@/assets/aurora-hero.jpg";
import poolImg from "@/assets/aurora-pool.jpg";
import lobbyImg from "@/assets/aurora-lobby.jpg";
import interiorImg from "@/assets/aurora-interior.jpg";
import spaImg from "@/assets/aurora-spa.jpg";
import gourmetImg from "@/assets/aurora-gourmet.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurora Garden — Condomínio de Alto Padrão | Construtora Maranhão" },
      {
        name: "description",
        content:
          "Aurora Garden: residencial de alto padrão na área central. Acabamento premium, lazer completo e localização privilegiada. Lançamento das vendas em 15/05/2025.",
      },
      { property: "og:title", content: "Aurora Garden — Sofisticação no coração da cidade" },
      { property: "og:description", content: "O novo amanhecer da sofisticação. Condomínio de alto padrão da Construtora Maranhão." },
      { property: "og:image", content: heroImg },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AuroraGardenPage,
});

/* ---------- Reusable bits ---------- */

function GoldOrnament({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-6">
      <span className="h-px w-12 bg-gold/60" />
      <span className="font-sans text-[0.7rem] tracking-luxury text-gold">{label}</span>
      <span className="h-px w-12 bg-gold/60" />
    </div>
  );
}

function AuroraMark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 120 30" className="w-24 h-6 mb-2" aria-hidden>
        <path
          d="M5 28 Q60 -10 115 28"
          fill="none"
          stroke="url(#g)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.88 0.09 85)" />
            <stop offset="50%" stopColor="oklch(0.72 0.14 75)" />
            <stop offset="100%" stopColor="oklch(0.88 0.09 85)" />
          </linearGradient>
        </defs>
      </svg>
      <h1 className="font-display text-4xl md:text-6xl tracking-[0.15em] text-cream font-semibold">
        AURORA
      </h1>
      <div className="flex items-center gap-3 mt-1">
        <span className="h-px w-8 bg-gold" />
        <span className="font-display text-lg md:text-xl tracking-[0.45em] text-gradient-gold">
          GARDEN
        </span>
        <span className="h-px w-8 bg-gold" />
      </div>
      <span className="mt-3 font-sans text-[0.65rem] tracking-luxury text-cream/70">
        CONDOMÍNIO DE ALTO PADRÃO
      </span>
    </div>
  );
}

/* ---------- Page ---------- */

function AuroraGardenPage() {
  return (
    <main className="bg-background text-foreground">
      {/* NAV */}
      <header className="absolute top-0 left-0 right-0 z-30">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-6">
          <div className="font-display tracking-[0.3em] text-cream text-sm">AURORA · GARDEN</div>
          <ul className="hidden md:flex items-center gap-10 text-[0.72rem] tracking-luxury text-cream/85">
            <li><a href="#empreendimento" className="hover:text-gold transition">O EMPREENDIMENTO</a></li>
            <li><a href="#lazer" className="hover:text-gold transition">LAZER</a></li>
            <li><a href="#plantas" className="hover:text-gold transition">PLANTAS</a></li>
            <li><a href="#localizacao" className="hover:text-gold transition">LOCALIZAÇÃO</a></li>
            <li><a href="#contato" className="hover:text-gold transition">CONTATO</a></li>
          </ul>
          <a
            href="#contato"
            className="hidden md:inline-block border border-gold/70 text-gold text-[0.7rem] tracking-luxury px-5 py-2.5 hover:bg-gold hover:text-emerald-night transition"
          >
            AGENDAR VISITA
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-end overflow-hidden">
        <img
          src={heroImg}
          alt="Aurora Garden — fachada do condomínio ao entardecer"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-night/40 via-emerald-night/20 to-emerald-night/95" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-24 pt-40 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7 animate-fade-up">
            <span className="font-sans text-[0.7rem] tracking-luxury text-gold">— LANÇAMENTO —</span>
            <div className="mt-6">
              <AuroraMark className="items-start" />
            </div>
            <p className="mt-10 font-serif text-3xl md:text-5xl leading-[1.15] text-cream max-w-2xl">
              O novo amanhecer da sofisticação
              <span className="text-gradient-gold"> no coração da cidade.</span>
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contato"
                className="bg-gradient-to-r from-[oklch(0.88_0.09_85)] via-[oklch(0.72_0.14_75)] to-[oklch(0.88_0.09_85)] text-emerald-night font-sans tracking-luxury text-xs px-8 py-4 shadow-gold hover:brightness-110 transition"
              >
                SOLICITAR CONDIÇÕES
              </a>
              <a
                href="#empreendimento"
                className="border border-cream/40 text-cream font-sans tracking-luxury text-xs px-8 py-4 hover:border-gold hover:text-gold transition"
              >
                CONHECER O CONDOMÍNIO
              </a>
            </div>
          </div>

          <aside className="md:col-span-5 md:justify-self-end w-full max-w-sm bg-emerald-deep/80 backdrop-blur-md border border-gold/40 p-8 text-cream">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-gold mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2C7.6 2 4 5.6 4 10c0 6 8 12 8 12s8-6 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z"/>
              </svg>
              <div>
                <p className="font-display tracking-[0.2em] text-gold text-sm">ÁREA CENTRAL</p>
                <p className="font-serif text-lg mt-1">Esquina com São Vicente</p>
              </div>
            </div>
            <div className="gold-divider my-6" />
            <p className="font-display tracking-[0.2em] text-xs leading-relaxed">
              LOCALIZAÇÃO<br />PRIVILEGIADA.<br />TUDO AO SEU ALCANCE.
            </p>
            <div className="gold-divider my-6" />
            <div>
              <p className="text-[0.65rem] tracking-luxury text-gold mb-2">LANÇAMENTO DAS VENDAS</p>
              <p className="font-display text-2xl tracking-[0.15em] text-cream">15 / 05 / 2025</p>
              <p className="text-[0.65rem] tracking-luxury text-cream/70 mt-1">DAS PRIMEIRAS UNIDADES</p>
            </div>
          </aside>
        </div>
      </section>

      {/* SOBRE */}
      <section id="empreendimento" className="py-28 px-6 md:px-10 bg-cream">
        <div className="max-w-6xl mx-auto text-center">
          <GoldOrnament label="O EMPREENDIMENTO" />
          <h2 className="font-display text-4xl md:text-6xl text-emerald-night leading-tight">
            Uma obra-prima residencial
            <br />
            <em className="font-serif italic text-gold font-normal">para quem vive o extraordinário.</em>
          </h2>
          <p className="mt-8 font-serif text-xl md:text-2xl text-emerald-night/80 max-w-3xl mx-auto leading-relaxed">
            Cada detalhe do Aurora Garden foi concebido para celebrar o conforto, a privacidade
            e a beleza atemporal. Linhas arquitetônicas contemporâneas convivem com jardins suspensos,
            criando um refúgio sereno em meio à efervescência da cidade.
          </p>
        </div>

        <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-4 gap-8">
          {[
            { t: "Acabamento Premium", d: "Materiais nobres selecionados em cada superfície." },
            { t: "Áreas Verdes", d: "Jardins suspensos, paisagismo assinado e lazer completo." },
            { t: "Segurança e Tecnologia", d: "Sistema integrado 24h, automação e portaria blindada." },
            { t: "Vagas Cobertas", d: "Garagem ampla com vagas privativas e área para visitantes." },
          ].map((f) => (
            <div key={t_safe(f.t)} className="text-center px-4">
              <div className="mx-auto w-14 h-14 border border-gold rotate-45 flex items-center justify-center mb-5">
                <span className="-rotate-45 text-gold text-xl">◆</span>
              </div>
              <h3 className="font-display tracking-[0.18em] text-sm text-emerald-night uppercase">
                {f.t}
              </h3>
              <p className="mt-3 font-serif text-base text-emerald-night/70 italic">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LAZER GALLERY */}
      <section id="lazer" className="py-28 px-6 md:px-10 bg-emerald-night text-cream">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <GoldOrnament label="LAZER & BEM-ESTAR" />
          <h2 className="font-display text-4xl md:text-6xl text-cream leading-tight">
            Cada dia, uma experiência <em className="italic text-gradient-gold font-normal">memorável.</em>
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-6">
          <FeatureCard img={poolImg} title="Piscina Infinity" subtitle="Vista panorâmica da cidade" className="md:col-span-7 md:row-span-2 h-[500px]" />
          <FeatureCard img={lobbyImg} title="Lobby Assinado" subtitle="Recepção em mármore e veludo" className="md:col-span-5 h-[240px]" />
          <FeatureCard img={spaImg} title="Spa & Fitness" subtitle="Bem-estar em escala privativa" className="md:col-span-5 h-[240px]" />
          <FeatureCard img={gourmetImg} title="Salão Gourmet" subtitle="Adega climatizada e cozinha completa" className="md:col-span-6 h-[320px]" />
          <FeatureCard img={interiorImg} title="Coberturas Exclusivas" subtitle="Living amplo com pé-direito duplo" className="md:col-span-6 h-[320px]" />
        </div>

        <div className="max-w-4xl mx-auto mt-20 text-center">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 font-serif italic text-cream/85">
            {[
              "Piscina aquecida",
              "Sauna seca e úmida",
              "Espaço kids",
              "Brinquedoteca",
              "Coworking premium",
              "Cinema privativo",
              "Pet place",
              "Quadra esportiva",
            ].map((i) => (
              <li key={i} className="flex items-center justify-center gap-2 text-sm md:text-base">
                <span className="text-gold">◇</span> {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PLANTAS */}
      <section id="plantas" className="py-28 px-6 md:px-10 bg-cream">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src={interiorImg}
              alt="Living amplo com vista para a cidade"
              width={1280}
              height={960}
              loading="lazy"
              className="w-full h-[520px] object-cover shadow-luxury"
            />
          </div>
          <div>
            <GoldOrnament label="PLANTAS & TIPOLOGIAS" />
            <h2 className="font-display text-4xl md:text-5xl text-emerald-night leading-tight">
              Espaços generosos,<br /><em className="italic text-gold font-normal">desenhados para a sua vida.</em>
            </h2>
            <p className="mt-6 font-serif text-lg text-emerald-night/75 leading-relaxed">
              Apartamentos de 3 e 4 suítes, com plantas a partir de 142 m² e coberturas duplex
              exclusivas. Living integrado, varanda gourmet com churrasqueira e suíte master
              com closet.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-gold/40 py-6">
              <Stat label="Metragem" value="142–310 m²" />
              <Stat label="Suítes" value="3 a 4" />
              <Stat label="Vagas" value="2 a 4" />
            </div>

            <a
              href="#contato"
              className="inline-block mt-10 bg-emerald-night text-gold border border-gold/60 font-sans tracking-luxury text-xs px-8 py-4 hover:bg-gold hover:text-emerald-night transition"
            >
              RECEBER PLANTAS COMPLETAS
            </a>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section
        id="localizacao"
        className="relative py-28 px-6 md:px-10 bg-emerald-deep text-cream overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, var(--gold) 0%, transparent 50%), radial-gradient(circle at 80% 80%, var(--gold) 0%, transparent 50%)"
        }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <GoldOrnament label="LOCALIZAÇÃO PRIVILEGIADA" />
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            No epicentro da cidade,<br />
            <em className="italic text-gradient-gold font-normal">tudo ao seu alcance.</em>
          </h2>
          <p className="mt-6 font-serif text-lg md:text-xl text-cream/80 max-w-2xl mx-auto">
            Esquina com São Vicente — a poucos passos dos melhores restaurantes, parques,
            colégios e centros culturais da cidade.
          </p>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              ["2 min", "Parque Central"],
              ["5 min", "Shopping & Gastronomia"],
              ["8 min", "Hospitais Referência"],
              ["12 min", "Aeroporto"],
            ].map(([n, l]) => (
              <div key={l} className="text-center">
                <p className="font-display text-3xl md:text-4xl text-gradient-gold">{n}</p>
                <p className="mt-2 text-xs tracking-luxury text-cream/75">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="py-28 px-6 md:px-10 bg-cream">
        <div className="max-w-3xl mx-auto text-center">
          <GoldOrnament label="AGENDE SUA VISITA" />
          <h2 className="font-display text-4xl md:text-5xl text-emerald-night">
            Viva o Aurora Garden<br />
            <em className="italic text-gold font-normal">antes de todos.</em>
          </h2>
          <p className="mt-4 font-serif text-lg text-emerald-night/70">
            Lançamento das primeiras unidades em <strong>15/05/2025</strong>. Garanta condições
            especiais de pré-lançamento.
          </p>

          <form
            className="mt-12 grid md:grid-cols-2 gap-4 text-left"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Em breve nossa equipe entrará em contato. Obrigado!");
            }}
          >
            <Field label="Nome completo" name="nome" />
            <Field label="Telefone / WhatsApp" name="telefone" />
            <Field label="E-mail" name="email" className="md:col-span-2" />
            <Field label="Mensagem (opcional)" name="msg" textarea className="md:col-span-2" />
            <button
              type="submit"
              className="md:col-span-2 bg-emerald-night text-gold border border-gold/60 font-sans tracking-luxury text-xs px-8 py-5 hover:bg-gradient-to-r hover:from-[oklch(0.88_0.09_85)] hover:to-[oklch(0.72_0.14_75)] hover:text-emerald-night transition"
            >
              QUERO RECEBER MAIS INFORMAÇÕES
            </button>
          </form>
        </div>
      </section>

      {/* PARCEIROS MARQUEE */}
      <PartnersMarquee />

      {/* FOOTER */}
      <footer className="bg-emerald-night text-cream/80 py-16 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 items-start">
          <div>
            <div className="font-display tracking-[0.3em] text-cream text-lg">AURORA GARDEN</div>
            <p className="mt-3 font-serif italic text-sm text-cream/60">
              Sofisticação, conforto e exclusividade em cada detalhe.
            </p>
          </div>

          <div className="md:text-center">
            <p className="text-[0.7rem] tracking-luxury text-gold mb-3">REALIZAÇÃO</p>
            <div className="font-display text-2xl tracking-[0.2em] text-cream">
              CONSTRUTORA <span className="text-gradient-gold">MARANHÃO</span>
            </div>
            <p className="mt-2 font-serif italic text-xs text-cream/60">
              Construindo o futuro, realizando sonhos.
            </p>
          </div>

          <div className="md:text-right text-sm">
            <p className="text-[0.7rem] tracking-luxury text-gold mb-3">CONTATO</p>
            <p>contato@auroragarden.com.br</p>
            <p>+55 (00) 0000-0000</p>
            <p className="mt-3 text-cream/60">Esquina com São Vicente — Área Central</p>
          </div>
        </div>
        <div className="gold-divider my-10 opacity-40" />
        <p className="text-center text-[0.7rem] tracking-luxury text-cream/50">
          © {new Date().getFullYear()} CONSTRUTORA MARANHÃO · TODOS OS DIREITOS RESERVADOS
        </p>
      </footer>
    </main>
  );
}

/* ---------- Tiny components ---------- */

function t_safe(s: string) {
  return s.replace(/\s+/g, "-").toLowerCase();
}

function FeatureCard({
  img, title, subtitle, className = "",
}: { img: string; title: string; subtitle: string; className?: string }) {
  return (
    <div className={`relative group overflow-hidden ${className}`}>
      <img
        src={img}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-night/95 via-emerald-night/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="text-[0.65rem] tracking-luxury text-gold mb-2">{subtitle.toUpperCase()}</p>
        <h3 className="font-display text-2xl md:text-3xl text-cream">{title}</h3>
      </div>
      <div className="absolute top-4 right-4 w-8 h-8 border border-gold/60 rotate-45 opacity-60" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-xl md:text-2xl text-emerald-night">{value}</p>
      <p className="text-[0.65rem] tracking-luxury text-gold mt-1">{label}</p>
    </div>
  );
}

function Field({
  label, name, textarea = false, className = "",
}: { label: string; name: string; textarea?: boolean; className?: string }) {
  const base =
    "w-full bg-transparent border-b border-emerald-night/30 focus:border-gold outline-none py-3 font-serif text-emerald-night placeholder:text-emerald-night/40 transition";
  return (
    <label className={`block ${className}`}>
      <span className="block text-[0.65rem] tracking-luxury text-emerald-night/60 mb-1">
        {label.toUpperCase()}
      </span>
      {textarea ? (
        <textarea name={name} rows={3} className={base} />
      ) : (
        <input name={name} type="text" className={base} />
      )}
    </label>
  );
}
