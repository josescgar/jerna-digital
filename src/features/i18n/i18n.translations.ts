/**
 * Type-safe translations for the Jerna Digital website.
 * Architecture supports adding new languages by extending the translations object.
 */

export enum Language {
  EN = 'en',
  ES = 'es',
}

export const languages: Record<Language, string> = {
  [Language.EN]: 'English',
  [Language.ES]: 'Español',
};

export const defaultLanguage = Language.EN;

/**
 * Locale metadata for SEO and i18n
 */
export const localeMetadata: Record<
  Language,
  { locale: string; hreflang: string }
> = {
  [Language.EN]: { locale: 'en_US', hreflang: 'en' },
  [Language.ES]: { locale: 'es_ES', hreflang: 'es' },
};

export type ServiceId = 'consulting' | 'ai' | 'management' | 'fractional';

export interface ServiceCopy {
  id: ServiceId;
  /** Lowest number of eighths this service covers. */
  eighths: number;
  title: string;
  /** One line for the dial on the home page. */
  summary: string;
  description: string;
  includes: string[];
  goodWhen: string[];
}

interface TitledText {
  title: string;
  description: string;
}

interface PageSeo {
  title: string;
  description: string;
  ogTitle: string;
}

export interface TranslationStrings {
  site: { name: string; description: string };
  nav: {
    label: string;
    services: string;
    about: string;
    portfolio: string;
    contact: string;
    home: string;
    skipToContent: string;
    toggleMenu: string;
    switchLanguage: string;
  };
  hero: {
    title: string;
    intro: string;
    sliderLabel: string;
    presetsLabel: string;
    presets: { eighths: number; label: string }[];
    none: TitledText;
    whole: TitledText;
    cta: string;
    details: string;
  };
  services: {
    title: string;
    intro: string;
    includes: string;
    goodWhen: string;
    items: ServiceCopy[];
    processTitle: string;
    process: TitledText[];
    faqTitle: string;
    faq: { question: string; answer: string }[];
  };
  ai: {
    title: string;
    body: string;
    habits: TitledText[];
    closing: string;
    link: string;
  };
  about: {
    title: string;
    intro: string[];
    careerTitle: string;
    milestones: { year: string; title: string; description: string }[];
    approachTitle: string;
    approach: TitledText[];
    previewBody: string;
    link: string;
  };
  portfolio: {
    title: string;
    intro: string;
    homeTitle: string;
    viewCase: string;
    backToAll: string;
    visit: string;
    code: string;
    earlierTitle: string;
    earlierBody: string;
    earlierLink: string;
  };
  contact: {
    title: string;
    intro: string;
    booking: {
      card: string;
      details: string;
      cta: string;
      note: string;
      title: string;
      frameTitle: string;
      fallback: string;
    };
    formTitle: string;
    formIntro: string;
    otherWays: string;
    expectTitle: string;
    expectations: string[];
    privacy: string;
    privacyLink: string;
    form: {
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      successSubtitle: string;
      error: string;
      errorSubtitle: string;
      tryAgain: string;
      validation: {
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
        messageMinLength: string;
      };
    };
  };
  call: { title: string; body: string; cta: string };
  notFound: { title: string; body: string; link: string };
  footer: {
    copyright: string;
    privacy: string;
    legalNotice: string;
    updated: string;
  };
  themeSwitcher: { toggleTheme: string; light: string; dark: string };
  seo: Record<
    | 'home'
    | 'about'
    | 'services'
    | 'contact'
    | 'portfolio'
    | 'privacy'
    | 'legalNotice',
    PageSeo
  >;
}

const translations: Record<Language, TranslationStrings> = {
  [Language.EN]: {
    site: {
      name: 'Jerna Digital',
      description:
        'Fractional CTO, technical consulting and AI adoption for the engineering teams of early-stage startups.',
    },
    nav: {
      label: 'Main',
      services: 'Services',
      about: 'About',
      portfolio: 'Work',
      contact: 'Let’s talk',
      home: 'Home',
      skipToContent: 'Skip to main content',
      toggleMenu: 'Toggle menu',
      switchLanguage: 'Ver en español',
    },
    hero: {
      title: 'How much CTO do you need?',
      intro:
        'I’m Jose Escobar, a fractional CTO: a senior technical lead for early-stage startups, part-time. Drag the slice to see what fits.',
      sliderLabel: 'Amount of CTO, in eighths',
      presetsLabel: 'Common amounts',
      presets: [
        { eighths: 1, label: 'An audit' },
        { eighths: 2, label: 'AI adoption' },
        { eighths: 3, label: 'Team help' },
        { eighths: 5, label: 'Most of a CTO' },
      ],
      none: {
        title: 'None, honestly.',
        description: 'Nothing’s on fire. Carry on, and keep your money.',
      },
      whole: {
        title: 'A full-time one.',
        description:
          'Then you’ve outgrown me. I’ll help you hire them and hand everything over.',
      },
      cta: 'Start with a free call',
      details: 'What you get',
    },
    services: {
      title: 'Take only as much CTO as you need.',
      intro:
        'Four ways to work together, from a one-off audit to most of a CTO. Start with a small slice; you can always come back for more.',
      includes: 'What you get',
      goodWhen: 'Good when',
      items: [
        {
          id: 'consulting',
          eighths: 1,
          title: 'Technical consulting',
          summary:
            'An independent check of your code and architecture, before you spend more building on it.',
          description:
            'A senior second opinion on your code, architecture or stack, before you commit to something expensive.',
          includes: [
            'A technical audit of your code and architecture',
            'Help choosing technologies and vendors',
            'Security and performance check',
            'A plan for your technical debt, in order of priority',
          ],
          goodWhen: [
            'You’re about to rebuild a big part of the product',
            'You’re choosing the stack for a new product',
            'Investors want technical due diligence',
            'The product slows down as more people use it',
          ],
        },
        {
          id: 'ai',
          eighths: 2,
          title: 'AI for engineering teams',
          summary:
            'AI does the heavy lifting. Your developers stay in charge of quality and security.',
          description:
            'AI adoption for the whole team, whether your developers use it every day or have barely started. We redesign your workflow so AI does most of the heavy lifting, with your people approving the work and quality and security checks built in.',
          includes: [
            'A review of how your team works and where the time goes',
            'Workflows where AI agents do most of the work, set up in your own repositories',
            'Your conventions and decisions, written so AI tools follow them',
            'Human approval where it matters, plus automated quality and security checks',
            'Hands-on sessions with your developers',
            'DORA metrics, to see what really changed',
          ],
          goodWhen: [
            'Everyone has the AI tools and nothing got faster',
            'Code gets written faster than anyone can review it',
            'Every developer uses AI in their own way',
            'You’d like to ship more before you hire more',
          ],
        },
        {
          id: 'management',
          eighths: 3,
          title: 'Engineering management',
          summary:
            'Hiring, culture and delivery for a team that no longer fits in one chat.',
          description:
            'Help with hiring, structure and getting releases out. Enough process for your stage, and no more.',
          includes: [
            'Team structure and responsibilities',
            'A hiring process, and interview training for your team',
            'A delivery process people actually follow',
            'Career paths and growth plans',
            'Coaching for your first engineering managers',
          ],
          goodWhen: [
            'You’re going from founding engineers to several teams',
            'Releases keep slipping and nobody can say why',
            'Your best engineer has just become a manager',
            'You want to shape the culture before it shapes itself',
          ],
        },
        {
          id: 'fractional',
          eighths: 5,
          title: 'Fractional CTO',
          summary:
            'The technical co-founder you don’t have yet: strategy, architecture, investor questions.',
          description:
            'You get the technical options in business terms: what each one costs, what it risks and what it makes possible. We decide together, and I’m on your side of the table with investors, vendors and candidates.',
          includes: [
            'Technical strategy and roadmap',
            'The architecture decisions that are hard to undo',
            'Build or buy, and which vendor',
            'Technical answers for investors and the board',
            'A plan for where AI helps, in the team and in the product',
          ],
          goodWhen: [
            'You’re not technical, and you approve technical work on trust',
            'You’re between pre-seed and Series A with no CTO',
            'You’re preparing for the next round',
            'Your team needs senior direction, but not five days a week',
          ],
        },
      ],
      processTitle: 'How it works',
      process: [
        {
          title: 'A free call',
          description:
            'Thirty minutes to understand where you are and where you need to get to.',
        },
        {
          title: 'A proper look',
          description:
            'I go through your code, your team and how you work, to find what’s really slowing you down.',
        },
        {
          title: 'A plan',
          description:
            'You get priorities, timelines and next steps, written so you can act on them with or without me.',
        },
        {
          title: 'The work',
          description:
            'I guide your team through it with reviews and regular check-ins, and we correct course as we learn.',
        },
      ],
      faqTitle: 'Fair questions',
      faq: [
        {
          question: 'What does a fractional CTO do?',
          answer:
            'The same job as a full-time CTO, for part of the week. I set the technical direction, make or review the big decisions, help you hire, and answer investors’ technical questions. It’s also called a part-time CTO or CTO as a service.',
        },
        {
          question: 'When does a startup need a fractional CTO?',
          answer:
            'Usually between the first commit and Series A, when technical decisions become expensive to reverse and there is nobody senior to make them. If it’s too early or too late for you, I’ll tell you on the call.',
        },
        {
          question: 'Is the AI service about needing fewer developers?',
          answer:
            'No. It’s about the people you already have finishing more of what they start. The decisions stay with them.',
        },
        {
          question: 'How will I know the team got faster?',
          answer:
            'With DORA metrics, the usual way to measure software delivery: how often you release, how long a change takes to reach users, how often a release breaks something, and how quickly you recover. We measure before changing anything, then compare.',
        },
        {
          question: 'Is it safe to let AI write most of the code?',
          answer:
            'Yes, if the workflow is built for it. Your developers approve the plan before the code and the result before it ships. Automated tests and security checks run on every change, and AI tools only get the access they need.',
        },
        {
          question: 'Can you help with technical due diligence?',
          answer:
            'Yes. Before a funding round I review your code, architecture and security, point out what investors are likely to question, and help you prepare the answers.',
        },
        {
          question: 'What happens when we stop working together?',
          answer:
            'You keep everything. Decisions and processes are written down as we go, and your team knows how to carry on. My goal is to stop being necessary.',
        },
        {
          question: 'Where do you work?',
          answer: 'Remotely, in English or Spanish.',
        },
      ],
    },
    ai: {
      title: 'Let AI do the heavy lifting. Your team stays in charge.',
      body: 'Adding AI to the way you already work only gets you so far. I rebuild the workflow around it, so AI agents do most of the building and testing. Your people decide what to build and approve what ships, with quality and security checked on every change.',
      habits: [
        {
          title: 'Clear work',
          description:
            'Every task says what “done” means, with the context an AI agent needs to do it well.',
        },
        {
          title: 'AI does the bulk',
          description:
            'Agents write and test most of the code, inside your own repositories.',
        },
        {
          title: 'People in the loop',
          description:
            'Your developers approve the plan and the result. Nothing ships without them.',
        },
        {
          title: 'Quality and security',
          description:
            'Automated tests and security checks on every change, whoever or whatever wrote it.',
        },
      ],
      closing: 'And we measure it, before and after.',
      link: 'See the AI service',
    },
    about: {
      title: 'I’ve been the engineer, the lead and the CTO.',
      intro: [
        'I’m Jose Escobar. I’ve spent most of my career building products and scaling teams in iGaming, one of the most regulated corners of software. As CTO of a Norwegian startup, I also built an engineering team from scratch.',
        'Startups need that kind of experience long before they can keep a CTO busy all week. So I offer it in slices.',
      ],
      careerTitle: 'How I got here',
      milestones: [
        {
          year: '2012',
          title: 'Software engineer',
          description:
            'Web applications and backend systems, learning what makes software last.',
        },
        {
          year: '2016',
          title: 'Engineering lead',
          description:
            'Led teams building high-traffic, regulated platforms in iGaming.',
        },
        {
          year: '2019',
          title: 'CTO and Head of Engineering',
          description:
            'Grew teams under strict compliance in iGaming, and built one from scratch at a startup.',
        },
        {
          year: '2026',
          title: 'Jerna Digital',
          description:
            'The same experience, for startups, in the amount they need.',
        },
      ],
      approachTitle: 'How I work',
      approach: [
        {
          title: 'Hands on',
          description:
            'I get into the code and the reviews with your team. You get more than advice.',
        },
        {
          title: 'Shipping beats planning',
          description:
            'A short plan, then something real in front of users. That teaches us more than another month of planning.',
        },
        {
          title: 'Straight talk',
          description:
            'You’ll know what a technical decision costs, what you gain and what happens if you wait. Your developers will know why it matters to the business.',
        },
        {
          title: 'I hand everything over',
          description:
            'Your team learns as we work and decisions get written down, so nothing depends on me being around.',
        },
      ],
      previewBody:
        'I’ve spent most of my career building products and growing teams in iGaming, with heavy traffic and strict compliance. Startups get that experience hands on, without hiring a full-time CTO.',
      link: 'More about me',
    },
    portfolio: {
      title: 'What I’ve built and led.',
      intro:
        'Advice to a CEO before a big jump, a team I built as CTO and a personal project I took from idea to launch, with the decisions behind each one.',
      homeTitle: 'How much CTO they needed',
      viewCase: 'Read the case study',
      backToAll: 'All work',
      visit: 'Visit the site',
      code: 'See the code',
      earlierTitle: 'The rest happened inside bigger companies.',
      earlierBody:
        'My years on regulated, high-traffic platforms in iGaming don’t come with a public link. I’m happy to talk about it.',
      earlierLink: 'See my career',
    },
    contact: {
      title: 'Book a free half hour.',
      intro:
        'Tell me where you’re stuck. Pick a time in my calendar and it’s booked, with no emails back and forth.',
      booking: {
        card: 'Pick a day and time',
        details: '30-minute video call · Free',
        cta: 'See free times',
        note: 'The booking calendar comes from Google and only loads when you open it.',
        title: 'Pick a time',
        frameTitle: 'Booking calendar',
        fallback: 'Calendar not showing? Open it in a new tab',
      },
      formTitle: 'Prefer to write?',
      formIntro: 'Send me a few lines. I reply within 48 hours.',
      otherWays: 'Or write to me directly',
      expectTitle: 'How the call works',
      expectations: [
        'You pick a time and get the invitation by email, with the video link.',
        'We talk for thirty minutes. No pitch deck needed.',
        'You get an honest answer, even if it’s “you don’t need me”.',
      ],
      privacy:
        'I only use your details to reply to you. Web3Forms delivers the message to my inbox.',
      privacyLink: 'Privacy notice',
      form: {
        email: 'Email',
        emailPlaceholder: 'you@company.com',
        message: 'Message',
        messagePlaceholder: 'What are you building, and what’s in the way?',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent.',
        successSubtitle: 'I’ll reply within 48 hours.',
        error: 'That didn’t send.',
        errorSubtitle: 'Please try again, or email me at hello@jerna.digital',
        tryAgain: 'Try again',
        validation: {
          emailRequired: 'Email is required',
          emailInvalid: 'Please enter a valid email address',
          messageRequired: 'Message is required',
          messageMinLength: 'Message must be at least 10 characters',
        },
      },
    },
    call: {
      title: 'The first half hour is free.',
      body: 'Tell me where you are and where you need to get to. If I can’t help, I’ll say so.',
      cta: 'Book a free call',
    },
    notFound: {
      title: 'Nothing on this plate.',
      body: 'The page you’re looking for doesn’t exist, or it has moved.',
      link: 'Back to the start',
    },
    footer: {
      copyright: '© {year} Jerna Digital',
      privacy: 'Privacy',
      legalNotice: 'Legal notice',
      updated: 'Last updated',
    },
    themeSwitcher: {
      toggleTheme: 'Toggle theme',
      light: 'Light',
      dark: 'Dark',
    },
    seo: {
      home: {
        title: 'Fractional CTO for startups',
        description:
          'Fractional CTO and technical consulting for early-stage startups, part-time: architecture, hiring, and AI adoption that makes your team faster.',
        ogTitle: 'How much CTO do you need? Fractional CTO for startups',
      },
      about: {
        title: 'About Jose Escobar, fractional CTO',
        description:
          'Jose Escobar led engineering teams in iGaming, was CTO of a Norwegian startup, and now works remotely as a fractional CTO for startups.',
        ogTitle: 'Jose Escobar: from engineer to fractional CTO',
      },
      services: {
        title: 'Fractional CTO services for startups',
        description:
          'Technical audits and due diligence, AI adoption for engineering teams, engineering management and a fractional CTO for startups.',
        ogTitle: 'Fractional CTO, technical audits and AI for your team',
      },
      contact: {
        title: 'Free 30-minute call with a CTO',
        description:
          'Need a technical audit, a fractional CTO or a faster team with AI? Book a free 30-minute call online, or send me a few lines.',
        ogTitle: 'Talk to a fractional CTO: the first half hour is free',
      },
      portfolio: {
        title: 'Case studies: advice, a team and a product',
        description:
          'Three case studies by Jose Escobar, fractional CTO: advice to Kampaoh’s CEO, an in-house team that cut costs by 55% and an open-source product.',
        ogTitle: 'Advice, team and product cases from a fractional CTO',
      },
      privacy: {
        title: 'Privacy notice',
        description:
          'What Jerna Digital does with your data: no analytics, no ads, and contact details used only to talk to you. Your rights and how to use them.',
        ogTitle: 'Privacy notice: how Jerna Digital uses your data',
      },
      legalNotice: {
        title: 'Legal notice',
        description:
          'Who runs jerna.digital, what the site is for, how you can use its content, and which law applies. Written in plain language.',
        ogTitle: 'Legal notice: who is behind Jerna Digital',
      },
    },
  },
  [Language.ES]: {
    site: {
      name: 'Jerna Digital',
      description:
        'CTO fraccional, consultoría tecnológica y adopción de IA para los equipos de desarrollo de startups en fase inicial.',
    },
    nav: {
      label: 'Principal',
      services: 'Servicios',
      about: 'Sobre mí',
      portfolio: 'Proyectos',
      contact: 'Hablemos',
      home: 'Inicio',
      skipToContent: 'Saltar al contenido',
      toggleMenu: 'Abrir o cerrar el menú',
      switchLanguage: 'View in English',
    },
    hero: {
      title: '¿Cuánto CTO necesitas?',
      intro:
        'Soy Jose Escobar, CTO fraccional: dirección técnica sénior para startups en fase inicial, a tiempo parcial. Arrastra la porción y mira qué te encaja.',
      sliderLabel: 'Cantidad de CTO, en octavos',
      presetsLabel: 'Cantidades habituales',
      presets: [
        { eighths: 1, label: 'Una auditoría' },
        { eighths: 2, label: 'Adoptar la IA' },
        { eighths: 3, label: 'El equipo' },
        { eighths: 5, label: 'Casi uno entero' },
      ],
      none: {
        title: 'Ninguno, la verdad.',
        description:
          'No hay ningún fuego que apagar. Sigue a lo tuyo y ahórrate el dinero.',
      },
      whole: {
        title: 'Uno a tiempo completo.',
        description:
          'Entonces ya me quedo corto. Te ayudo a contratarlo y se lo dejo todo en orden.',
      },
      cta: 'Pide una llamada gratis',
      details: 'Qué incluye',
    },
    services: {
      title: 'Contrata solo el CTO que necesitas.',
      intro:
        'Cuatro formas de trabajar juntos, de una auditoría puntual a casi un CTO entero. Empieza por una porción pequeña; siempre puedes repetir.',
      includes: 'Qué incluye',
      goodWhen: 'Encaja si',
      items: [
        {
          id: 'consulting',
          eighths: 1,
          title: 'Consultoría tecnológica',
          summary:
            'Una revisión independiente de tu código y tu arquitectura, antes de seguir invirtiendo.',
          description:
            'Una segunda opinión experta sobre tu código, tu arquitectura o tu stack antes de comprometerte con algo caro.',
          includes: [
            'Una auditoría técnica de tu código y tu arquitectura',
            'Ayuda para elegir tecnologías y proveedores',
            'Revisión de seguridad y rendimiento',
            'Un plan para tu deuda técnica, por orden de prioridad',
          ],
          goodWhen: [
            'Estás a punto de rehacer buena parte del producto',
            'Estás eligiendo el stack de un producto nuevo',
            'Los inversores piden una due diligence técnica',
            'El producto va más lento cuanta más gente lo usa',
          ],
        },
        {
          id: 'ai',
          eighths: 2,
          title: 'IA para equipos de desarrollo',
          summary:
            'La IA hace el trabajo pesado. Tu equipo sigue al mando de la calidad y la seguridad.',
          description:
            'Adopción de IA para todo el equipo, tanto si ya la usa a diario como si acaba de empezar. Rediseñamos vuestro flujo de trabajo para que la IA haga la mayor parte del trabajo pesado, con tu gente aprobando lo que sale y controles de calidad y seguridad integrados.',
          includes: [
            'Un análisis de cómo trabaja tu equipo y dónde se va el tiempo',
            'Flujos en los que los agentes de IA hacen la mayor parte, en tus propios repositorios',
            'Tus convenciones y decisiones, escritas para que la IA las siga',
            'Aprobación humana donde importa, más controles automáticos de calidad y seguridad',
            'Sesiones prácticas con tus desarrolladores',
            'Métricas DORA, para ver qué ha cambiado de verdad',
          ],
          goodWhen: [
            'Todos tienen las herramientas de IA y nada va más rápido',
            'Se escribe más código del que nadie puede revisar',
            'Cada desarrollador usa la IA a su manera',
            'Quieres entregar más antes de contratar más',
          ],
        },
        {
          id: 'management',
          eighths: 3,
          title: 'Gestión de equipos de desarrollo',
          summary:
            'Contratación, cultura y entregas para un equipo que ya no cabe en un solo chat.',
          description:
            'Ayuda para contratar, organizar el equipo y entregar a tiempo. El proceso justo para tu etapa, y nada más.',
          includes: [
            'Estructura del equipo y responsabilidades',
            'Un proceso de selección, y formación en entrevistas para tu equipo',
            'Un proceso de entrega que la gente siga de verdad',
            'Planes de carrera y de crecimiento',
            'Mentoría para tus primeros responsables de equipo',
          ],
          goodWhen: [
            'Pasas de un puñado de desarrolladores a varios equipos',
            'Las entregas se retrasan y nadie sabe decir por qué',
            'Tu mejor desarrollador acaba de pasar a dirigir el equipo',
            'Quieres dar forma a la cultura antes de que se forme sola',
          ],
        },
        {
          id: 'fractional',
          eighths: 5,
          title: 'CTO fraccional',
          summary:
            'El cofundador técnico que aún no tienes: estrategia, arquitectura y preguntas de inversores.',
          description:
            'Te planteo las opciones técnicas en términos de negocio: qué cuesta cada una, qué riesgo tiene y qué te permite hacer. Decidimos juntos, y estoy de tu parte ante inversores, proveedores y candidatos.',
          includes: [
            'Estrategia técnica y roadmap',
            'Las decisiones de arquitectura difíciles de deshacer',
            'Construir o comprar, y a qué proveedor',
            'Respuestas técnicas para inversores y consejo',
            'Un plan de dónde ayuda la IA, en el equipo y en el producto',
          ],
          goodWhen: [
            'No tienes perfil técnico y apruebas decisiones técnicas a ciegas',
            'Estás entre pre-seed y Serie A y no tienes CTO',
            'Estás preparando la próxima ronda',
            'Tu equipo necesita dirección sénior, pero no cinco días a la semana',
          ],
        },
      ],
      processTitle: 'Cómo funciona',
      process: [
        {
          title: 'Una llamada gratis',
          description:
            'Treinta minutos para entender dónde estás y adónde quieres llegar.',
        },
        {
          title: 'Un análisis a fondo',
          description:
            'Reviso tu código, tu equipo y vuestra forma de trabajar para encontrar lo que de verdad os frena.',
        },
        {
          title: 'Un plan',
          description:
            'Recibes prioridades, plazos y próximos pasos, escritos para que puedas seguirlos conmigo o sin mí.',
        },
        {
          title: 'El trabajo',
          description:
            'Acompaño a tu equipo con revisiones y seguimiento, y corregimos el rumbo según aprendemos.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        {
          question: '¿Qué hace un CTO fraccional?',
          answer:
            'El mismo trabajo que un CTO a tiempo completo, durante parte de la semana. Marco la dirección técnica, tomo o reviso las grandes decisiones, te ayudo a contratar y respondo a las preguntas técnicas de los inversores. También se le llama CTO externo o CTO as a service.',
        },
        {
          question: '¿Cuándo necesita una startup un CTO fraccional?',
          answer:
            'Normalmente entre el primer commit y la Serie A, cuando deshacer una decisión técnica empieza a salir caro y no hay nadie sénior que la tome. Si para ti es pronto o ya es tarde, te lo diré en la llamada.',
        },
        {
          question:
            '¿El servicio de IA sirve para necesitar menos desarrolladores?',
          answer:
            'No. Sirve para que la gente que ya tienes termine más de lo que empieza. Las decisiones siguen siendo suyas.',
        },
        {
          question: '¿Cómo sabré que el equipo va más rápido?',
          answer:
            'Con las métricas DORA, la forma habitual de medir la entrega de software: cada cuánto publicáis, cuánto tarda un cambio en llegar a los usuarios, cada cuánto falla una versión y cuánto tardáis en recuperaros. Medimos antes de cambiar nada y después comparamos.',
        },
        {
          question: '¿Es seguro que la IA escriba la mayor parte del código?',
          answer:
            'Sí, si el flujo de trabajo está pensado para ello. Tus desarrolladores aprueban el plan antes del código y el resultado antes de publicarlo. Cada cambio pasa tests y controles de seguridad automáticos, y las herramientas de IA solo tienen los permisos que necesitan.',
        },
        {
          question: '¿Me ayudas con una due diligence técnica?',
          answer:
            'Sí. Antes de la ronda reviso tu código, tu arquitectura y la seguridad, señalo lo que los inversores pueden cuestionar y te ayudo a preparar las respuestas.',
        },
        {
          question: '¿Qué pasa cuando dejamos de trabajar juntos?',
          answer:
            'Te lo quedas todo. Las decisiones y los procesos se documentan sobre la marcha y tu equipo sabe cómo seguir. Mi objetivo es dejar de ser necesario.',
        },
        {
          question: '¿Dónde trabajas?',
          answer: 'En remoto, en español o en inglés.',
        },
      ],
    },
    ai: {
      title: 'Que la IA haga el trabajo pesado. Tu equipo sigue al mando.',
      body: 'Añadir IA a la forma de trabajar de siempre da para poco. Rehago el flujo de trabajo en torno a ella, para que los agentes de IA construyan y prueben la mayor parte. Tu gente decide qué se hace y aprueba lo que se publica, con la calidad y la seguridad comprobadas en cada cambio.',
      habits: [
        {
          title: 'Tareas claras',
          description:
            'Cada tarea dice qué significa «terminado», con el contexto que un agente de IA necesita para hacerla bien.',
        },
        {
          title: 'La IA hace el grueso',
          description:
            'Los agentes escriben y prueban la mayor parte del código, en tus propios repositorios.',
        },
        {
          title: 'Decide una persona',
          description:
            'Tus desarrolladores aprueban el plan y el resultado. Nada se publica sin ellos.',
        },
        {
          title: 'Calidad y seguridad',
          description:
            'Tests y controles de seguridad automáticos en cada cambio, lo haya escrito quien lo haya escrito.',
        },
      ],
      closing: 'Y lo medimos, antes y después.',
      link: 'Ver el servicio de IA',
    },
    about: {
      title: 'He sido ingeniero, responsable técnico y CTO.',
      intro: [
        'Soy Jose Escobar. He pasado la mayor parte de mi carrera creando productos y haciendo crecer equipos en iGaming, uno de los rincones más regulados del software. Como CTO de una startup noruega, también creé un equipo de ingeniería desde cero.',
        'Las startups necesitan esa experiencia mucho antes de poder ocupar a un CTO toda la semana. Por eso la ofrezco en porciones.',
      ],
      careerTitle: 'Cómo he llegado aquí',
      milestones: [
        {
          year: '2012',
          title: 'Ingeniero de software',
          description:
            'Aplicaciones web y sistemas backend, aprendiendo qué hace que el software dure.',
        },
        {
          year: '2016',
          title: 'Responsable de desarrollo',
          description:
            'Dirigí equipos que construían plataformas reguladas y de mucho tráfico en iGaming.',
        },
        {
          year: '2019',
          title: 'CTO y Head of Engineering',
          description:
            'Hice crecer equipos bajo una normativa estricta en iGaming, y creé uno desde cero en una startup.',
        },
        {
          year: '2026',
          title: 'Jerna Digital',
          description:
            'La misma experiencia, para startups, en la cantidad que necesitan.',
        },
      ],
      approachTitle: 'Cómo trabajo',
      approach: [
        {
          title: 'Me remango',
          description:
            'Me meto en el código y en las revisiones con tu equipo. Te llevas algo más que consejos.',
        },
        {
          title: 'Mejor lanzar que planificar',
          description:
            'Un plan corto y pronto algo real delante de los usuarios. Se aprende más así que con otro mes de planificación.',
        },
        {
          title: 'Hablo claro',
          description:
            'Sabrás qué cuesta una decisión técnica, qué ganas con ella y qué pasa si esperas. Y tus desarrolladores sabrán por qué le importa al negocio.',
        },
        {
          title: 'Lo dejo todo en tus manos',
          description:
            'Tu equipo aprende mientras trabajamos y las decisiones quedan por escrito, para que nada dependa de que yo esté.',
        },
      ],
      previewBody:
        'He pasado la mayor parte de mi carrera creando productos y haciendo crecer equipos en iGaming, con mucho tráfico y una normativa estricta. Ahora las startups cuentan con esa experiencia, y con alguien que se mete en el código, sin contratar a un CTO a tiempo completo.',
      link: 'Más sobre mí',
    },
    portfolio: {
      title: 'Lo que he creado y dirigido.',
      intro:
        'Consejo a un CEO antes de un gran salto, un equipo que creé como CTO y un proyecto personal que llevé de la idea al lanzamiento, con las decisiones que hay detrás de cada uno.',
      homeTitle: 'Cuánto CTO necesitaban',
      viewCase: 'Leer el caso',
      backToAll: 'Todos los proyectos',
      visit: 'Visitar la web',
      code: 'Ver el código',
      earlierTitle: 'El resto ocurrió en empresas más grandes.',
      earlierBody:
        'Mis años en plataformas reguladas y de mucho tráfico en iGaming no vienen con un enlace público. Te lo cuento cuando quieras.',
      earlierLink: 'Ver mi trayectoria',
    },
    contact: {
      title: 'Reserva media hora gratis.',
      intro:
        'Cuéntame dónde te has atascado. Elige hora en mi calendario y queda reservada, sin cruzar emails.',
      booking: {
        card: 'Elige día y hora',
        details: 'Videollamada de 30 minutos · Gratis',
        cta: 'Ver horas libres',
        note: 'El calendario de reservas es de Google y solo se carga cuando lo abres.',
        title: 'Elige una hora',
        frameTitle: 'Calendario de reservas',
        fallback: '¿No ves el calendario? Ábrelo en otra pestaña',
      },
      formTitle: '¿Prefieres escribir?',
      formIntro: 'Mándame unas líneas. Te respondo en menos de 48 horas.',
      otherWays: 'O escríbeme directamente',
      expectTitle: 'Cómo es la llamada',
      expectations: [
        'Eliges hora y recibes la invitación por email, con el enlace a la videollamada.',
        'Hablamos treinta minutos. No hace falta pitch deck.',
        'Te doy una respuesta sincera, aunque sea «no me necesitas».',
      ],
      privacy:
        'Solo uso tus datos para responderte. Web3Forms entrega el mensaje en mi correo.',
      privacyLink: 'Política de privacidad',
      form: {
        email: 'Email',
        emailPlaceholder: 'tu@empresa.com',
        message: 'Mensaje',
        messagePlaceholder: '¿En qué estás trabajando y qué te está frenando?',
        submit: 'Enviar mensaje',
        sending: 'Enviando...',
        success: 'Mensaje enviado.',
        successSubtitle: 'Te responderé en menos de 48 horas.',
        error: 'No se ha podido enviar.',
        errorSubtitle: 'Inténtalo de nuevo o escríbeme a hello@jerna.digital',
        tryAgain: 'Intentar de nuevo',
        validation: {
          emailRequired: 'El email es obligatorio',
          emailInvalid: 'Introduce un email válido',
          messageRequired: 'El mensaje es obligatorio',
          messageMinLength: 'El mensaje debe tener al menos 10 caracteres',
        },
      },
    },
    call: {
      title: 'La primera media hora es gratis.',
      body: 'Cuéntame dónde estás y adónde quieres llegar. Si no puedo ayudarte, te lo diré.',
      cta: 'Reserva una llamada gratis',
    },
    notFound: {
      title: 'En este plato no hay nada.',
      body: 'La página que buscas no existe o ha cambiado de sitio.',
      link: 'Volver al inicio',
    },
    footer: {
      copyright: '© {year} Jerna Digital',
      privacy: 'Privacidad',
      legalNotice: 'Aviso legal',
      updated: 'Última actualización:',
    },
    themeSwitcher: {
      toggleTheme: 'Cambiar tema',
      light: 'Claro',
      dark: 'Oscuro',
    },
    seo: {
      home: {
        title: 'CTO fraccional y externo para startups',
        description:
          'CTO fraccional o externo y consultoría tecnológica para startups: arquitectura, contratación e IA para que tu equipo vaya más rápido.',
        ogTitle: '¿Cuánto CTO necesitas? CTO fraccional para startups',
      },
      about: {
        title: 'Jose Escobar, CTO fraccional',
        description:
          'Jose Escobar dirigió equipos de ingeniería en iGaming, fue CTO de una startup noruega y hoy es CTO fraccional para startups, en remoto.',
        ogTitle: 'Jose Escobar: de ingeniero a CTO fraccional',
      },
      services: {
        title: 'Servicios de CTO fraccional para startups',
        description:
          'Auditoría técnica y due diligence, adopción de IA para equipos de desarrollo, gestión de equipos y CTO fraccional para startups.',
        ogTitle: 'CTO fraccional, auditorías técnicas e IA para tu equipo',
      },
      contact: {
        title: 'Llamada gratis de 30 minutos con un CTO',
        description:
          '¿Necesitas una auditoría técnica, un CTO fraccional o un equipo más rápido con IA? Reserva una llamada gratis de 30 minutos o escríbeme.',
        ogTitle: 'Habla con un CTO fraccional: media hora gratis',
      },
      portfolio: {
        title: 'Casos reales: asesoría, equipo y producto',
        description:
          'Tres casos de Jose Escobar, CTO fraccional: asesoría al CEO de Kampaoh, un equipo propio que redujo costes un 55% y un producto de código abierto.',
        ogTitle: 'Asesoría, equipo y producto, por un CTO fraccional',
      },
      privacy: {
        title: 'Política de privacidad',
        description:
          'Qué hace Jerna Digital con tus datos: sin analítica ni publicidad, y tu contacto solo se usa para hablar contigo. Tus derechos y cómo ejercerlos.',
        ogTitle: 'Política de privacidad: tus datos en Jerna Digital',
      },
      legalNotice: {
        title: 'Aviso legal',
        description:
          'Quién está detrás de jerna.digital, para qué sirve la web, cómo puedes usar su contenido y qué ley se aplica. Explicado con claridad.',
        ogTitle: 'Aviso legal: quién está detrás de Jerna Digital',
      },
    },
  },
};

/**
 * Get translations for a specific language.
 * Falls back to English if the language is not found.
 */
export function getTranslations(
  lang: Language = defaultLanguage
): TranslationStrings {
  return translations[lang] ?? translations[defaultLanguage];
}

/**
 * Get the current language from the URL path.
 * Returns the default language if no language prefix is found.
 */
export function getLanguageFromUrl(url: URL): Language {
  const [, langOrPage] = url.pathname.split('/');
  if (langOrPage && langOrPage in languages) {
    return langOrPage as Language;
  }
  return defaultLanguage;
}
