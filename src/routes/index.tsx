import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consultoria Instadepsicologo | Jak Farias" },
      {
        name: "description",
        content:
          "Diagnóstico com direcionamento para psicólogos que querem otimizar seu Instagram. Análise individual do perfil, encontro online e feedback.",
      },
      { property: "og:title", content: "Consultoria Instadepsicologo | Jak Farias" },
      {
        property: "og:description",
        content:
          "Análise individual do seu Instagram com orientações para comunicar seu trabalho com mais clareza e estratégia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "https://wa.me/message/YFKLVBLAQIK4L1";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.3-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M8 7.5c-.8.4-1 1.5-.3 2.8 1.1 2.5 3 4.1 5.5 4.7 1.1.3 2.1-.2 2.5-1l-2-1.4-1 1c-1.7-.7-2.8-1.8-3.5-3.4l.8-1Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

function WButton({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex items-center justify-center gap-3.5 rounded-full font-semibold text-sm min-h-[60px] px-6 py-[18px] transition-colors no-underline " +
        (dark
          ? "bg-navy text-white hover:bg-tan hover:text-navy"
          : "bg-navy-soft text-navy hover:bg-tan hover:text-navy")
      }
    >
      <WhatsAppIcon />
      <span>{children}</span>
      <ArrowIcon />
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-white text-navy font-body">
      <a
        href="#conteudo"
        className="fixed -top-[100px] left-5 z-10 bg-white text-navy p-4 focus:top-2.5"
      >
        Pular para o conteúdo
      </a>

      <header>
        <div className="mx-auto flex h-[86px] items-center justify-between gap-6 max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)] max-sm:h-[76px]">
          <a href="#inicio" aria-label="Jak Farias — início">
            <img
              className="w-[180px] max-sm:w-[145px]"
              src="https://vibe.filesafe.space/1796132477124295396/assets/a227374c-e8ad-460c-b1e3-a9581528800d.webp"
              alt="Jak Farias"
              width={180}
              height={45}
            />
          </a>
          <nav aria-label="Navegação principal" className="flex gap-8 max-sm:gap-4">
            <a
              href="#analise"
              className="flex items-center min-h-[44px] text-[15px] max-sm:text-xs no-underline hover:underline"
            >
              Consultoria para psis
            </a>
            <a
              href="#como-funciona"
              className="flex items-center min-h-[44px] text-[15px] max-sm:text-xs no-underline hover:underline max-sm:hidden"
            >
              Como funciona
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* Hero */}
        <section id="inicio" className="relative overflow-hidden bg-navy text-white">
          <div className="mx-auto max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)] py-[66px] max-sm:py-0">
            <div className="w-[56%] relative z-[1] max-sm:w-full max-sm:pb-8">
              <p className="text-[15px] font-semibold uppercase tracking-[0.16em] mb-7 max-sm:text-xs max-sm:tracking-[0.12em] max-sm:mb-6">
                Consultoria · Individual e online
              </p>
              <h1 className="font-display text-[51px] leading-[1.14] tracking-[-0.035em] font-[650] mb-6 max-sm:text-[37px]">
                Um <em className="not-italic text-tan">diagnóstico com direcionamento</em> para
                psicólogos que querem{" "}
                <em className="not-italic text-tan">otimizar seu Instagram.</em>
              </h1>
              <p className="text-xl max-w-[650px] max-sm:text-lg">
                Na Consultoria Instadepsicologo você contará com a análise individual do seu perfil
                e dos seus conteúdos, com orientações para comunicar seu trabalho com mais clareza e
                estratégia.
              </p>
              <ul className="flex flex-wrap gap-y-3 list-none p-0 my-7 text-navy-soft">
                {["Encontro online", "Plano de prioridades", "Feedback após os ajustes"].map(
                  (item, i) => (
                    <li
                      key={item}
                      className={
                        "text-[15px] leading-normal px-4 border-r border-navy-soft/50 " +
                        (i === 0 ? "pl-0 " : "") +
                        (i === 2 ? "border-r-0" : "")
                      }
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <WButton>Quero saber mais</WButton>
              <p className="text-sm text-navy-soft mt-4 max-w-[500px]">
                Fale comigo no WhatsApp para conhecer os detalhes.
              </p>
              <p className="text-[13px] leading-relaxed text-navy-soft mt-3 max-w-[500px]">
                Ao clicar, você abre o WhatsApp, um serviço externo.{" "}
                <a href="/privacidade" className="underline">
                  Privacidade no contato
                </a>
                .
              </p>
            </div>
            <img
              className="absolute bottom-0 h-[calc(100%-36px)] w-[44%] object-contain object-bottom max-lg:w-[40%] max-lg:right-5 max-sm:relative max-sm:right-auto max-sm:bottom-auto max-sm:block max-sm:w-[min(100%,480px)] max-sm:h-auto max-sm:mx-auto"
              style={{ right: "max(36px, calc((100vw - 1248px) / 2))" }}
              src="https://vibe.filesafe.space/1796132477124295396/assets/ee995097-97cd-4477-b759-1690355f04f9.webp"
              alt="Jak Farias"
              width={900}
              height={1354}
            />
          </div>
        </section>

        {/* Recognition */}
        <section className="py-[88px] max-sm:py-[58px] bg-white">
          <div className="mx-auto grid grid-cols-2 gap-[90px] max-lg:gap-10 max-sm:grid-cols-1 max-sm:gap-8 max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <div>
              <h2 className="font-display text-[40px] leading-[1.14] tracking-[-0.035em] font-[650] mb-[30px] max-sm:text-[31px]">
                Um olhar profissional sobre{" "}
                <em className="not-italic text-crimson">o que você já construiu.</em>
              </h2>
              <p className="text-[21px] max-sm:text-[19px]">
                Você gasta horas fazendo conteúdo, posta e não tem o resultado que gostaria?
              </p>
              <p className="text-[21px] max-sm:text-[19px]">Nessa hora surgem dúvidas como:</p>
              <ul className="list-disc pl-[23px] m-0">
                {[
                  "Meu perfil explica bem meu trabalho?",
                  "O que falta para que eu transforme seguidores em clientes?",
                  "Como eu consigo alcançar mais pessoas e novos clientes?",
                ].map((q) => (
                  <li key={q} className="text-lg leading-[1.55] pb-3 marker:text-crimson">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-center">
              <p className="text-[21px] max-sm:text-[19px]">
                <strong className="font-bold">
                  A consultoria da Jak ajuda você a identificar o que vale preservar, o que precisa
                  de ajustes e por onde começar.
                </strong>
              </p>
              <svg
                className="block text-crimson my-7 mb-3.5"
                aria-hidden="true"
                viewBox="0 0 32 32"
                width="42"
                height="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="16" cy="16" r="12" />
                <path d="m21 11-3 7-7 3 3-7Z" />
              </svg>
              <p>
                É especialmente indicada para quem já divulga seu trabalho — inclusive quem já fez
                cursos ou mentorias — e busca uma orientação pontual e personalizada, para alavancar
                seus resultados de captação de clientes e valorização profissional.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="como-funciona" className="py-[88px] max-sm:py-[58px] bg-navy-soft">
          <div className="mx-auto max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <h2 className="font-display text-[40px] leading-[1.14] tracking-[-0.035em] font-[650] mb-[30px] max-w-[780px] max-sm:text-[31px]">
              Nossa consultoria tem <em className="not-italic text-crimson">3 etapas:</em>
            </h2>
            <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-11 my-12 mb-[38px] max-sm:block max-sm:my-9">
              {[
                {
                  n: "01",
                  t: "Análise prévia",
                  d: "Você responde a um formulário sobre seu trabalho e seus objetivos. E a Jak analisa antecipadamente seu perfil e as informações enviadas.",
                  bg: "bg-navy-soft text-crimson border-crimson",
                },
                {
                  n: "02",
                  t: "Encontro individual de 90 min",
                  d: "No Meet, você recebe da Jak a análise com os pontos fortes e a melhorar do seu perfil, esclarecemos dúvidas e definimos prioridades de ajustes.",
                  bg: "bg-navy text-white border-navy",
                },
                {
                  n: "03",
                  t: "Acompanhamento no WhatsApp",
                  d: "Depois de aplicar os ajustes combinados, você envia para a Jak, em até 15 dias, e recebe uma rodada de feedbacks pelo WhatsApp.",
                  bg: "bg-crimson text-white border-crimson",
                },
              ].map((s, i) => (
                <article
                  key={s.n}
                  className="relative min-w-0 pb-[34px] max-sm:pb-[34px] max-sm:last:pb-0 max-sm:grid max-sm:grid-cols-[52px_minmax(0,1fr)] max-sm:gap-5"
                >
                  {i < 2 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-7 top-7 w-[calc(100%+44px)] h-0.5 bg-navy/40 max-sm:left-[25px] max-sm:top-[26px] max-sm:bottom-[-26px] max-sm:w-0.5 max-sm:h-auto"
                    />
                  )}
                  <span
                    className={
                      "relative grid place-items-center w-[58px] h-[58px] max-sm:w-[52px] max-sm:h-[52px] mb-7 max-sm:mb-0 border-2 rounded-full text-xl max-sm:text-lg font-semibold z-[1] " +
                      s.bg
                    }
                  >
                    {s.n}
                  </span>
                  <div className="max-sm:pt-2.5">
                    <h3 className="text-[22px] font-[650] mb-3.5 max-sm:text-[21px]">{s.t}</h3>
                    <p className="text-lg">{s.d}</p>
                  </div>
                </article>
              ))}
            </div>
            <WButton dark>QUERO SABER COMO CONTRATAR</WButton>
          </div>
        </section>

        {/* Analysis */}
        <section id="analise" className="py-[88px] max-sm:py-[58px] bg-paper">
          <div className="mx-auto max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <h2 className="font-display text-[40px] leading-[1.14] tracking-[-0.035em] font-[650] mb-11 max-sm:text-[31px]">
              O que vamos <em className="not-italic text-crimson">analisar?</em>
            </h2>
            <div className="grid grid-cols-4 gap-9 max-lg:grid-cols-2 max-lg:gap-8 max-sm:grid-cols-1 max-sm:gap-7">
              {[
                {
                  icon: (
                    <>
                      <rect x="4" y="5" width="24" height="22" rx="3" />
                      <circle cx="12" cy="13" r="3" />
                      <path d="M7.5 22c0-5.3 9-5.3 9 0M21 11h3m-3 5h3m-3 5h3" />
                    </>
                  ),
                  t: "Apresentação e contato",
                  d: "Informações da Bio, foto, links e palavras-chave para você ser encontrada por quem está procurando um psi.",
                },
                {
                  icon: (
                    <>
                      <circle cx="16" cy="16" r="12" />
                      <path d="m16 8 2.3 5 5.7.7-4.2 3.8 1.1 5.5-4.9-2.8-4.9 2.8 1.1-5.5-4.2-3.8 5.7-.7Z" />
                    </>
                  ),
                  t: "Destaques",
                  d: "Organização e informações que ajudam, quem chega, a conhecer você, seus diferenciais e como você pode ajudar.",
                },
                {
                  icon: (
                    <>
                      <rect x="4" y="4" width="24" height="24" rx="3" />
                      <path d="M9 10h14M9 15h7M9 24l5-5 4 2 6-6m-5 0h5v5" />
                    </>
                  ),
                  t: "Conteúdo e estratégia",
                  d: "Alinhamento com seu público, funil de conteúdo e o que pode ser otimizado.",
                },
                {
                  icon: (
                    <>
                      <path d="M28 15A12 12 0 1 0 16 28h2a3 3 0 0 0 2.2-5c-.9-1-.2-2.5 1.1-2.5H24a4 4 0 0 0 4-4Z" />
                      <circle cx="10" cy="12" r="1" />
                      <circle cx="16" cy="9" r="1" />
                      <circle cx="22" cy="12" r="1" />
                      <circle cx="9" cy="19" r="1" />
                    </>
                  ),
                  t: "Identidade visual",
                  d: "Consistência, cores, contraste, fontes e facilidade de leitura.",
                },
              ].map((a) => (
                <article key={a.t} className="min-w-0">
                  <svg
                    className="block text-crimson mb-[18px]"
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    width="42"
                    height="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {a.icon}
                  </svg>
                  <h3 className="text-[22px] font-[650] mb-3 max-sm:text-xl">{a.t}</h3>
                  <p className="text-lg max-sm:text-[17px]">{a.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bonuses */}
        <section
          id="bonus"
          aria-labelledby="bonus-titulo"
          className="py-[88px] max-sm:py-[58px] bg-white"
        >
          <div className="mx-auto max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <h2
              id="bonus-titulo"
              className="font-display text-[40px] leading-[1.14] tracking-[-0.035em] font-[650] mb-12 after:block after:w-[54px] after:h-0.5 after:bg-tan after:mt-[26px] max-sm:text-[31px]"
            >
              E você ainda recebe estes <em className="not-italic text-crimson">bônus.</em>
            </h2>
            <div className="grid grid-cols-3 gap-12 max-lg:grid-cols-2 max-lg:gap-[52px_40px] max-sm:grid-cols-1 max-sm:gap-10">
              {[
                {
                  img: "https://vibe.filesafe.space/1796132477124295396/assets/ff132c60-61bc-4ad5-93fa-125a6a531d43.webp",
                  cls: "max-h-[290px] max-sm:max-h-[260px]",
                  alt: "Capa Insta Tutoriais",
                  t: "Pack de tutoriais do Instagram",
                  sub: null,
                  w: 288,
                  h: 432,
                },
                {
                  img: "https://vibe.filesafe.space/1796132477124295396/assets/19d4d22b-2f3b-44f5-9280-5c2dcf911daa.webp",
                  cls: "max-h-[290px] max-sm:max-h-[260px]",
                  alt: "E-book Guia Prático do conteúdo psi em um tablet",
                  t: "E-book Guia Prático do Conteúdo Psi",
                  sub: null,
                  w: 650,
                  h: 774,
                },
                {
                  img: "https://vibe.filesafe.space/1796132477124295396/assets/8fa2ab27-6a96-41b8-b42e-7e20565ff360.webp",
                  cls: "w-full max-h-[290px] object-contain max-sm:max-h-[260px]",
                  alt: "Planner Psi 2027: Posicionamento e captação de clientes, em tablet com fundo transparente",
                  t: "Planner Psi: Posicionamento e captação de clientes",
                  sub: "Versão digital (2027)",
                  w: 1000,
                  h: 763,
                },
              ].map((b) => (
                <article key={b.t} className="min-w-0 text-center">
                  <div className="h-[290px] max-sm:h-[260px] flex items-center justify-center mb-7 max-sm:mb-[22px] px-2.5">
                    <img
                      src={b.img}
                      alt={b.alt}
                      width={b.w}
                      height={b.h}
                      loading="lazy"
                      decoding="async"
                      className={"h-auto " + b.cls}
                    />
                  </div>
                  <h3 className="text-[21px] leading-[1.35] font-[650]">{b.t}</h3>
                  {b.sub && <p className="mt-3">{b.sub}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-[88px] max-sm:py-[58px] bg-navy-soft">
          <div className="mx-auto grid grid-cols-[.75fr_1.25fr] gap-[72px] items-center max-sm:grid-cols-1 max-sm:gap-8 max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <img
              className="w-full max-w-[405px] rounded-lg aspect-[4/5] object-cover max-sm:max-w-[370px] max-sm:mx-auto"
              src="https://vibe.filesafe.space/1796132477124295396/assets/1ffa400a-6742-4773-a10b-90afc8636c66.webp"
              alt="Jak Farias"
              width={432}
              height={540}
            />
            <div>
              <h2 className="font-display text-[37px] leading-[1.14] tracking-[-0.035em] font-[650] mb-[30px] max-sm:text-[31px]">
                Quem vai analisar <em className="not-italic text-crimson">seu Instagram?</em>
              </h2>
              <p>Sou Jak Farias, psicóloga formada pela UFC e mentora de psicólogos.</p>
              <p>
                Já vivi da clínica e hoje ensino posicionamento, criação de conteúdo e captação pelo
                Instagram, incluindo o uso estratégico da inteligência artificial.
              </p>
              <p>
                Na consultoria, meu olhar se volta para o que você já construiu e para os ajustes
                que fazem sentido para sua comunicação e seus objetivos.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-[88px] max-sm:py-[58px] bg-paper">
          <div className="mx-auto grid grid-cols-[.7fr_1.3fr] gap-[90px] max-sm:grid-cols-1 max-sm:gap-8 max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <h2 className="font-display text-[40px] leading-[1.14] tracking-[-0.035em] font-[650] max-sm:text-[31px]">
              Algumas <em className="not-italic text-crimson">dúvidas</em>
            </h2>
            <div>
              {[
                {
                  q: "Para quem é a consultoria?",
                  a: "A consultoria é voltada a psicólogos que já divulgam seu trabalho no Instagram e querem uma avaliação individual para entender o que melhorar.",
                },
                {
                  q: "Vale a pena para quem não começou um perfil profissional ainda?",
                  a: "A consultoria é para quem já faz um trabalho de divulgação no Instagram e precisa apenas otimizar. Se você está começando agora, a Mentoria Impulso Psi é mais indicada para você.",
                },
                {
                  q: "Você faz as alterações por mim?",
                  a: "A consultoria inclui análise, orientação e revisão dos ajustes combinados. A aplicação fica com você.",
                },
              ].map((f) => (
                <details
                  key={f.q}
                  open
                  className="border-b border-navy/20 py-[22px] first:pt-0 group"
                >
                  <summary className="list-none cursor-pointer text-[21px] max-sm:text-[19px] font-semibold leading-[1.45] flex justify-between items-center gap-5 min-h-[44px] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg
                      className="flex-none transition-transform group-open:rotate-45"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 12h14M12 5v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </summary>
                  <p className="text-lg mt-[18px] max-sm:text-[17px]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="py-[88px] max-sm:py-[58px] bg-navy text-white">
          <div className="mx-auto grid grid-cols-[1.1fr_.9fr] gap-20 items-center max-sm:grid-cols-1 max-sm:gap-[26px] max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)]">
            <h2 className="font-display text-[44px] leading-[1.14] tracking-[-0.035em] font-[650] max-sm:text-[34px]">
              Mais <em className="not-italic text-tan">clareza</em> para o seu{" "}
              <em className="not-italic text-tan">próximo passo.</em>
            </h2>
            <div>
              <p className="text-[19px]">
                Fale com a Jak para saber mais sobre o funcionamento, o investimento e a
                disponibilidade para agendar.
              </p>
              <div className="mt-3">
                <WButton>Quero falar com a Jak</WButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-7 px-5 text-center text-sm text-navy-soft bg-navy border-t border-navy-soft/30">
        <div className="mx-auto flex items-center justify-between gap-4 flex-wrap max-w-[1248px] max-sm:flex-col max-sm:text-center max-sm:gap-1.5">
          <span>Jak Farias · Consultoria de Instagram para psicólogos</span>
          <a
            href="/privacidade"
            className="inline-flex items-center min-h-[44px] no-underline hover:underline"
          >
            Privacidade e dados pessoais
          </a>
          <a
            href="mailto:instadepsicologo@gmail.com"
            className="inline-flex items-center min-h-[44px] no-underline hover:underline"
          >
            Contato de privacidade
          </a>
        </div>
      </footer>
    </div>
  );
}
