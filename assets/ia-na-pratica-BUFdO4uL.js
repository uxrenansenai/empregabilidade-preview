var e=`<!doctype html>\r
<html lang="pt-BR">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>Trilha â€“ IA na Prática â€“ SCTEC</title>\r
<link rel="icon" href="favicon.svg" type="image/svg+xml">\r
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">\r
<link rel="stylesheet" href="sctec-site/css/trilhas-ia.css">\r
<link rel="stylesheet" href="sctec-site/css/style.css">\r
<link rel="stylesheet" href="sctec-site/css/bootstrap.min.css">\r
<link rel="stylesheet" href="sctec-site/css/main.css">\r
<link rel="stylesheet" href="sctec-site/css/portal-talentos.css">\r
<style id='wp-img-auto-sizes-contain-inline-css' type='text/css'>\r
img:is([sizes=auto i],[sizes^="auto," i]){contain-intrinsic-size:3000px 1500px}\r
/*# sourceURL=wp-img-auto-sizes-contain-inline-css */\r
</style>\r
<style id='classic-theme-styles-inline-css' type='text/css'>\r
/*! This file is auto-generated */\r
.wp-block-button__link{color:#fff;background-color:#32373c;border-radius:9999px;box-shadow:none;text-decoration:none;padding:calc(.667em + 2px) calc(1.333em + 2px);font-size:1.125em}.wp-block-file__button{background:#32373c;color:#fff;text-decoration:none}\r
/*# sourceURL=/wp-includes/css/classic-themes.min.css */\r
</style>\r
<style id='global-styles-inline-css' type='text/css'>\r
:root{--wp--preset--aspect-ratio--square: 1;--wp--preset--aspect-ratio--4-3: 4/3;--wp--preset--aspect-ratio--3-4: 3/4;--wp--preset--aspect-ratio--3-2: 3/2;--wp--preset--aspect-ratio--2-3: 2/3;--wp--preset--aspect-ratio--16-9: 16/9;--wp--preset--aspect-ratio--9-16: 9/16;--wp--preset--color--black: #000000;--wp--preset--color--cyan-bluish-gray: #abb8c3;--wp--preset--color--white: #ffffff;--wp--preset--color--pale-pink: #f78da7;--wp--preset--color--vivid-red: #cf2e2e;--wp--preset--color--luminous-vivid-orange: #ff6900;--wp--preset--color--luminous-vivid-amber: #fcb900;--wp--preset--color--light-green-cyan: #7bdcb5;--wp--preset--color--vivid-green-cyan: #00d084;--wp--preset--color--pale-cyan-blue: #8ed1fc;--wp--preset--color--vivid-cyan-blue: #0693e3;--wp--preset--color--vivid-purple: #9b51e0;--wp--preset--gradient--vivid-cyan-blue-to-vivid-purple: linear-gradient(135deg,rgb(6,147,227) 0%,rgb(155,81,224) 100%);--wp--preset--gradient--light-green-cyan-to-vivid-green-cyan: linear-gradient(135deg,rgb(122,220,180) 0%,rgb(0,208,130) 100%);--wp--preset--gradient--luminous-vivid-amber-to-luminous-vivid-orange: linear-gradient(135deg,rgb(252,185,0) 0%,rgb(255,105,0) 100%);--wp--preset--gradient--luminous-vivid-orange-to-vivid-red: linear-gradient(135deg,rgb(255,105,0) 0%,rgb(207,46,46) 100%);--wp--preset--gradient--very-light-gray-to-cyan-bluish-gray: linear-gradient(135deg,rgb(238,238,238) 0%,rgb(169,184,195) 100%);--wp--preset--gradient--cool-to-warm-spectrum: linear-gradient(135deg,rgb(74,234,220) 0%,rgb(151,120,209) 20%,rgb(207,42,186) 40%,rgb(238,44,130) 60%,rgb(251,105,98) 80%,rgb(254,248,76) 100%);--wp--preset--gradient--blush-light-purple: linear-gradient(135deg,rgb(255,206,236) 0%,rgb(152,150,240) 100%);--wp--preset--gradient--blush-bordeaux: linear-gradient(135deg,rgb(254,205,165) 0%,rgb(254,45,45) 50%,rgb(107,0,62) 100%);--wp--preset--gradient--luminous-dusk: linear-gradient(135deg,rgb(255,203,112) 0%,rgb(199,81,192) 50%,rgb(65,88,208) 100%);--wp--preset--gradient--pale-ocean: linear-gradient(135deg,rgb(255,245,203) 0%,rgb(182,227,212) 50%,rgb(51,167,181) 100%);--wp--preset--gradient--electric-grass: linear-gradient(135deg,rgb(202,248,128) 0%,rgb(113,206,126) 100%);--wp--preset--gradient--midnight: linear-gradient(135deg,rgb(2,3,129) 0%,rgb(40,116,252) 100%);--wp--preset--font-size--small: 13px;--wp--preset--font-size--medium: 20px;--wp--preset--font-size--large: 36px;--wp--preset--font-size--x-large: 42px;--wp--preset--spacing--20: 0.44rem;--wp--preset--spacing--30: 0.67rem;--wp--preset--spacing--40: 1rem;--wp--preset--spacing--50: 1.5rem;--wp--preset--spacing--60: 2.25rem;--wp--preset--spacing--70: 3.38rem;--wp--preset--spacing--80: 5.06rem;--wp--preset--shadow--natural: 6px 6px 9px rgba(0, 0, 0, 0.2);--wp--preset--shadow--deep: 12px 12px 50px rgba(0, 0, 0, 0.4);--wp--preset--shadow--sharp: 6px 6px 0px rgba(0, 0, 0, 0.2);--wp--preset--shadow--outlined: 6px 6px 0px -3px rgb(255, 255, 255), 6px 6px rgb(0, 0, 0);--wp--preset--shadow--crisp: 6px 6px 0px rgb(0, 0, 0);}:where(.is-layout-flex){gap: 0.5em;}:where(.is-layout-grid){gap: 0.5em;}body .is-layout-flex{display: flex;}.is-layout-flex{flex-wrap: wrap;align-items: center;}.is-layout-flex > :is(*, div){margin: 0;}body .is-layout-grid{display: grid;}.is-layout-grid > :is(*, div){margin: 0;}:where(.wp-block-columns.is-layout-flex){gap: 2em;}:where(.wp-block-columns.is-layout-grid){gap: 2em;}:where(.wp-block-post-template.is-layout-flex){gap: 1.25em;}:where(.wp-block-post-template.is-layout-grid){gap: 1.25em;}.has-black-color{color: var(--wp--preset--color--black) !important;}.has-cyan-bluish-gray-color{color: var(--wp--preset--color--cyan-bluish-gray) !important;}.has-white-color{color: var(--wp--preset--color--white) !important;}.has-pale-pink-color{color: var(--wp--preset--color--pale-pink) !important;}.has-vivid-red-color{color: var(--wp--preset--color--vivid-red) !important;}.has-luminous-vivid-orange-color{color: var(--wp--preset--color--luminous-vivid-orange) !important;}.has-luminous-vivid-amber-color{color: var(--wp--preset--color--luminous-vivid-amber) !important;}.has-light-green-cyan-color{color: var(--wp--preset--color--light-green-cyan) !important;}.has-vivid-green-cyan-color{color: var(--wp--preset--color--vivid-green-cyan) !important;}.has-pale-cyan-blue-color{color: var(--wp--preset--color--pale-cyan-blue) !important;}.has-vivid-cyan-blue-color{color: var(--wp--preset--color--vivid-cyan-blue) !important;}.has-vivid-purple-color{color: var(--wp--preset--color--vivid-purple) !important;}.has-black-background-color{background-color: var(--wp--preset--color--black) !important;}.has-cyan-bluish-gray-background-color{background-color: var(--wp--preset--color--cyan-bluish-gray) !important;}.has-white-background-color{background-color: var(--wp--preset--color--white) !important;}.has-pale-pink-background-color{background-color: var(--wp--preset--color--pale-pink) !important;}.has-vivid-red-background-color{background-color: var(--wp--preset--color--vivid-red) !important;}.has-luminous-vivid-orange-background-color{background-color: var(--wp--preset--color--luminous-vivid-orange) !important;}.has-luminous-vivid-amber-background-color{background-color: var(--wp--preset--color--luminous-vivid-amber) !important;}.has-light-green-cyan-background-color{background-color: var(--wp--preset--color--light-green-cyan) !important;}.has-vivid-green-cyan-background-color{background-color: var(--wp--preset--color--vivid-green-cyan) !important;}.has-pale-cyan-blue-background-color{background-color: var(--wp--preset--color--pale-cyan-blue) !important;}.has-vivid-cyan-blue-background-color{background-color: var(--wp--preset--color--vivid-cyan-blue) !important;}.has-vivid-purple-background-color{background-color: var(--wp--preset--color--vivid-purple) !important;}.has-black-border-color{border-color: var(--wp--preset--color--black) !important;}.has-cyan-bluish-gray-border-color{border-color: var(--wp--preset--color--cyan-bluish-gray) !important;}.has-white-border-color{border-color: var(--wp--preset--color--white) !important;}.has-pale-pink-border-color{border-color: var(--wp--preset--color--pale-pink) !important;}.has-vivid-red-border-color{border-color: var(--wp--preset--color--vivid-red) !important;}.has-luminous-vivid-orange-border-color{border-color: var(--wp--preset--color--luminous-vivid-orange) !important;}.has-luminous-vivid-amber-border-color{border-color: var(--wp--preset--color--luminous-vivid-amber) !important;}.has-light-green-cyan-border-color{border-color: var(--wp--preset--color--light-green-cyan) !important;}.has-vivid-green-cyan-border-color{border-color: var(--wp--preset--color--vivid-green-cyan) !important;}.has-pale-cyan-blue-border-color{border-color: var(--wp--preset--color--pale-cyan-blue) !important;}.has-vivid-cyan-blue-border-color{border-color: var(--wp--preset--color--vivid-cyan-blue) !important;}.has-vivid-purple-border-color{border-color: var(--wp--preset--color--vivid-purple) !important;}.has-vivid-cyan-blue-to-vivid-purple-gradient-background{background: var(--wp--preset--gradient--vivid-cyan-blue-to-vivid-purple) !important;}.has-light-green-cyan-to-vivid-green-cyan-gradient-background{background: var(--wp--preset--gradient--light-green-cyan-to-vivid-green-cyan) !important;}.has-luminous-vivid-amber-to-luminous-vivid-orange-gradient-background{background: var(--wp--preset--gradient--luminous-vivid-amber-to-luminous-vivid-orange) !important;}.has-luminous-vivid-orange-to-vivid-red-gradient-background{background: var(--wp--preset--gradient--luminous-vivid-orange-to-vivid-red) !important;}.has-very-light-gray-to-cyan-bluish-gray-gradient-background{background: var(--wp--preset--gradient--very-light-gray-to-cyan-bluish-gray) !important;}.has-cool-to-warm-spectrum-gradient-background{background: var(--wp--preset--gradient--cool-to-warm-spectrum) !important;}.has-blush-light-purple-gradient-background{background: var(--wp--preset--gradient--blush-light-purple) !important;}.has-blush-bordeaux-gradient-background{background: var(--wp--preset--gradient--blush-bordeaux) !important;}.has-luminous-dusk-gradient-background{background: var(--wp--preset--gradient--luminous-dusk) !important;}.has-pale-ocean-gradient-background{background: var(--wp--preset--gradient--pale-ocean) !important;}.has-electric-grass-gradient-background{background: var(--wp--preset--gradient--electric-grass) !important;}.has-midnight-gradient-background{background: var(--wp--preset--gradient--midnight) !important;}.has-small-font-size{font-size: var(--wp--preset--font-size--small) !important;}.has-medium-font-size{font-size: var(--wp--preset--font-size--medium) !important;}.has-large-font-size{font-size: var(--wp--preset--font-size--large) !important;}.has-x-large-font-size{font-size: var(--wp--preset--font-size--x-large) !important;}\r
/*# sourceURL=global-styles-inline-css */\r
</style>\r
</head>\r
<body class="wp-singular page-template page-template-trilha-ia-na-pratica page-template-trilha-ia-na-pratica-php page page-id-35">\r
<section id="header-governo">\r
    <div class="container">\r
        <a href="https://sc.gov.br/" class="logo-governo" target="_blank" rel="noopener noreferrer">\r
            <h1 class="titulo-governo">sc.gov.br</h1>\r
        </a>\r
        <div class="secretaria-governo">\r
            <img src="sctec-site/img/header/bandeira-sc.svg" width="32" height="24" class="d-none d-md-block" alt="Bandeira SC">\r
            <a href="https://www.scti.sc.gov.br/" class="logo-governo" target="_blank" rel="noopener noreferrer" aria-label="Secretaria de Estado da Ciência, Tecnologia e Inovação">\r
                <p class="secretaria-nome d-none d-md-block">Secretaria de Estado da Ciência, Tecnologia e Inovação</p>\r
            </a>\r
            <button type="button" class="links-governo-btn" data-bs-toggle="modal" data-bs-target="#linksGovernoModal">\r
                <img src="sctec-site/img/icons/more_vert.svg" alt="Mais">\r
            </button>\r
        </div>\r
    </div>\r
</section><header class="topo">\r
    <nav class="navbar d-lg-none" aria-labelledby="navbarToggleExternalContent">\r
        <div class="container-fluid">\r
            <a href="#/inicio" class="logo-text-link">\r
                <img src="sctec-site/img/sctec-logo.svg" alt="SCTec" class="img-fluid logo-header-mobile" width="179" height="48">\r
            </a>\r
\r
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">\r
                <i class="fa fa-bars"></i>\r
            </button>\r
        </div>\r
    </nav>\r
\r
    <div class="collapse navbar-collapse" id="navbarNavDropdown">\r
        <ul id="menu-menu-1" class="nav-links"><li id="menu-item-303" class="menu-item menu-item-type-custom menu-item-object-custom menu-item-home menu-item-303"><a href="#/inicio">Sobre</a></li>\r
<li id="menu-item-313" class="menu-item menu-item-type-custom menu-item-object-custom menu-item-313"><a href="#/carreira-tech">Carreira Tech</a></li>\r
<li id="menu-item-311" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-311"><a href="#/ia-para-devs">IA para DEVs</a></li>\r
<li id="menu-item-310" class="menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-35 current_page_item menu-item-310"><a href="#/ia-na-pratica" aria-current="page">IA na Prática</a></li>\r
<li id="menu-item-91320" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-91320"><a href="#/editais-e-resultados">Editais e Resultados</a></li>\r
<li id="menu-item-305" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-305"><a href="#/duvidas">Dúvidas</a></li>\r
<li id="menu-item-1894550500" class="menu-item-para-empresas menu-item-1894550500"><a href="#/empresas">Empregabilidade</a></li>\r
</ul>        <span class="portal-talentos portal-talentos--menu is-soon" aria-disabled="true"><span>Banco de Talentos</span><span class="pe-badge">Em breve</span></span>        <a href="#/inicio" class="matricula-btn menu-mobile">\r
            Conhecer as trilhas\r
        </a>\r
    </div>\r
\r
    <div class="container container-header d-none d-lg-flex px-lg-3">\r
        <div class="logo">\r
            <a href="#/inicio" class="logo-text-link">\r
                <img src="sctec-site/img/sctec-logo.svg" alt="Logo SCTEC" width="179" height="48">\r
            </a>\r
        </div>\r
\r
        <div class="options d-flex">\r
            <nav class="menu-principal d-flex" aria-label="menu">\r
                <ul id="menu-menu-2" class="nav-links"><li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-home menu-item-303"><a href="#/inicio">Sobre</a></li>\r
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-313"><a href="#/carreira-tech">Carreira Tech</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-311"><a href="#/ia-para-devs">IA para DEVs</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-35 current_page_item menu-item-310"><a href="#/ia-na-pratica" aria-current="page">IA na Prática</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-91320"><a href="#/editais-e-resultados">Editais e Resultados</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-305"><a href="#/duvidas">Dúvidas</a></li>\r
<li class="menu-item-para-empresas menu-item-1894550500"><a href="#/empresas">Empregabilidade</a></li>\r
</ul>            </nav>\r
\r
            <span class="portal-talentos portal-talentos--header is-soon" aria-disabled="true"><span>Banco de Talentos</span><span class="pe-badge">Em breve</span></span>\r
            <a href="#/inicio" class="matricula-btn">\r
                Conhecer as trilhas\r
            </a>\r
        </div>\r
    </div>\r
\r
    \r
</header>\r
<main>\r
<section class="inicio-section">\r
    <div class="inicio-div">\r
        <div class="apresentacao-wrapper">\r
            <div class="bg-top"></div>\r
            <div class="apresentacao-div">\r
                <div class="top-group">\r
                    <div class="titulo-div">\r
                        <h1 class="titulo">IA na Prática</h1>\r
                                                    <span class="carga-horaria">54h</span>\r
                                            </div>\r
\r
                                            <div class="tags-div">\r
                            <ul class="tags">\r
                                                                    <li class="tag">Trilha gratuita</li>\r
                                                                    <li class="tag">EaD no seu tempo</li>\r
                                                                    <li class="tag">Certificado SENAI</li>\r
                                                            </ul>\r
                        </div>\r
                                    </div>\r
\r
                <p class="descricao">Conteúdo estruturado para aprendizagem de inteligência artificial, do nível introdutório ao aplicado, com foco em uso prático.</p>\r
\r
                <div class="btn-container d-block d-md-flex gap-4">\r
                    \r
                        <a href="https://cursos.sesisenai.org.br/checkout/41852?bid=ALJQQVB"\r
       class="matricula-btn"\r
       target="_blank"\r
       rel="noopener noreferrer"\r
    >Matricule-se</a>\r
                </div>\r
\r
            </div>\r
            <div class="bg-bottom"></div>\r
        </div>\r
\r
                        <div class="video-div card-video position-relative">\r
            <span class="btn-play"></span>\r
            <img src="https://img.youtube.com/vi/gx3r4poKbqU/hqdefault.jpg" alt="Prévia do vídeo da trilha IA na Prática" loading="lazy">\r
\r
            <iframe\r
                data-src="https://www.youtube.com/embed/gx3r4poKbqU"\r
                allowfullscreen\r
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"\r
                title="IA na Prática — vídeo"\r
                loading="lazy"\r
                style="display: none"\r
            ></iframe>\r
        </div>\r
            </div>\r
</section>\r
\r
<section class="courses-overview" aria-labelledby="courses-overview-titulo">\r
    <div class="courses-overview__header">\r
        <h2 class="courses-overview__titulo" id="courses-overview-titulo">\r
            4 Cursos + 4 Aulas bônus        </h2>\r
                    <p class="courses-overview__subtitulo">Conteúdo gratuito</p>\r
            </div>\r
\r
    <div class="courses-overview__grid">\r
                    <article class="courses-overview__card">\r
                <div class="courses-overview__card-header">\r
                    <div class="courses-overview__card-number">\r
                        <span>1</span>\r
                    </div>\r
                                            <span class="courses-overview__card-badge">Etapa obrigatória</span>\r
                                    </div>\r
\r
                <div class="courses-overview__card-body">\r
                    <span class="courses-overview__card-label">Etapa Despertar</span>\r
                    <div class="courses-overview__card-title-row">\r
                        <h3 class="courses-overview__card-title">Fundamentos da Inteligência Artificial</h3>\r
                        <span class="courses-overview__card-duration">8h</span>\r
                    </div>\r
                </div>\r
\r
                <p class="courses-overview__card-desc">Conceitos essenciais de Inteligência Artificial e preparação para aplicações de maneira eficaz.</p>\r
\r
                <div class="courses-overview__card-footer">\r
                    <a href="#oque-aprender-despertar" class="courses-overview__card-link" data-target-card="despertar" data-target-tab="1">\r
                        Confira o conteúdo\r
                        <img src="sctec-site/img/trilhas/ia-na-pratica/icons/arrow-forward.svg" width="24" height="24" alt="" aria-hidden="true">\r
                    </a>\r
                </div>\r
            </article>\r
                    <article class="courses-overview__card">\r
                <div class="courses-overview__card-header">\r
                    <div class="courses-overview__card-number">\r
                        <span>2</span>\r
                    </div>\r
                                    </div>\r
\r
                <div class="courses-overview__card-body">\r
                    <span class="courses-overview__card-label">Etapa Primeiros Passos</span>\r
                    <div class="courses-overview__card-title-row">\r
                        <h3 class="courses-overview__card-title">Criação de Prompts</h3>\r
                        <span class="courses-overview__card-duration">15h</span>\r
                    </div>\r
                </div>\r
\r
                <p class="courses-overview__card-desc">Comunicação eficaz com modelos de IA através de prompts eficazes estruturados e estratégicos.</p>\r
\r
                <div class="courses-overview__card-footer">\r
                    <a href="#oque-aprender-profissionalizar" class="courses-overview__card-link" data-target-card="profissionalizar" data-target-tab="1">\r
                        Confira o conteúdo\r
                        <img src="sctec-site/img/trilhas/ia-na-pratica/icons/arrow-forward.svg" width="24" height="24" alt="" aria-hidden="true">\r
                    </a>\r
                </div>\r
            </article>\r
                    <article class="courses-overview__card">\r
                <div class="courses-overview__card-header">\r
                    <div class="courses-overview__card-number">\r
                        <span>3</span>\r
                    </div>\r
                                    </div>\r
\r
                <div class="courses-overview__card-body">\r
                    <span class="courses-overview__card-label">Etapa Primeiros Passos</span>\r
                    <div class="courses-overview__card-title-row">\r
                        <h3 class="courses-overview__card-title">Ferramentas de IA</h3>\r
                        <span class="courses-overview__card-duration">15h</span>\r
                    </div>\r
                </div>\r
\r
                <p class="courses-overview__card-desc">Demonstração das principais ferramentas de IA disponíveis no mercado aplicadas à produtividade no dia a dia</p>\r
\r
                <div class="courses-overview__card-footer">\r
                    <a href="#oque-aprender-profissionalizar" class="courses-overview__card-link" data-target-card="profissionalizar" data-target-tab="2">\r
                        Confira o conteúdo\r
                        <img src="sctec-site/img/trilhas/ia-na-pratica/icons/arrow-forward.svg" width="24" height="24" alt="" aria-hidden="true">\r
                    </a>\r
                </div>\r
            </article>\r
                    <article class="courses-overview__card">\r
                <div class="courses-overview__card-header">\r
                    <div class="courses-overview__card-number">\r
                        <span>4</span>\r
                    </div>\r
                                    </div>\r
\r
                <div class="courses-overview__card-body">\r
                    <span class="courses-overview__card-label">Etapa Primeiros Passos</span>\r
                    <div class="courses-overview__card-title-row">\r
                        <h3 class="courses-overview__card-title">Uso Ético de IA</h3>\r
                        <span class="courses-overview__card-duration">8h</span>\r
                    </div>\r
                </div>\r
\r
                <p class="courses-overview__card-desc">Implicações éticas do uso de IA e como utilizá-la de forma responsável e consciente.</p>\r
\r
                <div class="courses-overview__card-footer">\r
                    <a href="#oque-aprender-profissionalizar" class="courses-overview__card-link" data-target-card="profissionalizar" data-target-tab="3">\r
                        Confira o conteúdo\r
                        <img src="sctec-site/img/trilhas/ia-na-pratica/icons/arrow-forward.svg" width="24" height="24" alt="" aria-hidden="true">\r
                    </a>\r
                </div>\r
            </article>\r
        \r
        <div class="courses-overview__fab" aria-hidden="true">\r
            <img src="sctec-site/img/trilhas/ia-na-pratica/icons/add.svg" width="28" height="28" alt="" aria-hidden="true">\r
        </div>\r
\r
        <article class="courses-overview__bonus-card">\r
            <div class="courses-overview__bonus-header">\r
                <span class="courses-overview__card-label">Etapa Aperfeiçoar</span>\r
                <div class="courses-overview__bonus-title-row">\r
                    <h3 class="courses-overview__bonus-title">Aulas bônus:</h3>\r
                    <a href="#oque-aprender-aperfeicoar" class="courses-overview__card-link" data-target-card="aperfeicoar" data-target-tab="1">\r
                        Confira o conteúdo\r
                        <img src="sctec-site/img/trilhas/ia-na-pratica/icons/arrow-forward.svg" width="24" height="24" alt="" aria-hidden="true">\r
                    </a>\r
                </div>\r
            </div>\r
            <div class="courses-overview__bonus-grid">\r
                                    <div class="courses-overview__bonus-item">\r
                        <div class="courses-overview__bonus-icon">\r
                            <img src="sctec-site/img/trilhas/ia-na-pratica/icons/menu-book.svg" width="24" height="24" alt="" aria-hidden="true">\r
                        </div>\r
                        <div class="courses-overview__bonus-info">\r
                            <span class="courses-overview__bonus-item-title">IA para Educação</span>\r
                            <span class="courses-overview__bonus-item-duration">2h</span>\r
                        </div>\r
                    </div>\r
                                    <div class="courses-overview__bonus-item">\r
                        <div class="courses-overview__bonus-icon">\r
                            <img src="sctec-site/img/trilhas/ia-na-pratica/icons/person-search.svg" width="24" height="24" alt="" aria-hidden="true">\r
                        </div>\r
                        <div class="courses-overview__bonus-info">\r
                            <span class="courses-overview__bonus-item-title">IA para Recursos Humanos</span>\r
                            <span class="courses-overview__bonus-item-duration">2h</span>\r
                        </div>\r
                    </div>\r
                                    <div class="courses-overview__bonus-item">\r
                        <div class="courses-overview__bonus-icon">\r
                            <img src="sctec-site/img/trilhas/ia-na-pratica/icons/campaign.svg" width="24" height="24" alt="" aria-hidden="true">\r
                        </div>\r
                        <div class="courses-overview__bonus-info">\r
                            <span class="courses-overview__bonus-item-title">IA para Marketing</span>\r
                            <span class="courses-overview__bonus-item-duration">2h</span>\r
                        </div>\r
                    </div>\r
                                    <div class="courses-overview__bonus-item">\r
                        <div class="courses-overview__bonus-icon">\r
                            <img src="sctec-site/img/trilhas/ia-na-pratica/icons/handshake.svg" width="24" height="24" alt="" aria-hidden="true">\r
                        </div>\r
                        <div class="courses-overview__bonus-info">\r
                            <span class="courses-overview__bonus-item-title">IA para Vendas</span>\r
                            <span class="courses-overview__bonus-item-duration">2h</span>\r
                        </div>\r
                    </div>\r
                            </div>\r
        </article>\r
    </div>\r
</section>\r
\r
\r
\r
<section class="ia-para-quem-section">\r
    <div class="missao-div">\r
        <div class="titulo-div-mobile">\r
            <h2 class="titulo">Para quem é a trilha?</h2>\r
        </div>\r
        <div class="personas-wrapper">\r
            <div class="fundo-colorido fundo-colorido-ia-na-pratica"></div>\r
            <div class="personas">\r
                <img src="sctec-site/img/trilhas/ia-na-pratica/mulher.svg" class="persona persona-ia-na-pratica" alt="Persona representando público-alvo feminino" width="246" height="246" loading="lazy">\r
                <img src="sctec-site/img/trilhas/ia-na-pratica/homem.svg" class="persona persona-ia-na-pratica" alt="Persona representando público-alvo masculino" width="246" height="246" loading="lazy">\r
            </div>\r
        </div>\r
\r
        <div class="texto-div">\r
            <div class="titulo-div-desktop">\r
                <h2 class="titulo">Para quem é a trilha?</h2>\r
            </div>\r
                                            <div class="texto texto--checklist">\r
                                            <p class="para-quem-subtitulo">Exclusiva para moradores de Santa Catarina, a partir de 14 anos, é perfeita para:</p>\r
                                        <ul class="para-quem-checklist" role="list">\r
                                                    <li class="para-quem-checklist__item">\r
                                <span class="para-quem-checklist__icon" aria-hidden="true">\r
                                    <span class="para-quem-checklist__check">&#10003;</span>\r
                                </span>\r
                                <span class="para-quem-checklist__text">Trabalhadores de áreas diversas que querem ganhar mais tempo e produtividade</span>\r
                            </li>\r
                                                    <li class="para-quem-checklist__item">\r
                                <span class="para-quem-checklist__icon" aria-hidden="true">\r
                                    <span class="para-quem-checklist__check">&#10003;</span>\r
                                </span>\r
                                <span class="para-quem-checklist__text">Profissionais em transição ou recolocação profissional</span>\r
                            </li>\r
                                                    <li class="para-quem-checklist__item">\r
                                <span class="para-quem-checklist__icon" aria-hidden="true">\r
                                    <span class="para-quem-checklist__check">&#10003;</span>\r
                                </span>\r
                                <span class="para-quem-checklist__text">Estudantes</span>\r
                            </li>\r
                                                    <li class="para-quem-checklist__item">\r
                                <span class="para-quem-checklist__icon" aria-hidden="true">\r
                                    <span class="para-quem-checklist__check">&#10003;</span>\r
                                </span>\r
                                <span class="para-quem-checklist__text">Empreendedores</span>\r
                            </li>\r
                                                    <li class="para-quem-checklist__item">\r
                                <span class="para-quem-checklist__icon" aria-hidden="true">\r
                                    <span class="para-quem-checklist__check">&#10003;</span>\r
                                </span>\r
                                <span class="para-quem-checklist__text">Qualquer pessoa interessada em se atualizar com habilidades essenciais</span>\r
                            </li>\r
                                            </ul>\r
                </div>\r
                    </div>\r
\r
    </div>\r
</section>\r
\r
<section class="oque-vai-aprender" id="o-que-voce-vai-aprender" aria-labelledby="oque-vai-aprender-titulo">\r
    <h2 class="oque-vai-aprender__titulo" id="oque-vai-aprender-titulo">O que você vai aprender</h2>\r
\r
    <div class="oque-vai-aprender__cards">\r
\r
                <article class="oque-vai-aprender__card">\r
            <div class="oque-vai-aprender__card-header">\r
                <div class="oque-vai-aprender__card-heading">\r
                    <span class="oque-vai-aprender__stage">Despertar</span>\r
                    <h3 class="oque-vai-aprender__card-title" id="oque-aprender-despertar">Curso introdutório</h3>\r
                </div>\r
                                    <span class="oque-vai-aprender__badge">Etapa obrigatória</span>\r
                            </div>\r
\r
            <div class="oque-vai-aprender__card-content">\r
                                <div class="oque-vai-aprender__tabs-row">\r
                \r
                    <div class="oque-vai-aprender__tabs" role="tablist" aria-label="Curso introdutório">\r
                                                    <button\r
                                class="oque-vai-aprender__tab oque-vai-aprender__tab--active"\r
                                role="tab"\r
                                aria-selected="true"\r
                                aria-controls="despertar-panel-1"\r
                                id="despertar-tab-1"\r
                                tabindex="0"\r
                                data-card="despertar"\r
                                data-tab="1"\r
                            >Fundamentos da Inteligência Artificial</button>\r
                                            </div>\r
\r
                                        <div class="oque-vai-aprender__alert" role="note">\r
                        <img src="sctec-site/img/icons/warning-circle.svg" width="24" height="24" alt="" aria-hidden="true">\r
                        <p>Para avançar aos seguintes cursos, a etapa de Fundamentos da Inteligência artificial precisa ser concluída.</p>\r
                    </div>\r
                </div>\r
                \r
                                <div\r
                    class="oque-vai-aprender__panel oque-vai-aprender__panel--active"\r
                    role="tabpanel"\r
                    id="despertar-panel-1"\r
                    aria-labelledby="despertar-tab-1"\r
                                    >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            8h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                    <p class="oque-vai-aprender__description">Compreenda os conceitos essenciais de Inteligência Artificial e prepare-se para aplicar essa tecnologia de maneira eficaz.</p>\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Conceitos e definição de Inteligência Artificial</li>\r
                                                            <li>História e evolução da IA</li>\r
                                                            <li>Tipos e modelos de IA</li>\r
                                                            <li>IA aplicada ao contexto educacional moderno</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                            </div>\r
        </article>\r
                <article class="oque-vai-aprender__card">\r
            <div class="oque-vai-aprender__card-header">\r
                <div class="oque-vai-aprender__card-heading">\r
                    <span class="oque-vai-aprender__stage">Primeiros passos</span>\r
                    <h3 class="oque-vai-aprender__card-title" id="oque-aprender-profissionalizar">Cursos oferecidos</h3>\r
                </div>\r
                            </div>\r
\r
            <div class="oque-vai-aprender__card-content">\r
                \r
                    <div class="oque-vai-aprender__tabs" role="tablist" aria-label="Cursos oferecidos">\r
                                                    <button\r
                                class="oque-vai-aprender__tab oque-vai-aprender__tab--active"\r
                                role="tab"\r
                                aria-selected="true"\r
                                aria-controls="profissionalizar-panel-1"\r
                                id="profissionalizar-tab-1"\r
                                tabindex="0"\r
                                data-card="profissionalizar"\r
                                data-tab="1"\r
                            >Criação de Prompts</button>\r
                                                    <button\r
                                class="oque-vai-aprender__tab"\r
                                role="tab"\r
                                aria-selected="false"\r
                                aria-controls="profissionalizar-panel-2"\r
                                id="profissionalizar-tab-2"\r
                                tabindex="-1"\r
                                data-card="profissionalizar"\r
                                data-tab="2"\r
                            >Ferramentas de IA</button>\r
                                                    <button\r
                                class="oque-vai-aprender__tab"\r
                                role="tab"\r
                                aria-selected="false"\r
                                aria-controls="profissionalizar-panel-3"\r
                                id="profissionalizar-tab-3"\r
                                tabindex="-1"\r
                                data-card="profissionalizar"\r
                                data-tab="3"\r
                            >Uso Ético de IA</button>\r
                                            </div>\r
\r
                    \r
                                <div\r
                    class="oque-vai-aprender__panel oque-vai-aprender__panel--active"\r
                    role="tabpanel"\r
                    id="profissionalizar-panel-1"\r
                    aria-labelledby="profissionalizar-tab-1"\r
                                    >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            15h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                    <p class="oque-vai-aprender__description">Aprenda a utilizar o ChatGPT (e outros) como uma ferramenta de inspiração e apoio na resolução de problemas.</p>\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Definição da IA generativa</li>\r
                                                            <li>Como treinar a IA generativa</li>\r
                                                            <li>Como utilizar o ChatGPT</li>\r
                                                            <li>Como utilizar o Gemini</li>\r
                                                            <li>O que são e tipos de prompts</li>\r
                                                            <li>Como escrever prompts</li>\r
                                                            <li>O que são safeguards</li>\r
                                                            <li>Exemplos de prompts</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                                <div\r
                    class="oque-vai-aprender__panel"\r
                    role="tabpanel"\r
                    id="profissionalizar-panel-2"\r
                    aria-labelledby="profissionalizar-tab-2"\r
                    hidden                >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            15h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                    <p class="oque-vai-aprender__description">Conheça as principais ferramentas de IA disponíveis no mercado e aprenda a aplicá-las para aumentar sua produtividade no dia a dia.</p>\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Panorama das ferramentas de IA</li>\r
                                                            <li>Ferramentas para produtividade</li>\r
                                                            <li>Ferramentas para criação de conteúdo</li>\r
                                                            <li>Ferramentas para análise de dados</li>\r
                                                            <li>Integração de ferramentas no fluxo de trabalho</li>\r
                                                            <li>Boas práticas de uso</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                                <div\r
                    class="oque-vai-aprender__panel"\r
                    role="tabpanel"\r
                    id="profissionalizar-panel-3"\r
                    aria-labelledby="profissionalizar-tab-3"\r
                    hidden                >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            8h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                    <p class="oque-vai-aprender__description">Entenda as implicações éticas do uso de IA e aprenda a utilizá-la de forma responsável e consciente.</p>\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Princípios éticos em IA</li>\r
                                                            <li>Vieses e discriminação algorítmica</li>\r
                                                            <li>Privacidade e proteção de dados</li>\r
                                                            <li>Responsabilidade no uso de IA</li>\r
                                                            <li>Regulamentação e governança</li>\r
                                                            <li>Impactos sociais da IA</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                            </div>\r
        </article>\r
                <article class="oque-vai-aprender__card">\r
            <div class="oque-vai-aprender__card-header">\r
                <div class="oque-vai-aprender__card-heading">\r
                    <span class="oque-vai-aprender__stage">Aperfeiçoar</span>\r
                    <h3 class="oque-vai-aprender__card-title" id="oque-aprender-aperfeicoar">Aulas bônus</h3>\r
                </div>\r
                            </div>\r
\r
            <div class="oque-vai-aprender__card-content">\r
                \r
                    <div class="oque-vai-aprender__tabs" role="tablist" aria-label="Aulas bônus">\r
                                                    <button\r
                                class="oque-vai-aprender__tab oque-vai-aprender__tab--active"\r
                                role="tab"\r
                                aria-selected="true"\r
                                aria-controls="aperfeicoar-panel-1"\r
                                id="aperfeicoar-tab-1"\r
                                tabindex="0"\r
                                data-card="aperfeicoar"\r
                                data-tab="1"\r
                            >Educação</button>\r
                                                    <button\r
                                class="oque-vai-aprender__tab"\r
                                role="tab"\r
                                aria-selected="false"\r
                                aria-controls="aperfeicoar-panel-2"\r
                                id="aperfeicoar-tab-2"\r
                                tabindex="-1"\r
                                data-card="aperfeicoar"\r
                                data-tab="2"\r
                            >Vendas</button>\r
                                                    <button\r
                                class="oque-vai-aprender__tab"\r
                                role="tab"\r
                                aria-selected="false"\r
                                aria-controls="aperfeicoar-panel-3"\r
                                id="aperfeicoar-tab-3"\r
                                tabindex="-1"\r
                                data-card="aperfeicoar"\r
                                data-tab="3"\r
                            >Marketing</button>\r
                                                    <button\r
                                class="oque-vai-aprender__tab"\r
                                role="tab"\r
                                aria-selected="false"\r
                                aria-controls="aperfeicoar-panel-4"\r
                                id="aperfeicoar-tab-4"\r
                                tabindex="-1"\r
                                data-card="aperfeicoar"\r
                                data-tab="4"\r
                            >Recursos Humanos</button>\r
                                            </div>\r
\r
                    \r
                                <div\r
                    class="oque-vai-aprender__panel oque-vai-aprender__panel--active"\r
                    role="tabpanel"\r
                    id="aperfeicoar-panel-1"\r
                    aria-labelledby="aperfeicoar-tab-1"\r
                                    >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            2h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Onde encontrar a ferramenta ideal para sua necessidade.</li>\r
                                                            <li>O que levar em consideração na escolha da ferramenta.</li>\r
                                                            <li>Modelos de prompts para educação.</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                                <div\r
                    class="oque-vai-aprender__panel"\r
                    role="tabpanel"\r
                    id="aperfeicoar-panel-2"\r
                    aria-labelledby="aperfeicoar-tab-2"\r
                    hidden                >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            2h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Onde encontrar a ferramenta ideal para sua necessidade.</li>\r
                                                            <li>O que levar em consideração na escolha da ferramenta.</li>\r
                                                            <li>Modelos de prompts para vendas.</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                                <div\r
                    class="oque-vai-aprender__panel"\r
                    role="tabpanel"\r
                    id="aperfeicoar-panel-3"\r
                    aria-labelledby="aperfeicoar-tab-3"\r
                    hidden                >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            2h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Onde encontrar a ferramenta ideal para sua necessidade.</li>\r
                                                            <li>O que levar em consideração na escolha da ferramenta.</li>\r
                                                            <li>Modelos de prompts para marketing.</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                                <div\r
                    class="oque-vai-aprender__panel"\r
                    role="tabpanel"\r
                    id="aperfeicoar-panel-4"\r
                    aria-labelledby="aperfeicoar-tab-4"\r
                    hidden                >\r
                    <div class="oque-vai-aprender__info">\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/timer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            2h de duração                        </p>\r
                        <p class="oque-vai-aprender__info-item">\r
                            <img src="sctec-site/img/icons/computer.svg" width="32" height="32" alt="" aria-hidden="true">\r
                            100% EaD e assíncrona (você faz o seu horário)                        </p>\r
                    </div>\r
                    <div class="oque-vai-aprender__details">\r
                                                <p class="oque-vai-aprender__contents-label">Conteúdos:</p>\r
                        <ul class="oque-vai-aprender__contents-list">\r
                                                            <li>Onde encontrar a ferramenta ideal para sua necessidade.</li>\r
                                                            <li>O que levar em consideração na escolha da ferramenta.</li>\r
                                                            <li>Modelos de prompts para recursos humanos.</li>\r
                                                    </ul>\r
                    </div>\r
                </div>\r
                            </div>\r
        </article>\r
        \r
    </div>\r
</section>\r
\r
\r
\r
<section class="trilha-cta" style="background-image: url("sctec-site/uploads/2025/10/bg-cta.png")">\r
    <div class="row">\r
        <div class="col-12 texto">\r
            <div class="titulo-div">\r
                <h2 class="titulo ">Capacitação em<br> Inteligência Artificial</h2>\r
                                    <img src="sctec-site/uploads/2025/10/Rectangle.png" alt="" aria-hidden="true">\r
                            </div>\r
                            <p class="subtitulo-cta">Conteúdo introdutório e aplicado, disponível gratuitamente</p>\r
                                    <div class="position-relative ctn-botao-matricula">\r
                    <a href="https://cursos.sesisenai.org.br/checkout/41852?bid=ALJQQVB"\r
       class="matricula-btn btn-vermelho-grande"\r
       target="_blank"\r
       rel="noopener noreferrer"\r
    >Matricule-se</a>\r
                <span class="relative">\r
                    <img src="sctec-site/img/icons/pointer.svg" alt="" aria-hidden="true">\r
                    Programa gratuito\r
                </span>\r
            </div>\r
                    </div>\r
    </div>\r
</section>\r
\r
<a href="https://cursos.sesisenai.org.br/checkout/41852?bid=ALJQQVB" class="sticky-cta-button" aria-label="Realizar matrícula na trilha IA na Prática" target="_blank" rel="noopener noreferrer">\r
    <span class="sticky-cta-button__icon" aria-hidden="true">\r
                <svg width="28" height="28" viewBox="0 0 22.2 22.2" fill="none" xmlns="http://www.w3.org/2000/svg">\r
            <path d="M11.08 6.42C9.8 6.42 8.7 6.87 7.79 7.79C6.87 8.7 6.42 9.8 6.42 11.08C6.42 12.01 6.67 12.86 7.16 13.62C7.66 14.39 8.33 14.96 9.18 15.34C9.41 15.45 9.57 15.62 9.67 15.84C9.77 16.07 9.77 16.3 9.67 16.53C9.57 16.73 9.42 16.89 9.22 16.99C9.02 17.1 8.82 17.1 8.61 17C7.42 16.5 6.46 15.72 5.74 14.64C5.03 13.57 4.67 12.38 4.67 11.08C4.67 9.3 5.29 7.79 6.54 6.54C7.79 5.29 9.3 4.67 11.08 4.67C12.39 4.67 13.58 5.03 14.67 5.74C15.75 6.46 16.53 7.43 17.02 8.64C17.11 8.84 17.1 9.05 17 9.25C16.89 9.46 16.74 9.6 16.53 9.69C16.3 9.79 16.06 9.79 15.84 9.68C15.61 9.57 15.44 9.4 15.33 9.17C14.95 8.32 14.38 7.65 13.61 7.16C12.85 6.66 12 6.42 11.08 6.42ZM11.08 1.75C8.48 1.75 6.27 2.65 4.46 4.46C2.65 6.27 1.75 8.48 1.75 11.08C1.75 13.61 2.59 15.75 4.27 17.52C5.95 19.28 8.04 20.24 10.54 20.38C10.79 20.4 11 20.51 11.18 20.69C11.36 20.88 11.45 21.1 11.43 21.35C11.42 21.59 11.33 21.8 11.16 21.97C11 22.13 10.79 22.21 10.54 22.2C9.05 22.14 7.67 21.79 6.39 21.17C5.11 20.55 4 19.73 3.05 18.72C2.09 17.71 1.35 16.54 0.81 15.23C0.27 13.91 0 12.53 0 11.08C0 9.55 0.29 8.11 0.87 6.76C1.46 5.41 2.25 4.24 3.24 3.24C4.24 2.25 5.41 1.46 6.76 0.87C8.11 0.29 9.55 0 11.08 0C13.99 0 16.54 1.01 18.72 3.03C20.9 5.04 22.06 7.54 22.2 10.53C22.22 10.77 22.15 10.97 21.98 11.14C21.81 11.31 21.61 11.4 21.36 11.42C21.11 11.43 20.89 11.34 20.69 11.17C20.5 10.99 20.39 10.78 20.36 10.53C20.18 8.14 19.2 6.07 17.43 4.34C15.65 2.61 13.53 1.75 11.08 1.75ZM19.71 21.45L15.29 17.03L14.55 19.28C14.46 19.53 14.29 19.66 14.04 19.65C13.79 19.64 13.62 19.52 13.54 19.27L11.37 12.03C11.31 11.83 11.35 11.66 11.51 11.51C11.66 11.35 11.83 11.31 12.03 11.37L19.27 13.54C19.52 13.62 19.64 13.79 19.65 14.04C19.66 14.29 19.53 14.46 19.28 14.55L17.03 15.29L21.47 19.71C21.72 19.96 21.84 20.25 21.84 20.58C21.84 20.91 21.72 21.2 21.47 21.45C21.22 21.7 20.93 21.82 20.59 21.82C20.25 21.82 19.96 21.7 19.71 21.45Z" fill="url(#sticky-cta-gradient-1)"/>\r
            <defs>\r
                <linearGradient id="sticky-cta-gradient-1" x1="0.69" y1="11.25" x2="19.61" y2="18.17" gradientUnits="userSpaceOnUse">\r
                    <stop stop-color="#2CA942"/>\r
                    <stop offset="0.55" stop-color="#55B13A"/>\r
                    <stop offset="1" stop-color="#52B934"/>\r
                </linearGradient>\r
            </defs>\r
        </svg>\r
    </span>\r
    <span class="sticky-cta-button__text">Matricule-se</span>\r
</a>\r
</main>\r
\r
<div class="rodape">\r
    <div class="container px-4">\r
        <div class="newsletter" id="sctec-inbox">\r
            <div class="newsletter__header">\r
                <h2 class="newsletter__title">SCTEC<span class="newsletter__title-accent"> inbox_</span></h2>\r
                <p class="newsletter__subtitle">Receba as novidades de tecnologia, notícias, projetos e oportunidades diretamente no seu e-mail.</p>\r
            </div>\r
\r
            <div class="newsletter__form" id="sctec-inbox-form">\r
                <div class="_form_30">\r
<form method="POST" action="#" id="_form_6AE1BDD309B06_" class="_form _form_30 _inline-form  _dark" novalidate="" data-styles-version="5">\r
    <input type="hidden" name="u" value="6AE1BDD309B06" data-name="u">\r
    <input type="hidden" name="f" value="30" data-name="f">\r
    <input type="hidden" name="s" data-name="s">\r
    <input type="hidden" name="c" value="0" data-name="c">\r
    <input type="hidden" name="m" value="0" data-name="m">\r
    <input type="hidden" name="act" value="sub" data-name="act">\r
    <input type="hidden" name="v" value="2" data-name="v">\r
    <input type="hidden" name="or" value="1e0e2389-2bd4-4fad-87e9-908ae4fe6ae9" data-name="or">\r
    <div class="_form-content">\r
                            <div class="_form_element _field_name _full_width ">\r
                            <label for="fullname" class="_form-label">\r
                                            Nome completo<span class="field-required">*</span>                                    </label>\r
                <div class="_field-wrapper">\r
                    <input type="text" id="fullname" name="fullname" placeholder="Digite seu nome" required="" data-name="fullname">\r
                </div>\r
                    </div>\r
                            <div class="_form_element _field_email _full_width ">\r
                            <label for="email" class="_form-label">\r
                                            Email<span class="field-required">*</span>                                    </label>\r
                <div class="_field-wrapper">\r
                    <input type="text" id="email" name="email" placeholder="Digite seu email" required="" data-name="email">\r
                </div>\r
                    </div>\r
                                    <div class="_button-wrapper _full_width">\r
                <button id="_form_30_submit" class="_submit" type="submit">Receber newsletter</button>\r
            </div>\r
                <div class="_clear-element"></div>\r
    </div>\r
    <div class="_form-thank-you" style="display:none;"></div>\r
    </form>\r
</div>\r
                \r
            </div>\r
\r
            <div class="newsletter__sucesso" id="sctec-inbox-sucesso" hidden aria-hidden="true" role="status" aria-live="polite">\r
                <div class="newsletter__sucesso-conteudo">\r
                    <div class="newsletter__sucesso-icon" aria-hidden="true">\r
                        <img src="sctec-site/img/icons/check.svg" width="24" height="24" alt="">\r
                    </div>\r
                    <div class="newsletter__sucesso-texto">\r
                        <h3 class="newsletter__sucesso-title">Inscrição realizada com sucesso!</h3>\r
                        <p class="newsletter__sucesso-desc">Obrigado por se cadastrar. A partir de agora você receberá novidades, eventos e oportunidades diretamente na sua caixa de entrada.</p>\r
                    </div>\r
                </div>\r
                <button type="button" class="newsletter__sucesso-reset" id="sctec-inbox-reset">Cadastrar outro email</button>\r
            </div>\r
\r
            <p class="newsletter__disclaimer newsletter__disclaimer--default">\r
                Ao preencher o formulário, você concorda que podemos usar seus dados para enviar informações que possam ser do seu interesse. Para mais detalhes, consulte nossa\r
                <a href="#/politica-de-privacidade">política de privacidade</a>.\r
            </p>\r
            <p class="newsletter__disclaimer newsletter__disclaimer--sucesso">\r
                Você pode cancelar sua inscrição a qualquer momento através dos links ao final de nossos e-mails.\r
            </p>\r
        </div>\r
\r
        <div class="info">\r
            <div class="menu pb-3">\r
                <h3 class="text-uppercase">Menu</h3>\r
                <ul id="menu-menu-3" class="nav-links"><li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-home menu-item-303"><a href="#/inicio">Sobre</a></li>\r
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-313"><a href="#/carreira-tech">Carreira Tech</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-311"><a href="#/ia-para-devs">IA para DEVs</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-35 current_page_item menu-item-310"><a href="#/ia-na-pratica" aria-current="page">IA na Prática</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-91320"><a href="#/editais-e-resultados">Editais e Resultados</a></li>\r
<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-305"><a href="#/duvidas">Dúvidas</a></li>\r
<li class="menu-item-para-empresas menu-item-1894550500"><a href="#/empresas">Empregabilidade</a></li>\r
<li class="menu-item-portal"><span class="portal-talentos portal-talentos--footer is-soon" aria-disabled="true"><span>Banco de Talentos</span><span class="pe-badge">Em breve</span></span></li></ul>            </div>\r
            <div class="contact pb-3">\r
                <h3 class="text-uppercase pb-2">Fale conosco</h3>\r
                <p class="label">WhatsApp:</p>\r
                <p class="value">\r
                    <a href="https://wa.me/5548988706277" target="_blank" rel="noopener noreferrer">\r
                        (48) 98870 – 6277\r
                    </a>\r
                </p>\r
                <p class="label">Telefone:</p>\r
                <p class="value">\r
                    <a href="tel:4833808300">(48) 3380 – 8300</a>\r
                </p>\r
                <p class="label">E-mail:</p>\r
                <p class="value">\r
                    <a href="mailto:sctec@scti.sc.gov.br">sctec@scti.sc.gov.br</a>\r
                </p>\r
            </div>\r
            <div class="external-links pb-3">\r
                <h3 class="text-uppercase">Links externos</h3>\r
                <ul class="px-0">\r
                                                                        <li>\r
                                <a href="https://estado.sc.gov.br/noticias/" target="_blank" rel="noopener noreferrer">\r
                                    Agência de notícias                                </a>\r
                            </li>\r
                                                    <li>\r
                                <a href="https://www.sc.gov.br/" target="_blank" rel="noopener noreferrer">\r
                                    Portal de Serviços                                </a>\r
                            </li>\r
                                                    <li>\r
                                <a href="https://portal.doe.sea.sc.gov.br/repositorio/2025/20251128/Jornal/22650.pdf" target="_blank" rel="noopener noreferrer">\r
                                    Diário Oficial                                </a>\r
                            </li>\r
                                                    <li>\r
                                <a href="https://estado.sc.gov.br/acesso-a-informacao/" target="_blank" rel="noopener noreferrer">\r
                                    Acesso à Informação                                </a>\r
                            </li>\r
                                                    <li>\r
                                <a href="https://estado.sc.gov.br/orgaos-do-governo/" target="_blank" rel="noopener noreferrer">\r
                                    Órgãos do Governo                                </a>\r
                            </li>\r
                                                    <li>\r
                                <a href="https://estado.sc.gov.br/" target="_blank" rel="noopener noreferrer">\r
                                    Conheça SC                                </a>\r
                            </li>\r
                                                                                </ul>\r
            </div>\r
        </div>\r
\r
        <div class="redes-sociais w-full">\r
            <div>\r
                <h3 class="text-uppercase">SCTEC</h3>\r
                <p>Portal oficial do SCTEC do Estado de Santa Catarina</p>\r
            </div>\r
            <div class="provisorio">\r
                <p class="mb-0">Acompanhe novidades em primeira mão</p>\r
                <p class="arrobas">\r
                    <a href="https://www.instagram.com/scti.sc/" target="_blank" rel="noopener noreferrer"><u>@scti.sc</u></a> no Instagram\r
                </p>\r
            </div>\r
        </div>\r
\r
        <div class="copyright">\r
            <p class="mb-0">\r
                Copyright © 2026 Todos os Direitos Reservados Portal |\r
                <b>Desenvolvedor - SCTI</b>\r
            </p>\r
            <div class="gov-logos">\r
                <img src="sctec-site/img/footer/SCTI%20Logo.svg" alt="Bandeira SC" width="104" height="33">\r
                <img src="sctec-site/img/footer/logo-selo-gov.svg" alt="Selo SC" width="113" height="33">\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
\r
\r
\r
\r
\r
    \r
\r
<div id="toast-container"></div>\r
\r
\r
		\r
		\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
<div id="linksGovernoModal" class="modal fade" tabindex="-1" aria-labelledby="linksGovernoModalLabel" aria-hidden="true">\r
    <div class="modal-dialog modal-fullscreen">\r
        <div class="modal-content">\r
            <div class="modal-header">\r
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>\r
            </div>\r
            <div class="modal-body">\r
                <div class="titulo-div">\r
                    <img src="sctec-site/img/header/logo-site-governo.svg" alt="sc.gov.br">\r
                    <h3 class="titulo">Secretaria de Estado da Ciência, Tecnologia e Inovação</h3>\r
                </div>\r
\r
                <div class="links-div">\r
                    <table class="table">\r
                        <tbody>\r
                                                                                                <tr>\r
                                        <th scope="row">\r
                                            <a href="https://www.sc.gov.br/" target="_blank" rel="noopener noreferrer">\r
                                                                                                Portal de Serviços                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                    <tr>\r
                                        <th scope="row">\r
                                            <a href="https://estado.sc.gov.br/orgaos-do-governo/" target="_blank" rel="noopener noreferrer">\r
                                                                                                Órgãos do Governo                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                    <tr>\r
                                        <th scope="row">\r
                                            <a href="https://portal.doe.sea.sc.gov.br/repositorio/2025/20251128/Jornal/22650.pdf" target="_blank" rel="noopener noreferrer">\r
                                                                                                Diário Oficial                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                    <tr>\r
                                        <th scope="row">\r
                                            <a href="https://estado.sc.gov.br/" target="_blank" rel="noopener noreferrer">\r
                                                                                                Conheça SC                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                    <tr>\r
                                        <th scope="row">\r
                                            <a href="https://estado.sc.gov.br/noticias/" target="_blank" rel="noopener noreferrer">\r
                                                                                                Agência de notícias                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                    <tr>\r
                                        <th scope="row">\r
                                            <a href="https://estado.sc.gov.br/acesso-a-informacao/" target="_blank" rel="noopener noreferrer">\r
                                                                                                Acesso à Informação                                            </a>\r
                                        </th>\r
                                    </tr>\r
                                                                                    </tbody>\r
                    </table>\r
                </div>\r
\r
                <div class="copyright-div">\r
                    <h3>\r
                        Copyright © 2026 Todos os Direitos Reservados Portal | \r
                        <b>Desenvolvedor - SCTI</b>\r
                    </h3>\r
\r
                    <div class="redes-sociais-governo">\r
                        <a href="https://www.facebook.com/?locale=pt_BR" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/Facebook.svg" alt="Facebook">\r
                        </a>\r
                        <a href="https://x.com/" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/X.svg" alt="X">\r
                        </a>\r
                        <a href="https://www.youtube.com/?themeRefresh=1" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/Youtube.svg" alt="Youtube">\r
                        </a>\r
                        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/Instagram.svg" alt="Instagram">\r
                        </a>\r
                        <a href="https://www.flickr.com/" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/Flickr.svg" alt="Flickr">\r
                        </a>\r
                        <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer">\r
                            <img src="sctec-site/img/header/Tiktok.svg" alt="TikTok">\r
                        </a>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
\r
\r
\r
\r
\r
\r
<a href="https://wa.me/5548988706277?text=Ol%C3%A1%21+Gostaria+de+saber+mais+sobre+o+programa+SCTEC." target="_blank" rel="noopener noreferrer" class="whatsapp-floating-button" aria-label="Fale conosco no WhatsApp">\r
    <span class="whatsapp-tooltip">Chama no Whats</span>\r
    <img src="sctec-site/img/icons/whatsapp.svg" alt="WhatsApp">\r
</a>\r
<script>(function (l, i) { function n() { if (i >= l.length) return; var s = document.createElement('script'); s.src = l[i++]; s.onload = s.onerror = n; document.body.appendChild(s) } n() })(["jquery.min.js","bootstrap.bundle.min.js","sctec-site/js/main.js","sctec-site/js/header.js","sctec-site/js/shell-glue.js"], 0)<\/script>\r
<script>(function () {\r
    document.querySelectorAll('.courses-overview__card-link[data-target-card]').forEach(function (link) {\r
        link.addEventListener('click', function () {\r
            var cardId = this.getAttribute('data-target-card');\r
            var tabNum = this.getAttribute('data-target-tab');\r
            if (!cardId || !tabNum) return;\r
\r
            var tab = document.getElementById(cardId + '-tab-' + tabNum);\r
            if (tab) tab.click();\r
        });\r
    });\r
})();\r
<\/script>\r
<script>(function () {\r
    var section = document.querySelector('.oque-vai-aprender');\r
    if (!section) return;\r
\r
    function activateTab(tab) {\r
        var card = tab.closest('.oque-vai-aprender__card');\r
        var tabId = tab.getAttribute('data-tab');\r
        var cardId = tab.getAttribute('data-card');\r
\r
        card.querySelectorAll('.oque-vai-aprender__tab').forEach(function (t) {\r
            var isActive = t.getAttribute('data-tab') === tabId;\r
            t.classList.toggle('oque-vai-aprender__tab--active', isActive);\r
            t.setAttribute('aria-selected', isActive ? 'true' : 'false');\r
            t.setAttribute('tabindex', isActive ? '0' : '-1');\r
        });\r
\r
        card.querySelectorAll('.oque-vai-aprender__panel').forEach(function (p) {\r
            var panelId = p.getAttribute('id');\r
            var isActive = panelId === cardId + '-panel-' + tabId;\r
            p.classList.toggle('oque-vai-aprender__panel--active', isActive);\r
            if (isActive) {\r
                p.removeAttribute('hidden');\r
            } else {\r
                p.setAttribute('hidden', '');\r
            }\r
        });\r
    }\r
\r
    section.addEventListener('click', function (e) {\r
        var tab = e.target.closest('.oque-vai-aprender__tab');\r
        if (!tab) return;\r
        activateTab(tab);\r
    });\r
\r
    section.addEventListener('keydown', function (e) {\r
        var tab = e.target.closest('.oque-vai-aprender__tab');\r
        if (!tab) return;\r
\r
        var tablist = tab.closest('[role="tablist"]');\r
        var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));\r
        var index = tabs.indexOf(tab);\r
        var newIndex = -1;\r
\r
        if (e.key === 'ArrowRight') {\r
            newIndex = (index + 1) % tabs.length;\r
        } else if (e.key === 'ArrowLeft') {\r
            newIndex = (index - 1 + tabs.length) % tabs.length;\r
        } else if (e.key === 'Home') {\r
            newIndex = 0;\r
        } else if (e.key === 'End') {\r
            newIndex = tabs.length - 1;\r
        }\r
\r
        if (newIndex >= 0) {\r
            e.preventDefault();\r
            tabs[newIndex].focus();\r
            activateTab(tabs[newIndex]);\r
        }\r
    });\r
})();\r
<\/script>\r
</body>\r
</html>\r
`;export{e as default};