const projects = [
  {
    "id": "dropby",
    "title": "DropBy Viagens e Turismo",
    "category": "Cliente · Turismo · Site institucional",
    "filter": "web",
    "client": true,
    "featured": true,
    "image": "dropby.webp",
    "alt": "Site publicado da DropBy Viagens e Turismo, com apresentação dos serviços e atendimento pelo WhatsApp",
    "summary": "Site institucional para uma agência de viagens, com serviços, destinos inspiracionais e caminhos diretos para atendimento. Desenvolvido em React, com pré-renderização do conteúdo e publicação no domínio da empresa.",
    "stack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "SEO técnico",
      "Pré-renderização"
    ],
    "context": "A DropBy precisava de uma presença digital que apresentasse sua proposta, seus serviços e o atendimento online de forma clara e consistente com a marca.",
    "solution": "Implementei a interface responsiva em React, organizei as seções de serviços e destinos e integrei os pontos de contato com WhatsApp e Instagram. O build gera HTML pré-renderizado; metadados, sitemap e dados estruturados apoiam a apresentação nos mecanismos de busca.",
    "features": [
      "Site responsivo com identidade visual da empresa.",
      "Serviços, destinos, carrossel de paisagens e perguntas frequentes.",
      "Atendimento por WhatsApp e integração com Instagram.",
      "HTML pré-renderizado, metadados, sitemap e dados estruturados."
    ],
    "outcome": "Site publicado em domínio próprio, com os serviços organizados e acesso direto ao atendimento da empresa.",
    "note": "Site publicado no domínio da DropBy Viagens e Turismo. Captura realizada na versão pública.",
    "authorship": "Desenvolvimento e publicação do site: Gabriel Suliano. Cliente: DropBy Viagens e Turismo.",
    "links": [
      {
        "label": "Visitar a DropBy",
        "url": "https://www.dropbytur.com.br/"
      }
    ]
  },
  {
    "id": "jconde",
    "title": "JConde 3D",
    "category": "Cliente · Impressão 3D · Site comercial",
    "filter": "web",
    "client": true,
    "featured": true,
    "image": "jconde.webp",
    "alt": "Site publicado da JConde 3D, com apresentação de impressão personalizada e solicitação de orçamento",
    "summary": "Site comercial para apresentar serviços e peças de impressão 3D. Reúne galeria de trabalhos, vídeo do processo e solicitação de orçamento pelo WhatsApp, em uma experiência responsiva com React.",
    "stack": [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "SEO técnico"
    ],
    "context": "A JConde 3D precisava transformar seu catálogo de peças e serviços em uma apresentação digital clara, permitindo ao visitante conhecer os trabalhos e iniciar um orçamento.",
    "solution": "Implementei a página em React e Vite, com conteúdo configurável, galeria de projetos com ampliação, navegação responsiva e vídeo carregado sob demanda. Os links de orçamento levam ao WhatsApp com o contexto do serviço ou da peça escolhida.",
    "features": [
      "Apresentação dos serviços de impressão 3D.",
      "Galeria de peças, categorias e visualização ampliada.",
      "Vídeo do processo com carregamento sob demanda.",
      "Orçamento contextualizado pelo WhatsApp e integração com Instagram.",
      "Metadados de compartilhamento, sitemap e configuração de conteúdo."
    ],
    "outcome": "Site publicado, reunindo serviços e trabalhos em um endereço único e oferecendo um caminho direto para solicitar orçamento.",
    "note": "Site comercial publicado, com galeria de trabalhos e conteúdo organizado para as atualizações da empresa.",
    "authorship": "Implementação web: Gabriel Suliano. Projeto para a JConde 3D.",
    "links": [
      {
        "label": "Visitar a JConde 3D",
        "url": "https://jconde-3d.vercel.app/"
      },
      {
        "label": "Ver código público",
        "url": "https://github.com/GabrielSuliano/jconde-3d"
      }
    ]
  },
  {
    "id": "plantel",
    "title": "Plantel Listas",
    "category": "Educação · Plataforma web",
    "filter": "sistemas",
    "featured": false,
    "image": "plantel.jpg",
    "alt": "Biblioteca real do Plantel Listas com busca e organização dos materiais de estudo",
    "summary": "Uma plataforma de estudos que reúne pastas, PDFs e vídeos em uma biblioteca com busca e filtros. Desenvolvi a interface e o backend, com integração ao Google Drive e controle de acesso para alunos, professores e administração.",
    "stack": [
      "React",
      "Node.js",
      "MySQL",
      "Google Drive"
    ],
    "context": "Materiais distribuídos em muitas pastas precisam de uma experiência de consulta organizada. O Plantel Listas oferece uma biblioteca com navegação por pastas, busca e filtros, conectada à gestão de acesso da plataforma.",
    "solution": "Fui responsável pelo desenvolvimento do sistema, da interface em React ao backend modular em Node.js e Express com MySQL. A plataforma integra o acervo do Google Drive e oferece áreas para alunos, professores e administração.",
    "features": [
      "Busca e navegação hierárquica por materiais.",
      "Organização do acervo e integração com Google Drive.",
      "Autenticação, perfis e controle de permissões."
    ],
    "note": "Projeto de propriedade compartilhada, com desenvolvimento integral por Gabriel Suliano. Captura real da biblioteca em uso. O acesso aos materiais depende de autenticação.",
    "authorship": "Desenvolvimento integral: Gabriel Suliano · propriedade compartilhada.",
    "links": [
      {
        "label": "Conhecer o Plantel Listas",
        "url": "https://plantellistas.planteldeduvidas.com.br/"
      }
    ]
  },
  {
    "id": "devflow",
    "title": "DevFlow Studio",
    "category": "IA aplicada · Web e aplicativo",
    "filter": "sistemas",
    "featured": false,
    "image": "devflow.jpg",
    "alt": "Interface real do DevFlow Studio com conversa de IA e painel de prévia de conteúdo",
    "summary": "Uma plataforma web e um aplicativo instalável para transformar ideias em conteúdo com IA. Reúne conversa, criação de imagens e carrosséis, prévias de Reels e uma biblioteca para revisar e organizar cada versão.",
    "stack": [
      "React",
      "TypeScript",
      "Supabase",
      "IA",
      "PWA"
    ],
    "context": "Como transformar uma ideia em conteúdo sem perder o controle sobre o resultado? O DevFlow Studio reúne conversa com IA, criação de imagens e carrosséis, prévias e uma biblioteca de conteúdos em uma plataforma privada.",
    "solution": "Desenvolvi a interface em React e TypeScript, com autenticação e serviços no Supabase. O DevFlow também funciona como aplicativo instalável (PWA), com ícone próprio e abertura em uma janela independente em dispositivos compatíveis. O projeto combina integrações de IA em nuvem e um motor local para produção de mídia, mantendo a revisão humana como parte do fluxo.",
    "features": [
      "Plataforma web e aplicativo instalável (PWA).",
      "Conversa com IA e histórico de criações.",
      "Prévia e revisão de imagens, carrosséis e Reels.",
      "Biblioteca para organizar versões e conteúdos."
    ],
    "note": "Projeto privado e em evolução. A captura mostra a aplicação autenticada. Recursos de produção de mídia dependem das integrações e do motor configurado; abrir o link exige acesso autorizado.",
    "authorship": "Projeto pessoal · desenvolvimento por Gabriel Suliano.",
    "links": [
      {
        "label": "Abrir plataforma · acesso restrito",
        "url": "https://devflow-studio-psi.vercel.app/"
      }
    ]
  },
  {
    "id": "rame",
    "title": "Rame Seishin Jutsu",
    "category": "Presença digital · Site institucional",
    "filter": "web",
    "image": "rame.jpg",
    "alt": "Página inicial real do site Rame Seishin Jutsu publicado na Vercel",
    "summary": "Aplicação institucional full stack com API Node.js/Express, arquitetura MVC, painel administrativo e integração com Supabase. Reúne publicação de eventos e fotos, autenticação e controle de acesso.",
    "stack": [
      "Node.js",
      "Express",
      "Supabase",
      "JavaScript",
      "MVC"
    ],
    "context": "Uma presença digital para apresentar a arte marcial, seus fundamentos, história, mestres e formas de contato.",
    "solution": "Desenvolvi o site e o backend Node.js/Express organizado em MVC, com autenticação administrativa, controle de acesso, gerenciamento de eventos e fotos e persistência no Supabase. O frontend publicado consome a API e mantém a navegação institucional.",
    "features": [
      "Site institucional responsivo.",
      "API REST com organização MVC.",
      "Painel administrativo, autenticação e permissões.",
      "Eventos, fotos e integração com Supabase."
    ],
    "note": "Captura real da versão publicada. O portfólio apresenta o trabalho de desenvolvimento do site; as informações históricas pertencem ao conteúdo do próprio projeto.",
    "authorship": "Desenvolvimento full stack: Gabriel Suliano.",
    "links": [
      {
        "label": "Visitar site",
        "url": "https://rame-seishin-jutsu.vercel.app/"
      },
      {
        "label": "Ver código",
        "url": "https://github.com/GabrielSuliano/Rame-Seishin-Jutsu"
      }
    ],
    "featured": false
  },
  {
    "id": "ecoponto",
    "title": "EcoPonto",
    "category": "Sustentabilidade · Aplicativo mobile",
    "filter": "mobile",
    "image": "ecoponto.jpg",
    "alt": "Captura real do mapa do EcoPonto extraída da apresentação fornecida por Gabriel",
    "gallery": "ecoponto-painel.jpg",
    "summary": "Um aplicativo acadêmico desenvolvido em equipe para incentivar o descarte consciente. Combina mapa de ecopontos, registro de reciclagem com foto e localização, pontuação e validação administrativa, usando Ionic, Angular e Firebase.",
    "stack": [
      "Ionic",
      "Angular",
      "Firebase",
      "Capacitor"
    ],
    "context": "O EcoPonto é um projeto acadêmico em equipe que propõe uma experiência guiada para localizar pontos de coleta e incentivar a reciclagem.",
    "solution": "O aplicativo utiliza Ionic, Angular e Capacitor, com autenticação no Firebase e dados no Firestore. O código reúne mapa com MapLibre, registro de descartes, pontuação, ranking e validação administrativa.",
    "features": [
      "Mapa e busca de pontos de coleta.",
      "Registro de descartes com foto e localização.",
      "Ranking e fluxo de validação administrativa."
    ],
    "note": "Capturas originais extraídas da apresentação técnica do projeto, fornecida por Gabriel. Os indicadores do painel são demonstrativos. O aplicativo depende da configuração do Firebase e de serviços externos.",
    "authorship": "Autores: Gabriel Suliano, Samuel Valentim e Beatriz Freitas.",
    "links": [
      {
        "label": "Ver código no GitHub",
        "url": "https://github.com/GabrielSuliano/EcoPonto"
      }
    ],
    "featured": false
  },
  {
    "id": "central",
    "title": "Central de Gestão",
    "category": "Relacionamento · Protótipo navegável",
    "filter": "sistemas",
    "image": "central.jpg",
    "alt": "Dashboard real do protótipo Central de Gestão de Contatos em modo de demonstração",
    "summary": "Um protótipo de central de relacionamento para organizar contatos, distribuir responsáveis e acompanhar atendimentos. Construí o dashboard e os fluxos de operação com JavaScript, usando dados de demonstração e armazenamento local no navegador.",
    "stack": [
      "JavaScript",
      "HTML & CSS",
      "LocalStorage"
    ],
    "context": "O projeto explora como centralizar a rotina de atendimento: encontrar um contato, escolher um canal e registrar o resultado em um fluxo visual.",
    "solution": "Construí um protótipo front-end com dashboard, gestão de contatos, perfis de demonstração e acompanhamento de atendimentos. A interface usa HTML, CSS e JavaScript, com persistência local no navegador.",
    "features": [
      "Dashboard com indicadores e gráficos de demonstração.",
      "Cadastro de contatos e organização dos responsáveis.",
      "Fluxos de atendimento e histórico simulado."
    ],
    "note": "Protótipo front-end: os dados da captura são fictícios e as ações são locais ou simuladas. Importação, backup e outras funções sinalizadas como planejadas não representam integrações prontas de produção.",
    "authorship": "Projeto pessoal · desenvolvimento por Gabriel Suliano.",
    "links": [
      {
        "label": "Explorar demonstração",
        "url": "https://central-gestao-contatos.vercel.app/"
      }
    ],
    "featured": false
  },
  {
    "id": "jogo",
    "title": "Escola Sustentável",
    "category": "Educação · Experiência interativa",
    "filter": "web",
    "image": "jogo.jpg",
    "alt": "Tela inicial real do jogo Crie sua Escola Sustentável, executado localmente",
    "summary": "Um jogo educativo em que cada escolha ajuda a construir uma escola mais sustentável. Desenvolvi rodadas com tempo, feedback, conquistas e ranking local para transformar temas como água, energia e reciclagem em uma atividade participativa.",
    "stack": [
      "JavaScript",
      "HTML & CSS",
      "LocalStorage"
    ],
    "context": "Como conversar sobre sustentabilidade de uma forma participativa? Neste jogo escolar, o jogador toma decisões para montar uma escola mais ecológica.",
    "solution": "Desenvolvi uma experiência em HTML, CSS e JavaScript com desafios em sete categorias, tempo por rodada, feedback, conquistas e ranking salvo no próprio navegador.",
    "features": [
      "Escolhas sobre água, energia, reciclagem e outros temas.",
      "Rodadas com temporizador, pontuação e feedback.",
      "Conquistas e ranking local."
    ],
    "note": "Captura real da versão executada localmente. O projeto funciona no navegador e não utiliza um backend para o ranking.",
    "authorship": "Projeto educativo · desenvolvimento por Gabriel Suliano.",
    "links": [
      {
        "label": "Ver código no GitHub",
        "url": "https://github.com/GabrielSuliano/Jogo-Escolar"
      }
    ],
    "featured": false
  }
];

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const tags = project => `<div class="tags">${project.stack.map(item => `<span>${escapeHtml(item)}</span>`).join('')}</div>`;
const screenshot = project => project.gallery ? `<span class="phone-gallery"><img src="/assets/${project.image}" alt="${escapeHtml(project.alt)}"><img src="/assets/${project.gallery}" alt="Captura original do painel EcoPonto fornecida na apresentação técnica"></span>` : `<span class="window"><span class="window-bar" aria-hidden="true"><i></i><i></i><i></i><small>${escapeHtml(project.title)}</small></span><img src="/assets/${project.image}" alt="${escapeHtml(project.alt)}" width="1920" height="950" ${project.id !== 'dropby' ? 'loading="lazy"' : 'fetchpriority="high"'}></span>`;
const grid = document.getElementById('projects');
document.getElementById('project-total').textContent = String(projects.length);
document.getElementById('nav-project-count').textContent = String(projects.length).padStart(2, '0');
document.getElementById('project-count').textContent = `${String(projects.length).padStart(2, '0')} PROJETOS`;

grid.innerHTML = projects.map((project, index) => `<article class="project ${project.featured ? 'featured' : ''}" id="projeto-${project.id}" data-id="${project.id}" data-category="${project.filter}" data-client="${Boolean(project.client)}">
  <button class="project-visual" data-project="${project.id}" aria-label="Explorar ${escapeHtml(project.title)} e ampliar captura">
    <span class="visual-index">${String(index + 1).padStart(2, '0')} / ${project.client ? 'CLIENTE' : project.featured ? 'EM DESTAQUE' : 'PROJETO'}</span>
    ${screenshot(project)}<span class="expand-icon" aria-hidden="true">↗</span>
  </button>
  <div class="project-info"><div><span class="project-category">${escapeHtml(project.category)}</span><h3>${escapeHtml(project.title)}</h3>${!project.featured ? `<p>${escapeHtml(project.summary)}</p>${tags(project)}` : ''}</div>${project.featured ? `<div><p>${escapeHtml(project.summary)}</p>${tags(project)}</div>` : ''}</div><button class="detail-button" data-project="${project.id}" aria-label="Saiba mais sobre ${escapeHtml(project.title)}">Ver estudo de caso</button>
</article>`).join('');

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  let count = 0;
  document.querySelectorAll('.project').forEach(card => { const visible = button.dataset.filter === 'todos' || (button.dataset.filter === 'clientes' ? card.dataset.client === 'true' : card.dataset.category === button.dataset.filter); card.hidden = !visible; if (visible) count++; });
  document.getElementById('project-count').textContent = `${String(count).padStart(2, '0')} ${count === 1 ? 'PROJETO' : 'PROJETOS'}`;
}));

document.querySelectorAll('.client-links a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('[data-filter="clientes"]').click();
}));

const dialog = document.getElementById('project-dialog');
let lastTrigger;
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects.find(item => item.id === button.dataset.project);
  lastTrigger = button;
  document.getElementById('dialog-content').innerHTML = `${project.gallery ? screenshot(project) : `<img src="/assets/${project.image}" alt="${escapeHtml(project.alt)}">`}<h2 id="dialog-title">${escapeHtml(project.title)}</h2><div class="dialog-columns"><div><p>${escapeHtml(project.context)}</p><h3>Minha contribuição</h3><p>${escapeHtml(project.solution)}</p>${project.outcome ? `<h3>Entrega realizada</h3><p>${escapeHtml(project.outcome)}</p>` : ''}<p class="dialog-note">${escapeHtml(project.note)}</p></div><div><h3>O que o projeto reúne</h3><ul>${project.features.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>${tags(project)}<h3>Autoria</h3><p>${escapeHtml(project.authorship)}</p><div class="dialog-links">${project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join('')}</div></div></div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.getElementById('close-dialog').focus();
}));
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close', () => lastTrigger?.focus());
