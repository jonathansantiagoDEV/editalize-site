"use client";
import { useState } from "react";
import Reveal from "../components/Reveal";

// TROQUE PELO LINK REAL DO CHECKOUT DA KIWIFY (produto de pagamento único de R$ 50)
const KIWIFY_CHECKOUT_URL = "https://bancoiq.vercel.app/";
const APP_URL = "https://bancoiq.vercel.app/";

type Tab = "hoje" | "questoes" | "lei" | "revisoes";

export default function Home() {
  const [tab, setTab] = useState<Tab>("hoje");
  const [answered, setAnswered] = useState<"certo" | "errado" | null>(null);
  const [grifado, setGrifado] = useState(true);
  const [faq, setFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "É assinatura? Renova sozinha?",
      a: "Não. É pagamento único de R$ 50. Nada é cobrado de novo, não tem mensalidade nem renovação.",
    },
    {
      q: "Como recebo o acesso?",
      a: "Assim que o pagamento é confirmado, o acesso Pro é liberado no seu e-mail.",
    },
    {
      q: "Funciona no celular? Preciso baixar alguma coisa?",
      a: "Funciona no navegador do celular, tablet e computador, sem baixar nada.",
    },
    {
      q: "Posso usar em mais de um aparelho?",
      a: "No Pro, sim — sincronização entre aparelhos com backup na nuvem.",
    },
    {
      q: "Vale para qual concurso?",
      a: "Para qualquer concurso: você cadastra o seu edital e o Editalize monta o cronograma.",
    },
    {
      q: "E se eu não gostar?",
      a: "Você tem 7 dias de garantia. É só pedir o reembolso.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0b0618] text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-[#0b0618]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#top" className="font-extrabold text-xl tracking-tight">
            Editalize<span className="text-violet-400">.</span>
          </a>
          <nav className="hidden md:flex gap-6 text-sm text-white/70">
            <a href="#demo" className="hover:text-white">Como funciona</a>
            <a href="#metodo" className="hover:text-white">Método</a>
            <a href="#preco" className="hover:text-white">Preço</a>
            <a href="#faq" className="hover:text-white">Dúvidas</a>
          </nav>
          <a href={KIWIFY_CHECKOUT_URL} className="bg-violet-600 hover:bg-violet-500 transition rounded-full px-4 py-2 text-sm font-bold">
            Quero o Pro — R$ 50
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="pt-32 pb-16 px-4 bg-gradient-to-b from-violet-900/60 via-[#0b0618] to-[#0b0618]">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-violet-300 font-semibold tracking-wide text-sm">APLICATIVO DE ESTUDO PARA CONCURSOS</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
              Seu estudo, organizado na sua frente.
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/70">
              Você abre o app e o seu próximo passo já está lá. Você estuda. O Editalize cuida do resto.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={KIWIFY_CHECKOUT_URL} className="bg-violet-600 hover:bg-violet-500 transition rounded-full px-7 py-3.5 font-bold">
                Quero o Pro — R$ 50, pagamento único
              </a>
              <a href={APP_URL} className="border border-white/25 hover:border-white/50 transition rounded-full px-7 py-3.5 font-bold">
                Experimente grátis
              </a>
            </div>
            <p className="mt-4 text-sm text-white/50">Sem mensalidade · Sem renovação · 7 dias de garantia</p>
          </Reveal>

          {/* Phone demo */}
          <Reveal className="mt-12">
            <div className="mx-auto max-w-sm rounded-[2rem] border border-white/15 bg-white text-slate-900 p-5 shadow-2xl animate-floaty text-left">
              <p className="font-extrabold">Hoje</p>
              <p className="text-sm text-slate-500">Sua fila do dia, pronta</p>
              <div className="mt-4 space-y-3">
                {["18 questões de Língua Portuguesa", "Revisão: 15 vencidas", "Lei seca: LAI — art. 1º ao 5º"].map((t) => (
                  <div key={t} className="flex gap-3 items-center bg-violet-50 rounded-xl px-3 py-3">
                    <span className="w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm">✓</span>
                    <span className="text-sm font-medium">{t}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-xs text-slate-500"><span>Seu progresso hoje</span><span>100%</span></div>
                <div className="h-2.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-violet-600 rounded-full" style={{ width: "100%" }} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Demo interativa */}
      <section id="demo" className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold text-center">Toque e veja o app funcionando</h2>
            <p className="text-center text-white/60 mt-3">Não é uma amostra. É assim que aparece dentro do aplicativo.</p>
          </Reveal>
          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {([["hoje", "Hoje"], ["questoes", "Questões"], ["lei", "Lei seca"], ["revisoes", "Revisões"]] as [Tab, string][]).map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-full text-sm font-bold transition ${tab === k ? "bg-violet-600" : "bg-white/10 hover:bg-white/20"}`}>
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-6 bg-white text-slate-900 rounded-3xl p-6 min-h-[280px]">
              {tab === "hoje" && (
                <div>
                  <h3 className="font-extrabold text-lg">Sua fila do dia, pronta</h3>
                  <p className="text-slate-600 mt-1">Sem montar cronograma. Sem lembrar de nada. O painel mostra o que fazer hoje.</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li>✓ Questões — 18 na fila</li>
                    <li>✓ Revisões — 15 vencidas</li>
                    <li>✓ Simulado — 60 questões, 3h</li>
                  </ul>
                </div>
              )}
              {tab === "questoes" && (
                <div>
                  <h3 className="font-extrabold text-lg">Questão comentada na hora</h3>
                  <p className="text-slate-600 mt-2 text-sm">Acerca da Lei de Acesso à Informação, é correto afirmar que o acesso é a regra e o sigilo, a exceção?</p>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => setAnswered("certo")} className={`px-4 py-2 rounded-full font-bold text-sm ${answered === "certo" ? "bg-green-600 text-white" : "bg-slate-100"}`}>Certo</button>
                    <button onClick={() => setAnswered("errado")} className={`px-4 py-2 rounded-full font-bold text-sm ${answered === "errado" ? "bg-red-500 text-white" : "bg-slate-100"}`}>Errado</button>
                  </div>
                  {answered && (
                    <p className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-sm">
                      {answered === "certo" ? "✓ Correto! " : "✗ Ops, a resposta era Certo. "}
                      Comentário: o art. 3º, I, da LAI diz que a publicidade é o preceito geral e o sigilo, a exceção.
                    </p>
                  )}
                </div>
              )}
              {tab === "lei" && (
                <div>
                  <h3 className="font-extrabold text-lg">A lei, grifada e organizada</h3>
                  <p className="mt-3 text-sm leading-relaxed">
                    Art. 3º — Os procedimentos previstos nesta Lei destinam-se a assegurar o direito fundamental de acesso à informação e devem ser executados em conformidade com os princípios básicos da administração pública e com as seguintes diretrizes:{" "}
                    <mark className={grifado ? "bg-yellow-300 px-1 rounded" : ""}>I — observância da publicidade como preceito geral e do sigilo como exceção.</mark>
                  </p>
                  <button onClick={() => setGrifado(!grifado)} className="mt-4 bg-violet-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                    {grifado ? "Remover grifo" : "Grifar o trecho"}
                  </button>
                </div>
              )}
              {tab === "revisoes" && (
                <div>
                  <h3 className="font-extrabold text-lg">Revisão na hora certa</h3>
                  <p className="text-slate-600 mt-1 text-sm">O app agenda sozinho. Você só estuda.</p>
                  <div className="flex gap-2 mt-5 flex-wrap">
                    {["1 dia", "3 dias", "7 dias", "15 dias"].map((d, i) => (
                      <span key={d} className={`px-3 py-2 rounded-full text-sm font-bold ${i === 0 ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-800"}`}>{d}</span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-600">Sua memória do assunto: <b>100%</b> · Suas revisões: <b>em dia</b></p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Números */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["2.129", "questões no banco"],
            ["25", "bancas · 10 órgãos"],
            ["5", "leis no acervo com grifo"],
            ["60", "questões por simulado"],
          ].map(([n, l]) => (
            <Reveal key={l}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <p className="text-3xl font-extrabold text-violet-300">{n}</p>
                <p className="text-sm text-white/60 mt-1">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Método */}
      <section id="metodo" className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold">Entender hoje não garante lembrar no dia da prova.</h2>
            <p className="mt-4 text-white/70">O que a gente não revisa, a memória apaga. O Editalize agenda cada revisão em 1, 3, 7 e 15 dias — e te avisa quando chega a hora. Sem planilha. Sem alarme. Sem montar cronograma.</p>
            <p className="mt-6 text-white/60">No intervalo do trabalho. No ônibus. Nos minutos antes de dormir. Abre direto no navegador do celular, do tablet ou do computador.</p>
          </Reveal>
        </div>
      </section>

      {/* Preço */}
      <section id="preco" className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
          <Reveal>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-7 h-full">
              <h3 className="font-extrabold text-xl">Grátis</h3>
              <p className="text-white/60 text-sm mt-1">Para começar hoje, sem pagar nada.</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                <li>✓ Questões comentadas</li>
                <li>✓ Lei seca com grifo</li>
                <li>✓ Revisões em 1, 3, 7 e 15 dias</li>
                <li>✓ Simulados e estatísticas básicas</li>
              </ul>
              <a href={APP_URL} className="mt-6 inline-block border border-white/25 rounded-full px-5 py-2.5 font-bold text-sm">Começar grátis</a>
            </div>
          </Reveal>
          <Reveal>
            <div className="bg-violet-600 rounded-3xl p-7 h-full relative">
              <span className="absolute -top-3 right-5 bg-white text-violet-700 text-xs font-extrabold px-3 py-1 rounded-full">PAGAMENTO ÚNICO</span>
              <h3 className="font-extrabold text-xl">Pro</h3>
              <p className="mt-2"><span className="text-5xl font-extrabold">R$ 50</span> <span className="text-white/80">uma vez só</span></p>
              <p className="text-white/80 text-sm mt-1">Sem mensalidade. Sem renovação. Nada cobrado de novo.</p>
              <ul className="mt-5 space-y-2 text-sm">
                <li>✓ Tudo do Grátis</li>
                <li>✓ Questões geradas com IA e mapeamento do edital</li>
                <li>✓ Simulados ilimitados e provas anteriores completas</li>
                <li>✓ Sincronização entre aparelhos e backup na nuvem</li>
                <li>✓ Flashcards automáticos e estatísticas avançadas</li>
                <li>✓ Estudo offline completo</li>
              </ul>
              <a href={KIWIFY_CHECKOUT_URL} className="mt-6 inline-block bg-white text-violet-700 rounded-full px-5 py-2.5 font-bold text-sm">Quero o Pro por R$ 50</a>
              <p className="mt-3 text-xs text-white/70">7 dias de garantia · Pagamento por Pix ou cartão pela Kiwify</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Reveal><h2 className="text-3xl font-extrabold text-center">Perguntas que todo mundo faz</h2></Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q}>
                <button onClick={() => setFaq(faq === i ? null : i)} className="w-full text-left bg-white/5 border border-white/10 rounded-2xl p-5">
                  <span className="font-bold flex justify-between">{f.q} <span>{faq === i ? "−" : "+"}</span></span>
                  {faq === i && <span className="block mt-2 text-sm text-white/70">{f.a}</span>}
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-white/10 text-center">
        <p className="text-xl font-extrabold">Editalize. Você estuda. Ele cuida do resto.</p>
        <a href={APP_URL} className="inline-block mt-4 bg-violet-600 rounded-full px-6 py-3 font-bold">Comece grátis hoje</a>
        <p className="mt-6 text-xs text-white/40">Editalize</p>
      </footer>
    </main>
  );
}
