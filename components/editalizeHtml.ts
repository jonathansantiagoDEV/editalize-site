export const EDITALIZE_HTML = `
    <nav>
      <div class="wrap nav-in">
        <a class="brand" href="#topo"><span class="brand-mark" aria-hidden="true">E</span>Editalize</a>
        <div class="nav-links">
          <a href="#como-funciona">Como funciona</a>
          <a href="#metodo">O método</a>
          <a href="#preco">Preço</a>
          <a href="#duvidas">Dúvidas</a>
        </div>
        <a class="btn btn-primary nav-cta" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro — R$ 50</a>
      </div>
    </nav>

    <header class="hero" id="topo">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow"><span class="dot"></span>Aplicativo de estudo para concursos</span>
          <h1>Seu estudo, organizado <span class="hl">na sua frente.</span></h1>
          <p class="hero-sub">
            Você abre o app e o seu próximo passo já está lá: a fila do dia pronta, com questões,
            revisão e lei seca. <strong>Você estuda. O Editalize cuida do resto.</strong>
          </p>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro por R$ 50</a>
            <a class="btn btn-ghost" href="#como-funciona">Ver como funciona</a>
          </div>
          <div class="price-note">
            <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Acesso liberado após a confirmação do pagamento</span>
            <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Sem mensalidade, sem renovação</span>
            <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>7 dias de garantia</span>
          </div>
        </div>

        <div class="phone-zone" id="como-funciona">
          <div class="phone" role="group" aria-label="Demonstração interativa do Editalize">
            <div class="phone-head">
              <span class="brand-mark" aria-hidden="true">E</span><b>Editalize</b>
              <span class="demo-tag">Demonstração</span>
            </div>
            <div class="tabs" role="tablist" aria-label="Telas do aplicativo">
              <button role="tab" aria-selected="true" data-tab="hoje">Hoje</button>
              <button role="tab" aria-selected="false" data-tab="questoes">Questões</button>
              <button role="tab" aria-selected="false" data-tab="lei">Lei seca</button>
              <button role="tab" aria-selected="false" data-tab="revisoes">Revisões</button>
            </div>

            <div class="panel on" id="panel-hoje">
              <h3>Sua fila de hoje</h3>
              <p class="p-sub">Montada sozinha, a partir do seu edital.</p>
              <div class="task done">
                <span class="check" aria-hidden="true">✓</span>
                <div><b>Revisão — Direito Constitucional</b><small>Art. 5º e direitos fundamentais</small></div>
                <span class="when">7 dias</span>
              </div>
              <div class="task done">
                <span class="check" aria-hidden="true">✓</span>
                <div><b>20 questões comentadas</b><small>Português · interpretação de texto</small></div>
                <span class="when">hoje</span>
              </div>
              <div class="task">
                <span class="check" aria-hidden="true"></span>
                <div><b>Lei seca com grifo</b><small>Lei de Acesso à Informação</small></div>
                <span class="when">hoje</span>
              </div>
              <div class="progress"><i id="day-progress"></i></div>
              <p class="progress-label">2 de 3 tarefas concluídas</p>
            </div>

            <div class="panel" id="panel-questoes">
              <h3>Responda e entenda o erro</h3>
              <p class="p-sub">Toque numa alternativa para ver o comentário.</p>
              <p class="q-meta">Lei de Acesso à Informação · Certo ou errado</p>
              <p class="q-text">Na Lei de Acesso à Informação, o acesso é a regra e o sigilo é a exceção.</p>
              <div class="q-opts">
                <button type="button" data-answer="certo">Certo</button>
                <button type="button" data-answer="errado">Errado</button>
              </div>
              <div class="q-feedback" id="q-feedback" aria-live="polite"></div>
            </div>

            <div class="panel" id="panel-lei">
              <h3>Lei seca, do seu jeito</h3>
              <p class="p-sub">Grife o trecho que cai na prova e anote ao lado.</p>
              <div class="law" id="law-box">
                <span class="art">Art. 3º</span> Os procedimentos previstos nesta Lei destinam-se a assegurar o
                <mark>direito fundamental de acesso à informação</mark> e devem ser executados em conformidade
                com os princípios básicos da administração pública, tendo como diretrizes, entre outras, a
                <mark>publicidade como preceito geral e o sigilo como exceção</mark>.
              </div>
              <button class="grifo-btn" id="grifo-btn" type="button">Grifar os trechos-chave</button>
              <p class="law-note">Do grifo, você pula direto para as questões daquele artigo.</p>
            </div>

            <div class="panel" id="panel-revisoes">
              <h3>Revisar na hora certa</h3>
              <p class="p-sub">Estudou hoje? O Editalize agenda as revisões sozinho.</p>
              <div class="rev-line"><i id="rev-fill"></i></div>
              <div class="rev-dots" id="rev-dots">
                <div class="rev-dot"><span class="ball">1</span><small>amanhã<br />1 dia</small></div>
                <div class="rev-dot"><span class="ball">3</span><small>reforço<br />3 dias</small></div>
                <div class="rev-dot"><span class="ball">7</span><small>fixação<br />7 dias</small></div>
                <div class="rev-dot"><span class="ball">15</span><small>memória longa<br />15 dias</small></div>
              </div>
              <div class="task" style="margin-top:22px">
                <span class="check" aria-hidden="true">✓</span>
                <div><b>Sem planilha, sem alarme</b><small>Quando chega a hora, a revisão aparece na sua fila do dia.</small></div>
              </div>
            </div>
          </div>
          <p class="demo-hint">Toque nas abas — é assim que o app funciona.</p>
        </div>
      </div>
    </header>

    


    <section id="video" style="padding:64px 0">
      <div class="wrap video-grid">
        <div>
          <div class="sec-head" style="margin-bottom:0">
            <h2>Assista: o Editalize em 30 segundos.</h2>
            <p>Questões comentadas, revisões automáticas em 1, 3, 7 e 15 dias, lei seca com grifo e estatísticas — tudo no vídeo, com a voz de quem usa.</p>
          </div>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro por R$ 50</a>
          </div>
          <p style="margin-top:18px;color:var(--muted);font-weight:700;font-size:15px">✓ 30 segundos &nbsp;·&nbsp; ✓ Com narração &nbsp;·&nbsp; ✓ R$ 50, pagamento único</p>
        </div>
        <div style="display:flex;justify-content:center">
          <video src="/video-editalize.mp4" controls autoplay muted loop playsinline preload="metadata" style="width:min(340px,100%);aspect-ratio:9/16;border-radius:28px;border:1px solid var(--line);box-shadow:var(--shadow);background:#000;display:block"></video>
        </div>
      </div>
    </section>

    <section id="metodo">
      <div class="wrap method-grid">
        <div>
          <div class="sec-head" style="margin-bottom:0">
            <h2>Entender hoje não garante lembrar no dia da prova.</h2>
            <p>
              O que a gente não revisa, a memória apaga. Por isso o Editalize agenda cada revisão
              em <strong>1, 3, 7 e 15 dias</strong> — e coloca na sua fila quando chega a hora.
              Você não controla nada disso.
            </p>
          </div>
          <ul class="method-points">
            <li><span class="n">1</span><div><b>Você cadastra o seu concurso</b><span>As matérias do edital viram o seu cronograma, sem montar tabela nenhuma.</span></div></li>
            <li><span class="n">2</span><div><b>A fila do dia se monta sozinha</b><span>Questões, revisão e lei seca na ordem certa, todo dia.</span></div></li>
            <li><span class="n">3</span><div><b>A revisão chega antes de você esquecer</b><span>1, 3, 7 e 15 dias depois — é o espaçamento que fixa o conteúdo.</span></div></li>
          </ul>
        </div>
        <div class="curve-card">
          <h3>O que acontece com a memória</h3>
          <p>Sem revisão, o conteúdo some em dias. Cada revisão na hora certa levanta a curva de novo — e ela cai cada vez mais devagar.</p>
          <svg viewBox="0 0 520 300" width="100%" role="img" aria-label="Gráfico ilustrativo: a retenção cai com o tempo e volta a subir a cada revisão em 1, 3, 7 e 15 dias" style="margin-top:14px">
            <line x1="40" y1="20" x2="40" y2="255" stroke="var(--line)" stroke-width="2"/>
            <line x1="40" y1="255" x2="500" y2="255" stroke="var(--line)" stroke-width="2"/>
            <path d="M40,40 C90,150 130,215 175,238" fill="none" stroke="#c9bdf0" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>
            <path d="M40,40 C80,120 105,175 128,200 L128,60 C165,120 195,160 228,182 L228,55 C270,105 305,140 345,158 L345,52 C395,95 440,122 492,136" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <g font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--muted)" text-anchor="middle">
              <text x="128" y="280">1 dia</text>
              <text x="228" y="280">3 dias</text>
              <text x="345" y="280">7 dias</text>
              <text x="470" y="280">15 dias</text>
            </g>
            <g fill="#7c3aed">
              <circle cx="128" cy="60" r="6"/><circle cx="228" cy="55" r="6"/>
              <circle cx="345" cy="52" r="6"/><circle cx="492" cy="136" r="6"/>
            </g>
            <text x="52" y="34" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ink)">retenção</text>
            <text x="300" y="232" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#a78bfa">sem revisar…</text>
          </svg>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="wrap">
        <div class="sec-head center">
          <h2>Tudo que o seu estudo precisa, num lugar só</h2>
          <p>Sem pular de aplicativo em aplicativo, sem perder o fio do que já estudou.</p>
        </div>
        <div class="feat-grid">
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></span>
            <h3>Questões comentadas</h3>
            <p>Responda e veja o comentário na hora: por que a certa é certa e por que as outras não são.</p>
          </article>
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>
            <h3>Lei seca com grifo</h3>
            <p>LAI, ECA, Maria da Penha, Lei de Inclusão e Estatuto da Pessoa Idosa — grife, anote e veja as questões de cada artigo.</p>
          </article>
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span>
            <h3>Simulados no formato da prova</h3>
            <p>60 questões em 3 horas, com o cronômetro e a pressão do dia real — e o gabarito comentado no fim.</p>
          </article>
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span>
            <h3>Cronograma do seu edital</h3>
            <p>Cadastre o concurso e as matérias: o Editalize distribui o estudo até a data da prova.</p>
          </article>
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-6 4 3 5-8"/></svg></span>
            <h3>Estatísticas do seu progresso</h3>
            <p>Veja onde você acerta, onde erra e qual matéria pede mais atenção — sem achismo.</p>
          </article>
          <article class="feat">
            <span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg></span>
            <h3>Estude offline</h3>
            <p>Baixe o material e continue no ônibus, na fila, onde a internet não chega.</p>
          </article>
        </div>
        <p class="routine">
          Cabe na sua rotina: <strong>no intervalo do trabalho, no ônibus, nos minutos antes de dormir.</strong><br />
          Abre direto no navegador do celular, do tablet ou do computador — sem baixar nada.
        </p>
      </div>
    </section>

    <section id="preco">
      <div class="wrap">
        <div class="sec-head center">
          <h2>Um preço só. Pagamento único.</h2>
          <p>Nada de mensalidade, semestral ou anual. Você paga <strong>R$ 50 uma vez</strong> e o Pro é seu — sem renovação, sem cobrança escondida.</p>
        </div>
        <div class="plans">
          <article class="plan pro">
            <span class="tag">Pro · tudo liberado</span>
            <h3>Editalize Pro</h3>
            <p class="plan-sub">Tudo liberado — o que acelera a sua aprovação.</p>
            <div class="price"><span class="value">R$ 50</span><span class="per">uma vez só</span></div>
            <span class="once">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>
              Pagamento único — sem mensalidade, sem renovação
            </span>
            <ul>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Questões geradas com IA, no seu nível</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Mapeamento do seu edital com IA</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Simulados ilimitados e provas anteriores completas</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Flashcards automáticos das suas questões</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Sincronização entre aparelhos e backup na nuvem</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Estatísticas avançadas e offline completo</li>
            </ul>
            <a class="btn btn-amber" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro por R$ 50</a>
          </article>
        </div>

        <div class="guarantee">
          <span class="shield">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </span>
          <div>
            <b>7 dias de garantia, sem burocracia</b>
            <p>Use o Pro à vontade por 7 dias. Se não for para você, peça o reembolso e devolvemos os R$ 50. Pagamento por Pix ou cartão — e nada é cobrado de novo depois.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="duvidas" style="padding-top:0">
      <div class="wrap">
        <div class="sec-head center">
          <h2>Perguntas que todo mundo faz</h2>
        </div>
        <div class="faq">
          <details>
            <summary>É assinatura? Renova sozinha?</summary>
            <p>Não. O Editalize Pro custa <strong>R$ 50 em pagamento único</strong>. Não tem mensalidade, não tem renovação automática e nada é cobrado de novo no seu cartão.</p>
          </details>
          <details>
            <summary>Como recebo o acesso ao Pro?</summary>
            <p>Assim que o pagamento é confirmado, o acesso Pro é liberado no e-mail que você usou na compra. É só entrar no Editalize com esse e-mail.</p>
          </details>
          <details>
            <summary>Funciona no celular? Preciso baixar alguma coisa?</summary>
            <p>Funciona direto no navegador do celular, do tablet e do computador, sem baixar nada da loja de aplicativos. No Pro, o modo offline completo deixa você estudar mesmo sem internet.</p>
          </details>
          <details>
            <summary>Posso usar em mais de um aparelho?</summary>
            <p>No Pro, sim: seu progresso sincroniza entre os aparelhos e fica salvo com backup na nuvem. Comece no computador e continue no celular de onde parou.</p>
          </details>
          <details>
            <summary>Vale para qual concurso?</summary>
            <p>Para qualquer um: você cadastra o seu edital e as matérias, e o Editalize monta o cronograma e a fila do dia a partir dele. O banco já traz 2.129 questões de 25 bancas e 10 órgãos.</p>
          </details>
          <details>
            <summary>E se eu não gostar?</summary>
            <p>Você tem 7 dias de garantia. Se o Pro não for para você, peça o reembolso dentro desse prazo e devolvemos os R$ 50.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="final">
      <div class="wrap">
        <h2>A gente não pode estudar por você. Mas pode caminhar ao seu lado, todos os dias, até lá.</h2>
        <p>Garanta o Pro por R$ 50 — uma vez só — e veja sua fila de amanhã já montada.</p>
        <a class="btn btn-amber" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro por R$ 50</a>
        <p class="small">Editalize · Você estuda. Ele cuida do resto.</p>
      </div>
    </section>

    <footer>
      <div class="wrap foot-in">
        <span><strong>Editalize</strong> — aplicativo de estudo para concursos.</span>
      </div>
    </footer>

    <div class="sticky-cta">
      <div class="sticky-in">
        <div class="sticky-price"><b>R$ 50</b><span>pagamento único · Pro</span></div>
        <a class="btn btn-primary" href="https://pay.kiwify.com.br/nbhkYom">Quero o Pro</a>
      </div>
    </div>

    `;
