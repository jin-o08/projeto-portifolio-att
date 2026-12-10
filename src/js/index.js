// Menu mobile: abre/fecha o menu de navegação em telas pequenas
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        menuToggle.setAttribute('aria-expanded', String(aberto));
    });

    // Fecha o menu ao clicar em um link
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Animação de entrada: revela elementos com .reveal quando entram na tela
const revelar = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observer.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    revelar.forEach(el => observer.observe(el));
} else {
    // Fallback: mostra tudo se o navegador não suportar IntersectionObserver
    revelar.forEach(el => el.classList.add('visivel'));
}

/* ===== Troca de idioma (PT / EN) ===== */
const textos = {
    pt: {
        'nav.inicio': 'Início',
        'nav.sobre': 'Sobre',
        'nav.projetos': 'Projetos',
        'nav.habilidades': 'Habilidades',
        'nav.contato': 'Contato',
        'home.ola': 'Olá, eu sou',
        'home.cargo': 'Estudante de TI · Desenvolvedor Web em formação',
        'home.bio': 'Apaixonado por tecnologia, desenvolvo projetos com Python, JavaScript, React e TypeScript, explorando aplica\u00e7\u00f5es web, APIs e experi\u00eancias interativas.',
        'badge.local': '📍 SC, Brasil',
        'badge.tea': '🧩 TEA nível 1',
        'badge.freela': '💜 Aberto a freelas',
        'sobre.titulo': 'Sobre mim',
        'sobre.p1': 'Me chamo <strong>Jin</strong> (Jefferson Jhonata Cruz de Oliveira), sou estudante de Tecnologia da Informação em Santa Catarina. Tenho <strong>TEA nível 1</strong> e encaro os desafios com lógica, foco e curiosidade — gosto de entender as coisas funcionando por baixo dos panos, não só usar.',
        'sobre.p2': 'Desenvolvo projetos com <strong>Python</strong>, <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, <strong>React</strong> e <strong>TypeScript</strong>. J\u00e1 criei aplica\u00e7\u00f5es que consomem APIs, p\u00e1ginas tem\u00e1ticas, um app de restaurante com React e uma experi\u00eancia 3D com TypeScript. Tamb\u00e9m estudo automa\u00e7\u00e3o e desenvolvimento web. No tempo livre, curto jogos, filmes, s\u00e9ries e animes.',
        'sobre.p3': 'Estou aberto a trabalhos freelas em desenvolvimento web e automa\u00e7\u00e3o.',
        'projetos.titulo': 'Meus projetos',
        'proj.pokemon': 'Catálogo interativo consumindo a PokéAPI com busca e exibição dinâmica.',
        'proj.xmen': 'Página temática com layout de cards e estilização customizada em CSS.',
        'proj.jurassic': 'Site tem\u00e1tico sobre dinossauros, desenvolvido com TypeScript e tecnologias web, com intera\u00e7\u00e3o em 3D para explorar o projeto.',
        'proj.sakura': 'App de restaurante japon\u00eas constru\u00eddo com React, com interface dividida em componentes para organizar a navega\u00e7\u00e3o e a experi\u00eancia do usu\u00e1rio.',
        'proj.tlou': 'Homenagem em página única com seções e efeitos visuais em CSS.',
        'proj.gta': 'Layout temático de jogo com grid e componentes estilizados.',
        'proj.fetch': 'Script JS que consome a API do GitHub para listar repositórios dinamicamente.',
        'proj.advice': 'Aplicativo que puxa conselhos aleatórios de uma API pública e exibe na tela.',
        'proj.clima': 'Aplicação web que consulta API de clima e mostra condições por cidade.',
        'proj.hod': 'Página de projeto acadêmico com estrutura semântica e estilo próprio.',
        'proj.elsword': 'Site interativo sobre as classes do personagem Elsword. Cards clicáveis que abrem as informações de cada classe via manipulação de DOM, com toggle de tema claro/escuro e layout responsivo. Projeto de estudo em HTML, CSS e JavaScript puro.',
        'proj.sigma': 'Loja de camisetas oversized com estampa Sigma nas costas. Projeto de loja com checkout e integração com API de pagamento por backend.',
        'proj.ver': 'Ver no GitHub',
        'habilidades.titulo': 'Habilidades',
        'hab.python': 'Python',
        'hab.html': 'HTML5',
        'hab.css': 'CSS3',
        'hab.js': 'JavaScript',
        'hab.git': 'Git & GitHub',
        'hab.jupyter': 'Jupyter',
        'hab.api': 'APIs REST',
        'hab.typescript': 'TypeScript',
        'hab.react': 'React',
        'contato.titulo': 'Vamos conversar?',
        'contato.texto': 'Abrigo freelas, colaborações e trocas de conhecimento. Me chama por onde for mais fácil.',
        'contato.whatsapp': 'WhatsApp',
        'contato.email': 'Email',
        'contato.linkedin': 'LinkedIn',
        'contato.github': 'GitHub',
        'contato.instagram': 'Instagram',
        'footer.feito': 'Feito por <strong>Jin</strong> 🧩 — 2026',
        'footer.tech': 'Tecnologias: HTML, CSS e JavaScript'
    },
    en: {
        'nav.inicio': 'Home',
        'nav.sobre': 'About',
        'nav.projetos': 'Projects',
        'nav.habilidades': 'Skills',
        'nav.contato': 'Contact',
        'home.ola': 'Hello, I am',
        'home.cargo': 'IT Student · Aspiring Web Developer',
        'home.bio': 'Passionate about technology, I build projects with Python, JavaScript, React and TypeScript, exploring web apps, APIs and interactive experiences.',
        'badge.local': '📍 SC, Brazil',
        'badge.tea': '🧩 Autism level 1',
        'badge.freela': '💜 Open to freelance',
        'sobre.titulo': 'About me',
        'sobre.p1': 'My name is <strong>Jin</strong> (Jefferson Jhonata Cruz de Oliveira), I am an Information Technology student in Santa Catarina. I have <strong>Autism level 1</strong> and face challenges with logic, focus and curiosity — I like to understand how things work under the hood, not just use them.',
        'sobre.p2': 'I build projects with <strong>Python</strong>, <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, <strong>React</strong> and <strong>TypeScript</strong>. I have created API-powered apps, themed pages, a restaurant app with React, and a 3D experience with TypeScript. I also study automation and web development. In my free time, I enjoy games, movies, series and anime.',
        'sobre.p3': 'I am open to freelance work in web development and automation.',
        'projetos.titulo': 'My projects',
        'proj.pokemon': 'Interactive catalog consuming the PokéAPI with dynamic search and display.',
        'proj.xmen': 'Themed page with card layout and custom CSS styling.',
        'proj.jurassic': 'A dinosaur-themed website built with TypeScript and web technologies, featuring interactive 3D exploration.',
        'proj.sakura': 'Japanese restaurant app built with React, using a component-based interface to organize navigation and the user experience.',
        'proj.tlou': 'Single-page tribute with sections and visual effects in CSS.',
        'proj.gta': 'Themed game layout with grid and styled components.',
        'proj.fetch': 'JS script that consumes the GitHub API to list repositories dynamically.',
        'proj.advice': 'App that pulls random advice from a public API and displays it on screen.',
        'proj.clima': 'Web app that queries a weather API and shows conditions by city.',
        'proj.hod': 'Academic project page with semantic structure and its own style.',
        'proj.elsword': 'Interactive site about the Elsword character classes. Clickable cards that open each class info via DOM manipulation, with light/dark theme toggle and responsive layout. Study project in plain HTML, CSS and JavaScript.',
        'proj.sigma': 'Oversized t-shirt store with Sigma print on the back. Store frontend with checkout architecture and payment API integration.',
        'proj.ver': 'View on GitHub',
        'habilidades.titulo': 'Skills',
        'hab.python': 'Python',
        'hab.html': 'HTML5',
        'hab.css': 'CSS3',
        'hab.js': 'JavaScript',
        'hab.git': 'Git & GitHub',
        'hab.jupyter': 'Jupyter',
        'hab.api': 'REST APIs',
        'hab.typescript': 'TypeScript',
        'hab.react': 'React',
        'contato.titulo': "Let's talk?",
        'contato.texto': 'I welcome freelance gigs, collaborations and knowledge exchange. Reach me wherever is easiest.',
        'contato.whatsapp': 'WhatsApp',
        'contato.email': 'Email',
        'contato.linkedin': 'LinkedIn',
        'contato.github': 'GitHub',
        'contato.instagram': 'Instagram',
        'footer.feito': 'Made by <strong>Jin</strong> 🧩 — 2026',
        'footer.tech': 'Stack: HTML, CSS and JavaScript'
    }
};

const botoesIdioma = document.querySelectorAll('.idioma-btn');
const CHAVE = 'portfolio-idioma';

function aplicarIdioma(lang) {
    const dict = textos[lang] || textos.pt;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const chave = el.getAttribute('data-i18n');
        if (dict[chave] !== undefined) {
            el.innerHTML = dict[chave];
        }
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    botoesIdioma.forEach(b => {
        const ativo = b.dataset.lang === lang;
        b.classList.toggle('ativo', ativo);
        b.setAttribute('aria-pressed', String(ativo));
    });
    try { localStorage.setItem(CHAVE, lang); } catch (e) {}
}

botoesIdioma.forEach(b => {
    b.addEventListener('click', () => aplicarIdioma(b.dataset.lang));
});

// Restaura a escolha salva (ou PT por padrão)
let langSalvo = 'pt';
try { langSalvo = localStorage.getItem(CHAVE) || 'pt'; } catch (e) {}
aplicarIdioma(langSalvo);
