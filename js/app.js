const WA_PHONE = '573222128932';

const DICT = {
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.services': 'Servicios',
    'nav.projects': 'Proyectos',
    'nav.quote': 'Cotizaciones',
    'nav.contact': 'Contacto',
    'nav.login': 'Login',
    'th.light': 'Claro',
    'th.steel': 'Acero',
    'hero.kicker': 'ESTRUCTURA DISEÑO Y CONSTRUCCIONES CIVILES S.A.S · +10 AÑOS DE EXPERIENCIA',
    'hero.title': 'Estructuras sólidas con visión arquitectónica',
    'hero.sub': 'Respaldados por más de 10 años de trayectoria en estructuras metálicas, viviendas, pérgolas, obras civiles, planos e inspecciones técnicas.',
    'hero.cta1': 'Solicitar cotización ›',
    'hero.cta2': 'Escribir por WhatsApp',
    'hero.waMsg': 'Hola, equipo de Estructura Diseño y Construcciones Civiles S.A.S. Me comunico porque deseo recibir orientación y cotización para un proyecto. ¿Me pueden apoyar?',
    'p.exp': 'Trayectoria consolidada en el sector',
    'p.sol': 'Ingeniería y diseño a medida',
    'p.com': 'Rigurosidad técnica en cada etapa',
    'proj.eye': 'PORTAFOLIO VISUAL',
    'proj.title': 'Obras y Proyectos Realizados',
    'f.all': 'Todos',
    'w.1t': 'Pórticos y Vigas de Acero',
    'w.1d': 'Cálculo, corte e izaje de perfiles estructurales.',
    'w.2t': 'Estructura para Bodega y Planta',
    'w.2d': 'Uniones controladas y alta capacidad de carga.',
    'w.3t': 'Vivienda de Línea Moderna',
    'w.3d': 'Distribución funcional y ejecución llave en mano.',
    'w.4t': 'Casa Residencial con Jardín',
    'w.4d': 'Acabados interiores cálidos y ventilación natural.',
    'w.p1t': 'Pérgola Arquitectónica en Patio',
    'w.p1d': 'Sombra controlada y diseño integrado al espacio exterior.',
    'w.p2t': 'Pérgola para Terraza y Zona Social',
    'w.p2d': 'Estructura resistente a la intemperie con acabados limpios.',
    'w.5t': 'Ventanería Corrediza Amplia',
    'w.5d': 'Perfiles esbeltos que maximizan la luz natural.',
    'w.6t': 'Puertas y Fachadas Acristaladas',
    'w.6d': 'Cierres seguros con armonía estética.',
    'w.7t': 'Cubiertas de Gran Luz',
    'w.7d': 'Sistemas ligeros y resistentes para amplios espacios.',
    'w.8t': 'Techos y Aislamiento Térmico',
    'w.8d': 'Confort interior frente a lluvia y radiación solar.',
    'w.9t': 'Cimentaciones y Obra Civil',
    'w.9d': 'Zapatas, placas, muros y adecuaciones estructurales.',
    'w.10t': 'Planos e Inspección de Obra',
    'w.10d': 'Levantamiento de planos, proyectos e informes técnicos.',
    'srv.eye': 'CATÁLOGO',
    'srv.title': 'Especialidades y Servicios',
    'srv.sub': 'Cobertura integral desde la planeación de planos e inspección hasta la obra terminada.',
    's.1': 'Estructuras Metálicas',
    's.1d': 'Fabricación y montaje de pórticos, cubiertas y estructuras en acero para proyectos industriales, comerciales y residenciales.',
    's.2': 'Diseño y Construcción de Viviendas',
    's.2d': 'Edificación de casas nuevas, ampliaciones y reformas integrales adaptadas al terreno y al estilo de cada familia.',
    's.pergolas': 'Pérgolas',
    's.pergolasd': 'Diseño y construcción de pérgolas para patios, terrazas y zonas sociales con acabados duraderos.',
    's.3': 'Puertas y Ventanas',
    's.3d': 'Suministro e instalación de accesos, ventanales y cerramientos con buen desempeño funcional y estético.',
    's.4': 'Cubiertas y Techos',
    's.4d': 'Sistemas de cubierta con adecuada pendiente, fijación y protección contra filtraciones, calor y viento.',
    's.5': 'Obras Civiles',
    's.5d': 'Cimentaciones, mampostería, reforzamientos y adecuaciones civiles ejecutadas bajo criterios técnicos.',
    's.6': 'Otros: Planos, Proyectos e Inspecciones',
    's.6d': 'Elaboración de planos de casa o proyecto, estructuración de propuestas e inspecciones técnicas para evaluar el estado de una vivienda.',
    'abt.eye': 'QUIÉNES SOMOS',
    'abt.exp': 'Años de experiencia',
    'abt.title': 'Criterio técnico y respaldo en cada proyecto',
    'abt.p': 'Estructura Diseño y Construcciones Civiles S.A.S. cuenta con más de 10 años de experiencia ayudando a clientes particulares y empresas a materializar sus proyectos —ya sea desde cero con planos y diseño, inspeccionando una vivienda existente o ejecutando estructuras, pérgolas y obra civil.',
    'abt.m': 'Misión',
    'abt.md': 'Ejecutar obras civiles, estructuras metálicas, viviendas, pérgolas y asesorías técnicas con seriedad, seguridad y cumplimiento.',
    'abt.v': 'Visión',
    'abt.vd': 'Consolidarnos como una empresa referente por su calidad constructiva, claridad técnica y confianza con el cliente.',
    'q.eye': 'COTIZACIONES & CONTACTO',
    'q.title': 'Hablemos sobre tu proyecto',
    'q.sub': 'Cuéntanos qué necesitas: construcción, estructura metálica, pérgola, planos de casa, desarrollo de proyecto o inspección de vivienda.',
    'c.exp': 'Experiencia:',
    'c.wa': 'WhatsApp / Teléfono:',
    'c.mail': 'Correo:',
    'c.zone': 'Cobertura:',
    'c.hours': 'Atención:',
    'f.name': 'Nombre o empresa *',
    'f.phone': 'Teléfono / WhatsApp *',
    'f.email': 'Correo (opcional)',
    'f.service': 'Servicio requerido *',
    'f.pick': 'Selecciona un servicio',
    'f.otherOpt': 'Otros (Planos de casa, proyectos o inspecciones)',
    'f.desc': 'Detalles de lo que necesitas *',
    'f.send': 'Generar mensaje y abrir WhatsApp',
    'f.err': 'Completa nombre, teléfono, servicio y descripción.',
    'f.ok': 'Solicitud redactada. Revísala y envíala directamente por WhatsApp:',
    'f.openWa': 'Enviar por WhatsApp',
    'f.msgIntro': 'Hola equipo de Estructura Diseño y Construcciones Civiles S.A.S., solicito una cotización con los siguientes detalles:',
    'f.lblName': 'Cliente / Empresa',
    'f.lblPhone': 'Teléfono / WhatsApp',
    'f.lblEmail': 'Correo electrónico',
    'f.lblService': 'Servicio requerido',
    'f.lblDesc': 'Descripción del proyecto',
    'f.msgOutro': 'Quedo atento a su asesoría y propuesta. Muchas gracias.',
    'wa.float': 'WhatsApp',
    'l.badge': 'EDC • +10 AÑOS',
    'l.eye': 'ACCESO CORPORATIVO',
    'l.title': 'Iniciar sesión',
    'l.tag': 'Ingeniería, diseño y solidez en cada obra.',
    'l.email': 'Correo electrónico',
    'l.pass': 'Contraseña',
    'l.btn': 'Entrar',
    'l.err': 'Ingresa un correo válido y contraseña.',
    'l.invalid': 'Credenciales inválidas.'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.quote': 'Quotes',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'th.light': 'Light',
    'th.steel': 'Steel',
    'hero.kicker': 'ESTRUCTURA DISEÑO Y CONSTRUCCIONES CIVILES S.A.S · 10+ YEARS OF EXPERIENCE',
    'hero.title': 'Solid structures with architectural vision',
    'hero.sub': 'Backed by over 10 years of experience in structural steelwork, homes, pergolas, civil construction, blueprints, and technical inspections.',
    'hero.cta1': 'Request a quote ›',
    'hero.cta2': 'Message on WhatsApp',
    'hero.waMsg': 'Hello Estructura Diseño y Construcciones Civiles S.A.S. team. I am reaching out to ask for guidance and a quote for an upcoming project. Could you help me?',
    'p.exp': 'Proven track record in the sector',
    'p.sol': 'Tailored engineering & design',
    'p.com': 'Technical rigor at every stage',
    'proj.eye': 'VISUAL PORTFOLIO',
    'proj.title': 'Completed Works & Projects',
    'f.all': 'All',
    'w.1t': 'Steel Frames & Beams',
    'w.1d': 'Calculation, cutting, and hoisting of structural sections.',
    'w.2t': 'Warehouse & Plant Structure',
    'w.2d': 'Controlled joints and high load capacity.',
    'w.3t': 'Modern-Line Home',
    'w.3d': 'Functional layout and turnkey execution.',
    'w.4t': 'Residential Home with Garden',
    'w.4d': 'Warm interior finishes and natural airflow.',
    'w.p1t': 'Architectural Patio Pergola',
    'w.p1d': 'Controlled shade and design tailored to outdoor living.',
    'w.p2t': 'Terrace & Social Area Pergola',
    'w.p2d': 'Weather-resistant structure with clean finishes.',
    'w.5t': 'Wide Sliding Glazing',
    'w.5d': 'Slim profiles that maximize daylight.',
    'w.6t': 'Doors & Glazed Facades',
    'w.6d': 'Secure closures with clean visual balance.',
    'w.7t': 'Wide-Span Roofs',
    'w.7d': 'Lightweight, durable systems for expansive areas.',
    'w.8t': 'Roofs & Thermal Insulation',
    'w.8d': 'Indoor comfort against rain and solar heat.',
    'w.9t': 'Foundations & Civil Works',
    'w.9d': 'Footings, slabs, walls, and structural retrofits.',
    'w.10t': 'Blueprints & Site Inspection',
    'w.10d': 'House plans, project planning, and technical reports.',
    'srv.eye': 'CATALOG',
    'srv.title': 'Specialties & Services',
    'srv.sub': 'End-to-end coverage from blueprints and inspections to finished construction.',
    's.1': 'Estructuras Metálicas',
    's.1d': 'Fabrication and erection of steel frames, canopies, and structures for industrial, commercial, and residential builds.',
    's.2': 'Diseño y Construcción de Viviendas',
    's.2d': 'New home construction, additions, and full renovations tailored to site conditions and family needs.',
    's.pergolas': 'Pérgolas',
    's.pergolasd': 'Design and construction of pergolas for patios, terraces, and outdoor areas with durable finishes.',
    's.3': 'Puertas y Ventanas',
    's.3d': 'Supply and installation of doors, windows, and enclosures built for daily function and clean design.',
    's.4': 'Cubiertas y Techos',
    's.4d': 'Roofing systems engineered with proper slope, anchoring, and protection against leaks, heat, and wind.',
    's.5': 'Obras Civiles',
    's.5d': 'Foundations, masonry, structural reinforcement, and civil work executed to technical standards.',
    's.6': 'Otros: Planos, Proyectos e Inspecciones',
    's.6d': 'House or project blueprints, proposal planning, and technical inspections to assess an existing home.',
    'abt.eye': 'WHO WE ARE',
    'abt.exp': 'Years of experience',
    'abt.title': 'Technical judgment and backing on every project',
    'abt.p': 'Estructura Diseño y Construcciones Civiles S.A.S. brings over 10 years of experience helping clients and companies move projects forward—from initial plans and home inspections to steel structures, pergolas, and civil execution.',
    'abt.m': 'Mission',
    'abt.md': 'Deliver civil works, steel structures, homes, pergolas, and technical assessments with reliability, safety, and accountability.',
    'abt.v': 'Vision',
    'abt.vd': 'Stand out as a trusted company for build quality, technical clarity, and lasting client confidence.',
    'q.eye': 'QUOTES & CONTACT',
    'q.title': 'Let’s talk about your project',
    'q.sub': 'Tell us what you need: construction, structural steel, pergola, house plans, project design, or a home inspection.',
    'c.exp': 'Experience:',
    'c.wa': 'WhatsApp / Phone:',
    'c.mail': 'Email:',
    'c.zone': 'Coverage:',
    'c.hours': 'Hours:',
    'f.name': 'Name or company *',
    'f.phone': 'Phone / WhatsApp *',
    'f.email': 'Email (optional)',
    'f.service': 'Required service *',
    'f.pick': 'Select a service',
    'f.otherOpt': 'Otros (Planos de casa, proyectos o inspecciones)',
    'f.desc': 'Project details *',
    'f.send': 'Generate message & open WhatsApp',
    'f.err': 'Please complete name, phone, service, and description.',
    'f.ok': 'Quote request drafted. Review and send it on WhatsApp:',
    'f.openWa': 'Send on WhatsApp',
    'f.msgIntro': 'Hello Estructura Diseño y Construcciones Civiles S.A.S. team, I would like to request a quote with the following details:',
    'f.lblName': 'Client / Company',
    'f.lblPhone': 'Phone / WhatsApp',
    'f.lblEmail': 'Email',
    'f.lblService': 'Requested service',
    'f.lblDesc': 'Project description',
    'f.msgOutro': 'Looking forward to your guidance and proposal. Thank you.',
    'wa.float': 'WhatsApp',
    'l.badge': 'EDC • 10+ YEARS',
    'l.eye': 'CORPORATE ACCESS',
    'l.title': 'Sign in',
    'l.tag': 'Engineering, design, and reliability on every site.',
    'l.email': 'Email',
    'l.pass': 'Password',
    'l.btn': 'Sign in',
    'l.err': 'Enter a valid email and password.',
    'l.invalid': 'Invalid credentials.'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    'nav.projects': 'Projets',
    'nav.quote': 'Devis',
    'nav.contact': 'Contact',
    'nav.login': 'Connexion',
    'th.light': 'Clair',
    'th.steel': 'Acier',
    'hero.kicker': 'ESTRUCTURA DISEÑO Y CONSTRUCCIONES CIVILES S.A.S · +10 ANS D’EXPÉRIENCE',
    'hero.title': 'Des structures solides à forte valeur architecturale',
    'hero.sub': 'Plus de 10 ans d’expérience en charpentes métalliques, logements, pergolas, génie civil, plans et inspections techniques.',
    'hero.cta1': 'Demander un devis ›',
    'hero.cta2': 'Écrire sur WhatsApp',
    'hero.waMsg': 'Bonjour l’équipe d’Estructura Diseño y Construcciones Civiles S.A.S. Je vous contacte pour obtenir des conseils et un devis pour un projet. Pourriez-vous m’accompagner ?',
    'p.exp': 'Expérience confirmée dans le secteur',
    'p.sol': 'Ingénierie et conception sur mesure',
    'p.com': 'Rigueur technique à chaque étape',
    'proj.eye': 'PORTEFEUILLE VISUEL',
    'proj.title': 'Réalisations et Projets',
    'f.all': 'Tous',
    'w.1t': 'Portiques et Poutres Acier',
    'w.1d': 'Calcul, découpe et levage de profilés structurels.',
    'w.2t': 'Charpente d’Entrepôt et Atelier',
    'w.2d': 'Assemblages contrôlés et forte capacité portante.',
    'w.3t': 'Maison Contemporaine',
    'w.3d': 'Plan fonctionnel et livraison clé en main.',
    'w.4t': 'Maison avec Jardin',
    'w.4d': 'Finitions intérieures chaleureuses et aération naturelle.',
    'w.p1t': 'Pergola Architecturale de Jardin',
    'w.p1d': 'Ombrage maîtrisé et intégration aux espaces extérieurs.',
    'w.p2t': 'Pergola de Terrasse et Espace Convivial',
    'w.p2d': 'Structure durable face aux intempéries et finitions nettes.',
    'w.5t': 'Baies Coulissantes Larges',
    'w.5d': 'Profilés fins favorisant la lumière naturelle.',
    'w.6t': 'Portes et Façades Vitrées',
    'w.6d': 'Fermetures sûres à l’esthétique soignée.',
    'w.7t': 'Toitures Grande Portée',
    'w.7d': 'Systèmes légers et robustes pour grands volumes.',
    'w.8t': 'Toitures et Isolation Thermique',
    'w.8d': 'Confort intérieur face à la pluie et au soleil.',
    'w.9t': 'Fondations et Génie Civil',
    'w.9d': 'Semelles, dalles, murs et reprises structurelles.',
    'w.10t': 'Plans et Inspection de Chantier',
    'w.10d': 'Plans de maison, montage de projet et diagnostics.',
    'srv.eye': 'CATALOGUE',
    'srv.title': 'Spécialités et Services',
    'srv.sub': 'Un accompagnement complet des plans et inspections jusqu’à la remise de l’ouvrage.',
    's.1': 'Estructuras Metálicas',
    's.1d': 'Fabrication et pose de portiques, auvents et charpentes acier pour l’industrie, le commerce et l’habitat.',
    's.2': 'Diseño y Construcción de Viviendas',
    's.2d': 'Construction de maisons neuves, extensions et rénovations adaptées au terrain et au mode de vie.',
    's.pergolas': 'Pérgolas',
    's.pergolasd': 'Conception et pose de pergolas pour patios, terrasses et espaces extérieurs durables.',
    's.3': 'Puertas y Ventanas',
    's.3d': 'Fourniture et pose d’accès, fenêtres et fermetures alliant usage fiable et ligne soignée.',
    's.4': 'Cubiertas y Techos',
    's.4d': 'Couvertures conçues avec pente, fixation et protection durables contre pluie, chaleur et vent.',
    's.5': 'Obras Civiles',
    's.5d': 'Fondations, maçonnerie, renforcements et travaux civils réalisés selon les règles de l’art.',
    's.6': 'Otros: Planos, Proyectos e Inspecciones',
    's.6d': 'Réalisation de plans de maison ou de projet, structuration de dossier et inspections techniques du bâti.',
    'abt.eye': 'QUI SOMMES-NOUS',
    'abt.exp': 'Ans d’expérience',
    'abt.title': 'Rigueur technique et suivi sur chaque projet',
    'abt.p': 'Estructura Diseño y Construcciones Civiles S.A.S. met plus de 10 ans d’expérience au service des particuliers et entreprises, des plans et inspections d’un bien jusqu’aux charpentes, pergolas et travaux civils.',
    'abt.m': 'Mission',
    'abt.md': 'Réaliser des ouvrages civils, charpentes, logements, pergolas et diagnostics avec sérieux, sécurité et ponctualité.',
    'abt.v': 'Vision',
    'abt.vd': 'S’affirmer comme une référence reconnue pour la qualité d’exécution et la relation de confiance.',
    'q.eye': 'DEVIS & CONTACT',
    'q.title': 'Parlons de votre projet',
    'q.sub': 'Précisez votre besoin : construction, charpente métallique, pergola, plans de maison, projet ou inspection.',
    'c.exp': 'Expérience :',
    'c.wa': 'WhatsApp / Tél :',
    'c.mail': 'Courriel :',
    'c.zone': 'Zone :',
    'c.hours': 'Horaires :',
    'f.name': 'Nom ou entreprise *',
    'f.phone': 'Téléphone / WhatsApp *',
    'f.email': 'Courriel (optionnel)',
    'f.service': 'Service souhaité *',
    'f.pick': 'Choisissez un service',
    'f.otherOpt': 'Otros (Planos de casa, projets o inspecciones)',
    'f.desc': 'Détails de votre demande *',
    'f.send': 'Préparer le message et ouvrir WhatsApp',
    'f.err': 'Veuillez renseigner nom, téléphone, service et description.',
    'f.ok': 'Demande rédigée. Vérifiez et envoyez sur WhatsApp :',
    'f.openWa': 'Envoyer sur WhatsApp',
    'f.msgIntro': 'Bonjour l’équipe d’Estructura Diseño y Construcciones Civiles S.A.S., je souhaite demander un devis avec les informations suivantes :',
    'f.lblName': 'Client / Entreprise',
    'f.lblPhone': 'Téléphone / WhatsApp',
    'f.lblEmail': 'Courriel',
    'f.lblService': 'Service souhaité',
    'f.lblDesc': 'Description du projet',
    'f.msgOutro': 'Dans l’attente de votre retour et de votre proposition. Merci.',
    'wa.float': 'WhatsApp',
    'l.badge': 'EDC • +10 ANS',
    'l.eye': 'ACCÈS ENTREPRISE',
    'l.title': 'Connexion',
    'l.tag': 'Ingénierie, conception et fiabilité sur chaque chantier.',
    'l.email': 'E-mail',
    'l.pass': 'Mot de passe',
    'l.btn': 'Se connecter',
    'l.err': 'Saisissez un e-mail valide et un mot de passe.',
    'l.invalid': 'Identifiants invalides.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let lang = 'es';
  document.getElementById('yr').textContent = new Date().getFullYear();

  const updateWaLinks = () => {
    const href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(DICT[lang]['hero.waMsg'])}`;
    document.getElementById('heroWaBtn').href = href;
    document.getElementById('floatWaBtn').href = href;
  };

  const syncThemeUi = () => {
    const isSteel = document.documentElement.dataset.theme === 'steel';
    const themeBtn = document.getElementById('themeBtn');
    themeBtn.setAttribute('aria-pressed', String(isSteel));
    document.getElementById('themeText').textContent = DICT[lang][isSteel ? 'th.steel' : 'th.light'];
  };

  const setLang = (nextLang) => {
    lang = nextLang;
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    document.querySelectorAll('[data-t]').forEach((el) => {
      if (DICT[lang][el.dataset.t]) {
        el.textContent = DICT[lang][el.dataset.t];
      }
    });
    syncThemeUi();
    updateWaLinks();
  };

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'steel' ? 'light' : 'steel';
    document.documentElement.dataset.theme = next;
    syncThemeUi();
  });

  const navbar = document.getElementById('navbar');
  const bar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('stuck', y > 35);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${(y / max) * 100}%` : '0%';
  });

  const burger = document.getElementById('burger');
  const drawer = document.getElementById('navDrawer');
  const links = document.getElementById('navLinks');

  const closeMenu = () => {
    drawer.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.f;
      document.querySelectorAll('.work-card').forEach((card) => {
        card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

  document.getElementById('quoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const phone = document.getElementById('fPhone').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const srv = document.getElementById('fService').value.trim();
    const desc = document.getElementById('fDesc').value.trim();
    const fb = document.getElementById('quoteFeedback');

    if (!name || !phone || !srv || !desc) {
      fb.innerHTML = `<span class="feedback-error">${DICT[lang]['f.err']}</span>`;
      return;
    }

    const d = DICT[lang];
    const text = [
      d['f.msgIntro'],
      '',
      `*${d['f.lblName']}:* ${name}`,
      `*${d['f.lblPhone']}:* ${phone}`,
      email ? `*${d['f.lblEmail']}:* ${email}` : null,
      `*${d['f.lblService']}:* ${srv}`,
      `*${d['f.lblDesc']}:* ${desc}`,
      '',
      d['f.msgOutro']
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
    fb.innerHTML = `
      <div class="feedback-success">${d['f.ok']}</div>
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="wa-link">${d['f.openWa']}</a>
    `;
  });

  const loginModal = document.getElementById('loginModal');
  const toggleLogin = (open) => {
    loginModal.classList.toggle('open', open);
    loginModal.setAttribute('aria-hidden', String(!open));
    document.getElementById('loginMsg').textContent = '';
  };

  document.getElementById('openLogin').addEventListener('click', () => {
    closeMenu();
    toggleLogin(true);
  });
  document.getElementById('closeLogin').addEventListener('click', () => toggleLogin(false));
  document.getElementById('loginBg').addEventListener('click', () => toggleLogin(false));

  const loginSlideImg = document.getElementById('loginSlideImg');
  document.querySelectorAll('.thumb-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.thumb-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      loginSlideImg.classList.add('is-fading');
      setTimeout(() => {
        loginSlideImg.src = dot.dataset.img;
        loginSlideImg.onload = () => loginSlideImg.classList.remove('is-fading');
      }, 160);
    });
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('lEmail').value.trim();
    const pw = document.getElementById('lPass').value.trim();
    const msg = document.getElementById('loginMsg');

    if (!em || !em.includes('@') || pw.length < 1) {
      msg.className = 'feedback feedback-error';
      msg.textContent = DICT[lang]['l.err'];
      return;
    }

    msg.className = 'feedback feedback-error';
    msg.textContent = DICT[lang]['l.invalid'];
  });

  const workModal = document.getElementById('workModal');
  const wmImg = document.getElementById('wmImg');
  const wmCat = document.getElementById('wmCat');
  const wmTitle = document.getElementById('wmTitle');
  const wmDesc = document.getElementById('wmDesc');

  document.querySelectorAll('.work-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      wmImg.src = img.src;
      wmImg.alt = img.alt;
      wmCat.textContent = card.querySelector('.work-tag').textContent;
      wmTitle.textContent = card.querySelector('h3').textContent;
      wmDesc.textContent = card.querySelector('p').textContent;
      workModal.classList.add('open');
      workModal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeWorkModal = () => {
    workModal.classList.remove('open');
    workModal.setAttribute('aria-hidden', 'true');
  };

  document.getElementById('closeWork').addEventListener('click', closeWorkModal);
  document.getElementById('workBg').addEventListener('click', closeWorkModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (loginModal.classList.contains('open')) toggleLogin(false);
      if (workModal.classList.contains('open')) closeWorkModal();
      closeMenu();
    }
  });

  setLang('es');
});