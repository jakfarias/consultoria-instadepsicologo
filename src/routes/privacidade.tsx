import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Privacidade | Consultoria Instadepsicologo — Jak Farias" },
      {
        name: "description",
        content:
          "Aviso de privacidade e tratamento de dados pessoais da Consultoria Instadepsicologo, de Jak Farias.",
      },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Privacidade | Consultoria Instadepsicologo — Jak Farias" },
      {
        property: "og:description",
        content:
          "Aviso de privacidade e tratamento de dados pessoais da Consultoria Instadepsicologo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacidade,
});

const WA = "https://wa.me/message/YFKLVBLAQIK4L1";

function Privacidade() {
  return (
    <div className="min-h-screen bg-white text-navy font-body">
      <a
        href="#privacidade"
        className="fixed -top-[100px] left-5 z-10 bg-white text-navy p-4 focus:top-2.5"
      >
        Pular para o conteúdo
      </a>

      <header>
        <div className="mx-auto flex h-[86px] items-center justify-between gap-6 max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)] max-sm:h-[76px]">
          <Link to="/" aria-label="Voltar à consultoria">
            <img
              className="w-[180px] max-sm:w-[145px]"
              src="https://vibe.filesafe.space/1796132477124295396/assets/a227374c-e8ad-460c-b1e3-a9581528800d.webp"
              alt="Jak Farias"
              width={180}
              height={45}
            />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center min-h-[44px] no-underline hover:underline"
          >
            Voltar à consultoria
          </Link>
        </div>
      </header>

      <main
        id="privacidade"
        tabIndex={-1}
        className="mx-auto max-w-[1248px] w-[calc(100%-160px)] max-lg:w-[calc(100%-96px)] max-sm:w-[calc(100%-56px)] py-[88px] max-sm:py-[58px]"
      >
        <div className="max-w-[860px]">
          <h1 className="font-display text-[42px] tracking-[-0.035em] font-[650] mb-6 max-sm:text-[31px]">
            Privacidade e dados pessoais
          </h1>
          <p className="text-lg leading-[1.7]">
            Atualizada em 17 de outubro de 2026. Este aviso descreve a página da Consultoria
            Instadepsicologo e o contato para conhecer e contratar o serviço de Jak Farias.
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Responsável e contato
          </h2>
          <p className="text-lg leading-[1.7]">
            A responsável pelo tratamento é{" "}
            <strong>39.821.560 Nonata Jakeline Cordeiro Farias</strong>, que atua sob a marca Jak
            Farias. Para dúvidas sobre seus dados ou para exercer seus direitos, escreva para{" "}
            <a
              href="mailto:instadepsicologo@gmail.com"
              className="underline [overflow-wrap:anywhere]"
            >
              instadepsicologo@gmail.com
            </a>
            . Se preferir,{" "}
            <a href={WA} target="_blank" rel="noopener noreferrer" className="underline">
              fale com Jak pelo WhatsApp
            </a>{" "}
            e indique que o assunto é privacidade. O e-mail e o WhatsApp abrem serviços externos.
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Ao navegar nesta página
          </h2>
          <p className="text-lg leading-[1.7]">
            Esta página não possui formulário de envio, cadastro, checkout, ferramenta de analytics
            ou pixel de publicidade. Não carrega vídeos nem incorpora serviços de terceiros. Fontes,
            fotografias e imagens dos bônus estão incluídas na própria página, sem pedidos a
            servidores externos para exibi-las. Não há cookies de publicidade nem monitoramento de
            comportamento para marketing.
          </p>
          <p className="text-lg leading-[1.7]">
            Para entregar a página, o servidor recebe dados técnicos necessários à conexão, como
            endereço IP e informações da requisição. O tratamento e a conservação de registros
            dependem da hospedagem utilizada. Para informações sobre o provedor e os registros
            relacionados ao seu acesso, contate a responsável pelos canais indicados neste aviso.
          </p>

          <h2
            id="whatsapp"
            className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]"
          >
            Quando você abre o WhatsApp
          </h2>
          <p className="text-lg leading-[1.7]">
            O contato é opcional. O WhatsApp só é aberto quando você seleciona um dos links da
            página; nenhum widget ou SDK desse serviço é carregado durante a leitura. Ao enviar uma
            mensagem, seu número, nome de perfil e o conteúdo que escolher compartilhar poderão ser
            utilizados para responder às suas dúvidas e organizar uma possível contratação a seu
            pedido, conforme o art. 7º, V, da LGPD. Abrir o link não inscreve você em uma lista de
            marketing.
          </p>
          <p className="text-lg leading-[1.7]">
            O WhatsApp/Meta aplica suas próprias condições, pode tratar informações fora do Brasil e
            pode utilizar cookies ou armazenamento em seu ambiente. Consulte a{" "}
            <a
              href="https://www.whatsapp.com/legal/privacy-policy?lang=pt_BR"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Política de Privacidade do WhatsApp
            </a>
            . Os links desta página não encaminham o caminho nem os parâmetros da URL como
            referência ao serviço externo.
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Se você contratar a consultoria
          </h2>
          <p className="text-lg leading-[1.7]">
            A entrega envolve informações sobre sua atividade profissional, seus objetivos, o perfil
            de Instagram e os conteúdos que forem combinados para análise, além do encontro online e
            dos ajustes enviados para feedback. Esses dados são utilizados para prestar o serviço
            solicitado, nos termos do art. 7º, V, da LGPD. O fato de um conteúdo estar público não
            elimina o cuidado necessário com os dados nele presentes.
          </p>
          <p className="text-lg leading-[1.7]">
            O formulário prévio, o encontro no Google Meet e o envio de materiais acontecem fora
            desta página, em fluxos próprios. As informações sobre os dados solicitados,
            fornecedores e eventuais gravações devem ser apresentadas nesses canais; este site não
            solicita nem realiza gravações. Não envie senhas, prontuários, conversas ou dados
            identificáveis de pacientes, nem outras informações sensíveis de terceiros. Quando
            precisar de um exemplo para discutir comunicação, use material fictício ou efetivamente
            anonimizado.
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Compartilhamento e conservação
          </h2>
          <p className="text-lg leading-[1.7]">
            O código desta página não transfere dados para CRM, ferramentas de anúncios ou listas de
            e-mail. Os serviços utilizados no atendimento têm regras próprias, que precisam ser
            consideradas junto deste aviso. Uma eventual transferência internacional depende das
            condições efetivas desses serviços e dos mecanismos aplicáveis; este aviso, sozinho, não
            regulariza essas operações.
          </p>
          <p className="text-lg leading-[1.7]">
            Esta página não mantém um banco de dados de visitantes. Dados que você enviar no
            atendimento devem ser conservados somente enquanto necessários à finalidade informada e
            às obrigações legais ou ao exercício regular de direitos, quando aplicável. Você pode
            solicitar à responsável informações sobre os registros do seu atendimento, os prazos de
            guarda e a eliminação quando cabível.
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Seus direitos
          </h2>
          <p className="text-lg leading-[1.7]">
            Você pode pedir confirmação de uso, acesso e correção dos seus dados; informações sobre
            com quem foram compartilhados; e anonimização, bloqueio ou eliminação nas hipóteses
            legais. A portabilidade, a oposição ao tratamento, a revisão de decisões automatizadas e
            a revogação de consentimento também podem ser solicitadas quando aplicáveis. A
            eliminação está sujeita às exceções de guarda previstas em lei.
          </p>
          <p className="text-lg leading-[1.7]">
            Use o e-mail informado acima. O exercício de direitos é gratuito e segue os prazos
            legais; poderá ser necessário confirmar sua identidade de forma proporcional para evitar
            a entrega de dados a outra pessoa. Você também pode recorrer à{" "}
            <a
              href="https://www.gov.br/anpd/pt-br"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Autoridade Nacional de Proteção de Dados (ANPD)
            </a>
            .
          </p>

          <h2 className="font-display text-[28px] tracking-[-0.035em] font-[650] mt-10 mb-4 max-sm:text-[25px]">
            Atualizações
          </h2>
          <p className="text-lg leading-[1.7]">
            Este aviso deve ser revisto quando houver mudanças de ferramentas, dados solicitados ou
            finalidades. Novos formulários, analytics, vídeos ou integrações exigem avaliar os
            controles de privacidade antes de sua ativação.
          </p>
        </div>
      </main>

      <footer className="py-7 px-5 text-center text-sm text-navy-soft bg-navy border-t border-navy-soft/30">
        <div className="mx-auto flex items-center justify-between gap-4 flex-wrap max-w-[1248px] max-sm:flex-col max-sm:text-center max-sm:gap-1.5">
          <span>Jak Farias · Consultoria Instadepsicologo</span>
          <Link
            to="/"
            className="inline-flex items-center min-h-[44px] no-underline hover:underline"
          >
            Voltar à consultoria
          </Link>
        </div>
      </footer>
    </div>
  );
}
