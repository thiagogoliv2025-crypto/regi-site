export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  content: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type InstagramFallbackPost = {
  mediaType: "image" | "video";
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
};

export type SiteContent = {
  branding: {
    name: string;
    subtitle: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaLink: string;
    imageUrl: string;
  };
  helpTitle: string;
  services: ServiceItem[];
  about: {
    title: string;
    story: string;
    highlight: string;
    imageUrl: string;
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  testimonialsTitle: string;
  testimonials: Testimonial[];
  instagram: {
    title: string;
    profileUrl: string;
    profileLabel: string;
    fallbackPosts: InstagramFallbackPost[];
  };
  faqTitle: string;
  faqs: FAQItem[];
  finalCta: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaLink: string;
  };
  footer: {
    contactEmail: string;
    whatsapp: string;
    instagram: string;
    copyright: string;
  };
};

export const defaultContent: SiteContent = {
  branding: {
    name: "Espaco Lelo",
    subtitle: "Psicanalise clinica para mulheres",
  },
  hero: {
    headline: "Voce nao precisa passar por isso sozinha.",
    subheadline:
      "Psicanalise acolhedora para mulheres que desejam aliviar a ansiedade, fortalecer relacionamentos e reencontrar sua propria voz.",
    ctaLabel: "Agendar sessao",
    ctaLink: "https://wa.me/5500000000000",
    imageUrl:
      "https://images.unsplash.com/photo-1614436163996-25cee5f54290?auto=format&fit=crop&w=900&q=80",
  },
  helpTitle: "Como posso te ajudar",
  services: [
    {
      title: "Ansiedade",
      description: "Aprenda a regular pensamentos e viver com mais leveza.",
      icon: "sparkles",
    },
    {
      title: "Relacionamentos",
      description: "Compreenda padroes afetivos e construa vinculos saudaveis.",
      icon: "heart",
    },
    {
      title: "Maternidade",
      description: "Acolhimento para culpas, exaustao e transformacoes da fase.",
      icon: "baby",
    },
    {
      title: "Autoconhecimento",
      description: "Descubra sua historia e fortalezca sua identidade emocional.",
      icon: "brain",
    },
    {
      title: "Depressao",
      description: "Suporte profissional para atravessar momentos de vazio.",
      icon: "cloud-rain",
    },
    {
      title: "Autoestima",
      description: "Reconstrua sua confianca e retome o protagonismo da vida.",
      icon: "flower",
    },
  ],
  about: {
    title: "Sobre mim",
    story:
      "Sou psicanalista clinica e acredito em um atendimento que une tecnica, escuta sensivel e respeito ao seu tempo. Ao longo da minha trajetoria, acompanhei mulheres em processos de ansiedade, luto e conflitos afetivos, sempre com foco na transformacao real e possivel.",
    highlight:
      "Atendimento online para todo o Brasil, com experiencia em saude emocional feminina e relacionamentos.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  process: {
    title: "Como funciona",
    steps: [
      {
        title: "Primeiro contato",
        description:
          "Voce envia uma mensagem e alinhamos expectativas, horario e formato ideal.",
      },
      {
        title: "Sessao inicial",
        description:
          "Um encontro de acolhimento para entender sua historia e necessidades.",
      },
      {
        title: "Processo terapeutico",
        description:
          "Sessões semanais focadas em elaboracao emocional e mudancas consistentes.",
      },
      {
        title: "Acompanhamento continuo",
        description:
          "Ajustes ao longo da jornada para manter evolucao e autonomia emocional.",
      },
    ],
  },
  testimonialsTitle: "Depoimentos",
  testimonials: [
    {
      name: "Mariana S.",
      role: "Empresaria",
      content:
        "Finalmente me sinto ouvida de verdade. Meu nivel de ansiedade reduziu muito em poucos meses.",
    },
    {
      name: "Carla P.",
      role: "Mae de dois filhos",
      content:
        "As sessoes me ajudaram a reconstruir minha autoestima e melhorar meu casamento.",
    },
    {
      name: "Juliana R.",
      role: "Advogada",
      content:
        "Atendimento acolhedor, sensivel e profundo. Foi um divisor de aguas na minha vida.",
    },
  ],
  instagram: {
    title: "Conteudos no Instagram",
    profileUrl: "https://instagram.com",
    profileLabel: "Ver perfil",
    fallbackPosts: [
      {
        mediaType: "image",
        mediaUrl:
          "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=700&q=80",
        permalink: "https://instagram.com",
      },
      {
        mediaType: "image",
        mediaUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
        permalink: "https://instagram.com",
      },
      {
        mediaType: "image",
        mediaUrl:
          "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=80",
        permalink: "https://instagram.com",
      },
    ],
  },
  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      question: "Quanto tempo dura cada sessao?",
      answer: "As sessoes tem duracao media de 50 minutos.",
    },
    {
      question: "O atendimento e online?",
      answer:
        "Sim. O atendimento e 100% online e feito em plataforma segura e reservada.",
    },
    {
      question: "Quais sao os valores?",
      answer:
        "Os valores sao informados no primeiro contato para alinhar com transparencia.",
    },
    {
      question: "Atende por convenio?",
      answer:
        "Atualmente o atendimento e particular, com possibilidade de recibo para reembolso.",
    },
  ],
  finalCta: {
    title: "Comece hoje o cuidado com sua saude emocional.",
    subtitle:
      "Um processo terapeutico pode ser o primeiro passo para uma vida com mais clareza e paz.",
    ctaLabel: "Agendar sessao",
    ctaLink: "https://wa.me/5500000000000",
  },
  footer: {
    contactEmail: "contato@espacolelo.com",
    whatsapp: "+55 (00) 00000-0000",
    instagram: "@espacolelo",
    copyright: "Espaco Lelo. Todos os direitos reservados.",
  },
};
