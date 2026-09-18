'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'es' | 'en' | 'zh' | 'pt'

interface Translations {
  nav: {
    inicio: string
    nosotros: string
    productos: string
    maquila: string
    contacto: string
    verCatalogo: string
  }
  hero: {
    badge: string
    title: string
    description: string
    verMinerales: string
    moliendaTerceros: string
  }
  about: {
    title: string
    subtitle: string
    p1: string
    p2: string
    p3: string
    cards: {
      calidad: string
      calidadTooltip: string
      ambiental: string
      ambientalTooltip: string
      familiar: string
      familiarTooltip: string
      experiencia: string
      experienciaTooltip: string
    }
  }
  products: {
    title: string
    subtitle: string
    portfolio: string
    calidad: string
    tagEstrella: string
    tagRendimiento: string
    tagPureza: string
    tagLineaCompleta: string
    aplicaciones: string
    talco: string
    talcoDesc: string
    talcoUses: string[]
    bentonita: string
    bentonitaDesc: string
    bentonitaUses: string[]
    carbonatos: string
    carbonatosDesc: string
    carbonatosUses: string[]
    soluciones: string
    solucionesDesc: string
    solucionesUses: string[]
  }
  maquila: {
    title: string
    subtitle: string
    badge: string
    description1: string
    description2: string
    badges: string[]
  }
  stats: {
    title: string
    subtitle: string
    años: string
    minerales: string
    clientes: string
    provincias: string
  }
  contact: {
    title: string
    subtitle: string
    modalTitle: string
    modalDesc: string
    modalSuccessTitle: string
    modalSuccessDesc: string
    nombre: string
    empresa: string
    email: string
    mineral: string
    mensaje: string
    mensajePlaceholder: string
    enviar: string
    solicitarCotizacion: string
  }
  footer: {
    empresa: string
    contacto: string
    derechos: string
    descripcion: string
    navegacion: string
    minerales: string
    ventas: string
    administracion: string
    ubicacion: string
    mineralesList: string[]
  }
}

const translations: Record<Language, Translations> = {
  es: {
    nav: {
      inicio: 'Inicio',
      nosotros: 'Nosotros',
      productos: 'Minerales',
      maquila: 'Molienda',
      contacto: 'Contacto',
      verCatalogo: 'Ver catálogo',
    },
    hero: {
      badge: 'Molienda y procesamiento de minerales industriales',
      title: 'Molinos Viberti Minerales S.A.',
      description: 'Más de 60 años de Tradición e innovación en la extracción y molienda de minerales industriales en Mendoza.',
      verMinerales: 'Ver minerales',
      moliendaTerceros: 'Molienda a terceros',
    },
    about: {
      title: 'El valor de nuestra TIERRA',
      subtitle: 'nuestra Historia y valores',
      p1: 'Con casi 60 años de trayectoria, Molinos Viberti es una empresa familiar fundada por la visión de nuestro abuelo David y nuestro padre Juan Carlos. En los años 60, trasladaron la empresa a Mendoza en búsqueda de la mejor materia prima para sus operaciones.',
      p2: 'Hoy, Gabriela y Natalia Viberti lideran esta industria con un firme compromiso, manteniendo vivo el legado familiar y asegurando la más alta calidad en el procesamiento y molienda de minerales industriales.',
      p3: 'Priorizamos el cuidado ambiental: trabajamos de forma responsable, recuperando el sistema ecológico de nuestros yacimientos a cielo abierto en Tupungato y garantizando prácticas de minería sostenible.',
      cards: {
        calidad: 'Calidad Superior',
        calidadTooltip: 'Minerales seleccionados de alta pureza.',
        ambiental: 'Conciencia Ambiental',
        ambientalTooltip: 'Minería responsable y regenerativa.',
        familiar: 'Empresa Familiar',
        familiarTooltip: 'Atención dedicada y compromiso real.',
        experiencia: 'Experiencia',
        experienciaTooltip: '60 años perfeccionando nuestros procesos.',
      },
    },
    products: {
      title: 'Nuestros Minerales',
      subtitle: 'Catálogo de productos industriales',
      portfolio: 'Portafolio de Minerales',
      calidad: 'Calidad Garantizada',
      tagEstrella: 'Producto Estrella',
      tagRendimiento: 'Alto Rendimiento',
      tagPureza: 'Pureza Certificada',
      tagLineaCompleta: 'Línea Completa',
      aplicaciones: 'Aplicaciones Industriales',
      talco: 'Talc',
      talcoDesc: 'Magnesio silicato hidratado de alta pureza, ideal para aplicaciones que requieren blancura, suavidad y propiedades lubricantes.',
      talcoUses: ['Cerámica', 'Pinturas y recubrimientos', 'Plásticos', 'Caucho', 'Cosméticos', 'Papel', 'Farmacéuticos'],
      bentonita: 'Bentonita',
      bentonitaDesc: 'Arcilla de alta capacidad de hinchamiento y absorción, esencial para fluidos de perforación, aglomerados y sellados.',
      bentonitaUses: ['Perforación petrolera', 'Fundición', 'Aglomerado de mineral', 'Sellados ambientales', 'Alimentación animal', 'Tratamiento de aguas'],
      carbonatos: 'Carbonatos de Calcio',
      carbonatosDesc: 'Carbonato de calcio molido y clasificado de alta blancura y pureza, para aplicaciones industriales exigentes.',
      carbonatosUses: ['Plásticos y PVC', 'Pinturas', 'Papel', 'Caucho', 'Adhesivos', 'Construcción', 'Alimentos y farmacéuticos'],
      soluciones: 'Soluciones a Medida',
      solucionesDesc: 'Desarrollamos formulaciones personalizadas según las necesidades específicas de cada cliente e industria.',
      solucionesUses: ['Desarrollo de grados especiales', 'Control de granulometría', 'Tratamientos superficiales', 'Mezclas personalizadas', 'Soporte técnico especializado'],
    },
    maquila: {
      title: 'Molienda a Terceros',
      subtitle: 'Servicio de procesamiento industrial',
      badge: 'Servicio Certificado',
      description1: 'Ofrecemos servicio de molienda y procesamiento de minerales para terceros con equipos de última generación y control de calidad riguroso.',
      description2: 'Nuestra planta en Mendoza cuenta con molinos de rodillos, clasificadores dinámicos y sistemas de ensacado automatizado para cumplir con las especificaciones más exigentes.',
      badges: ['Molienda ultrafina (< 10 µm)', 'Clasificación precisa', 'Ensacado Big Bag y 25/50 kg', 'Trazabilidad total', 'Certificados de análisis', 'Logística integrada'],
    },
    stats: {
      title: 'Nuestros Números',
      subtitle: 'Resultados que respaldan nuestra trayectoria',
      años: 'Años de Experiencia',
      minerales: 'Minerales Procesados',
      clientes: 'Clientes Satisfechos',
      provincias: 'Provincias Cubiertas',
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Estamos para ayudarte',
      modalTitle: 'Solicitar Cotización',
      modalDesc: 'Completa el formulario y nuestro equipo comercial te contactará a la brevedad.',
      modalSuccessTitle: '¡Mensaje Enviado!',
      modalSuccessDesc: 'Gracias por contactarnos. Te responderemos en menos de 24 horas hábiles.',
      nombre: 'Nombre y Apellido',
      empresa: 'Empresa',
      email: 'Correo Electrónico',
      mineral: 'Mineral de Interés',
      mensaje: 'Mensaje',
      mensajePlaceholder: 'Cuéntanos tu necesidad: volúmenes, especificaciones, plazos...',
      enviar: 'Enviar Consulta',
      solicitarCotizacion: 'Solicitar Cotización',
    },
    footer: {
      empresa: 'Empresa',
      contacto: 'Contacto',
      derechos: 'Todos los derechos reservados',
      descripcion: 'Más de 60 años de tradición e innovación en la extracción y molienda de minerales industriales en Mendoza, Argentina.',
      navegacion: 'Navegación',
      minerales: 'Minerales',
      ventas: 'Ventas',
      administracion: 'Administración',
      ubicacion: 'Ubicación',
      mineralesList: ['Talc', 'Bentonita', 'Carbonatos de Calcio', 'Soluciones a Medida'],
    },
  },
  en: {
    nav: {
      inicio: 'Home',
      nosotros: 'About Us',
      productos: 'Minerals',
      maquila: 'Milling',
      contacto: 'Contact',
      verCatalogo: 'View Catalog',
    },
    hero: {
      badge: 'Industrial mineral milling and processing',
      title: 'Molinos Viberti Minerales S.A.',
      description: 'Over 60 years of tradition and innovation in the extraction and milling of industrial minerals in Mendoza.',
      verMinerales: 'View Minerals',
      moliendaTerceros: 'Third-party Milling',
    },
    about: {
      title: 'The value of our LAND',
      subtitle: 'our History and Values',
      p1: 'With nearly 60 years of history, Molinos Viberti is a family company founded by the vision of our grandfather David and our father Juan Carlos. In the 1960s, they moved the company to Mendoza in search of the best raw material for their operations.',
      p2: 'Today, Gabriela and Natalia Viberti lead this industry with a strong commitment, keeping the family legacy alive and ensuring the highest quality in industrial mineral processing and milling.',
      p3: 'We prioritize environmental care: we work responsibly, restoring the ecological system of our open-pit deposits in Tupungato and guaranteeing sustainable mining practices.',
      cards: {
        calidad: 'Superior Quality',
        calidadTooltip: 'High-purity selected minerals.',
        ambiental: 'Environmental Awareness',
        ambientalTooltip: 'Responsible and regenerative mining.',
        familiar: 'Family Business',
        familiarTooltip: 'Dedicated attention and real commitment.',
        experiencia: 'Experience',
        experienciaTooltip: '60 years perfecting our processes.',
      },
    },
    products: {
      title: 'Our Minerals',
      subtitle: 'Industrial product catalog',
      portfolio: 'Mineral Portfolio',
      calidad: 'Guaranteed Quality',
      tagEstrella: 'Star Product',
      tagRendimiento: 'High Performance',
      tagPureza: 'Certified Purity',
      tagLineaCompleta: 'Full Product Line',
      aplicaciones: 'Industrial Applications',
      talco: 'Talc',
      talcoDesc: 'High-purity hydrated magnesium silicate, ideal for applications requiring whiteness, softness, and lubricating properties.',
      talcoUses: ['Ceramics', 'Paints and coatings', 'Plastics', 'Rubber', 'Cosmetics', 'Paper', 'Pharmaceuticals'],
      bentonita: 'Bentonite',
      bentonitaDesc: 'High-swelling and absorption capacity clay, essential for drilling fluids, pellets, and sealing.',
      bentonitaUses: ['Oil drilling', 'Foundry', 'Mineral pelletizing', 'Environmental sealing', 'Animal feed', 'Water treatment'],
      carbonatos: 'Calcium Carbonates',
      carbonatosDesc: 'Ground and classified calcium carbonate of high whiteness and purity, for demanding industrial applications.',
      carbonatosUses: ['Plastics and PVC', 'Paints', 'Paper', 'Rubber', 'Adhesives', 'Construction', 'Food and pharmaceuticals'],
      soluciones: 'Custom Solutions',
      solucionesDesc: 'We develop custom formulations according to the specific needs of each client and industry.',
      solucionesUses: ['Special grade development', 'Particle size control', 'Surface treatments', 'Custom blends', 'Specialized technical support'],
    },
    maquila: {
      title: 'Third-party Milling',
      subtitle: 'Industrial processing service',
      badge: 'Certified Service',
      description1: 'We offer mineral milling and processing services for third parties with state-of-the-art equipment and rigorous quality control.',
      description2: 'Our plant in Mendoza features roller mills, dynamic classifiers, and automated bagging systems to meet the most demanding specifications.',
      badges: ['Ultrafine grinding (< 10 µm)', 'Precise classification', 'Big Bag and 25/50 kg bagging', 'Full traceability', 'Analysis certificates', 'Integrated logistics'],
    },
    stats: {
      title: 'Our Numbers',
      subtitle: 'Results that back our trajectory',
      años: 'Years of Experience',
      minerales: 'Minerals Processed',
      clientes: 'Satisfied Clients',
      provincias: 'Provinces Covered',
    },
    contact: {
      title: 'Contact',
      subtitle: 'We are here to help',
      modalTitle: 'Request a Quote',
      modalDesc: 'Fill out the form and our sales team will contact you shortly.',
      modalSuccessTitle: 'Message Sent!',
      modalSuccessDesc: 'Thank you for contacting us. We will respond within 24 business hours.',
      nombre: 'Full Name',
      empresa: 'Company',
      email: 'Email Address',
      mineral: 'Mineral of Interest',
      mensaje: 'Message',
      mensajePlaceholder: 'Tell us your needs: volumes, specifications, deadlines...',
      enviar: 'Send Inquiry',
      solicitarCotizacion: 'Request Quote',
    },
    footer: {
      empresa: 'Company',
      contacto: 'Contact',
      derechos: 'All rights reserved',
      descripcion: 'Over 60 years of tradition and innovation in the extraction and milling of industrial minerals in Mendoza, Argentina.',
      navegacion: 'Navigation',
      minerales: 'Minerals',
      ventas: 'Sales',
      administracion: 'Administration',
      ubicacion: 'Location',
      mineralesList: ['Talc', 'Bentonite', 'Calcium Carbonates', 'Custom Solutions'],
    },
  },
  zh: {
    nav: {
      inicio: '首页',
      nosotros: '关于我们',
      productos: '矿产',
      maquila: '磨粉',
      contacto: '联系',
      verCatalogo: '查看目录',
    },
    hero: {
      badge: '工业矿物磨粉与加工',
      title: 'Molinos Viberti Minerales S.A.',
      description: '在门多萨从事工业矿物开采和磨粉拥有60多年的传统与创新。',
      verMinerales: '查看矿产',
      moliendaTerceros: '第三方磨粉',
    },
    about: {
      title: '我们土地的价值',
      subtitle: '我们的历史与价值观',
      p1: '拥有近60年历史的Molinos Viberti是一家家族企业，由我们的祖父David和父亲Juan Carlos的愿景创立。20世纪60年代，他们将公司迁至门多萨，寻找最优质的原材料用于运营。',
      p2: '如今，Gabriela和Natalia Viberti以坚定的承诺领导着这个行业，延续家族传承，确保工业矿物加工和磨粉的最高质量。',
      p3: '我们重视环境保护：负责任地工作，恢复图潘加托露天矿床的生态系统，保证可持续采矿实践。',
      cards: {
        calidad: '优质品质',
        calidadTooltip: '精选高纯度矿物。',
        ambiental: '环保意识',
        ambientalTooltip: '负责任且可再生的采矿。',
        familiar: '家族企业',
        familiarTooltip: '专注服务与真诚承诺。',
        experiencia: '经验',
        experienciaTooltip: '60年精益求精。',
      },
    },
    products: {
      title: '我们的矿产',
      subtitle: '工业产品目录',
      portfolio: '矿产组合',
      calidad: '品质保证',
      tagEstrella: '明星产品',
      tagRendimiento: '高性能',
      tagPureza: '纯度认证',
      tagLineaCompleta: '全线产品',
      aplicaciones: '工业应用',
      talco: '滑石',
      talcoDesc: '高纯度水合硅酸镁，适用于需要白度、柔软度和润滑性能的应用。',
      talcoUses: ['陶瓷', '涂料', '塑料', '橡胶', '化妆品', '造纸', '医药'],
      bentonita: '膨润土',
      bentonitaDesc: '高膨胀和吸附能力的粘土，钻井液、球团和密封的关键材料。',
      bentonitaUses: ['石油钻探', '铸造', '矿物球团', '环境密封', '动物饲料', '水处理'],
      carbonatos: '碳酸钙',
      carbonatosDesc: '高白度高纯度的研磨分级碳酸钙，满足苛刻的工业应用需求。',
      carbonatosUses: ['塑料和PVC', '涂料', '造纸', '橡胶', '胶粘剂', '建筑', '食品和医药'],
      soluciones: '定制解决方案',
      solucionesDesc: '根据每个客户和行业的具体需求开发定制配方。',
      solucionesUses: ['特殊等级开发', '颗粒度控制', '表面处理', '定制混合', '专业技术支持'],
    },
    maquila: {
      title: '第三方磨粉',
      subtitle: '工业加工服务',
      badge: '认证服务',
      description1: '我们提供最先进设备和严格质量控制的第三方矿物磨粉和加工服务。',
      description2: '我们位于门多萨的工厂配备辊磨机、动态分级机和自动化包装系统，可满足最严格的规格要求。',
      badges: ['超细磨粉 (< 10 µm)', '精准分级', '吨包和25/50公斤包装', '全程追溯', '分析证书', '一体化物流'],
    },
    stats: {
      title: '我们的数据',
      subtitle: '见证我们发展历程的成果',
      años: '经验年限',
      minerales: '加工矿产',
      clientes: '满意客户',
      provincias: '覆盖省份',
    },
    contact: {
      title: '联系我们',
      subtitle: '我们随时为您服务',
      modalTitle: '询价',
      modalDesc: '填写表格，我们的销售团队将尽快与您联系。',
      modalSuccessTitle: '消息已发送！',
      modalSuccessDesc: '感谢您的联系。我们将在24个工作小时内回复。',
      nombre: '姓名',
      empresa: '公司',
      email: '电子邮箱',
      mineral: '感兴趣的矿产',
      mensaje: '留言',
      mensajePlaceholder: '请告诉我们您的需求：数量、规格、交货期...',
      enviar: '发送咨询',
      solicitarCotizacion: '申请报价',
    },
    footer: {
      empresa: '公司',
      contacto: '联系方式',
      derechos: '版权所有',
      descripcion: '在阿根廷门多萨从事工业矿物开采和磨粉拥有60多年的传统与创新。',
      navegacion: '导航',
      minerales: '矿产',
      ventas: '销售',
      administracion: '行政',
      ubicacion: '位置',
      mineralesList: ['滑石', '膨润土', '碳酸钙', '定制解决方案'],
    },
  },
  pt: {
    nav: {
      inicio: 'Início',
      nosotros: 'Sobre Nós',
      productos: 'Minerais',
      maquila: 'Moagem',
      contacto: 'Contato',
      verCatalogo: 'Ver Catálogo',
    },
    hero: {
      badge: 'Moagem e processamento de minerais industriais',
      title: 'Molinos Viberti Minerales S.A.',
      description: 'Mais de 60 anos de tradição e inovação na extração e moagem de minerais industriais em Mendoza.',
      verMinerales: 'Ver Minerais',
      moliendaTerceros: 'Moagem para Terceiros',
    },
    about: {
      title: 'O valor da nossa TERRA',
      subtitle: 'nossa História e Valores',
      p1: 'Com quase 60 anos de trajetória, a Molinos Viberti é uma empresa familiar fundada pela visão do nosso avô David e do nosso pai Juan Carlos. Nos anos 60, transferiram a empresa para Mendoza em busca da melhor matéria-prima para suas operações.',
      p2: 'Hoje, Gabriela e Natalia Viberti lideram esta indústria com um firme compromisso, mantendo vivo o legado familiar e garantindo a mais alta qualidade no processamento e moagem de minerais industriais.',
      p3: 'Priorizamos o cuidado ambiental: trabalhamos de forma responsável, recuperando o sistema ecológico de nossos depósitos a céu aberto em Tupungato e garantindo práticas de mineração sustentável.',
      cards: {
        calidad: 'Qualidade Superior',
        calidadTooltip: 'Minerais selecionados de alta pureza.',
        ambiental: 'Consciência Ambiental',
        ambientalTooltip: 'Mineração responsável e regenerativa.',
        familiar: 'Empresa Familiar',
        familiarTooltip: 'Atenção dedicada e compromisso real.',
        experiencia: 'Experiência',
        experienciaTooltip: '60 anos aperfeiçoando nossos processos.',
      },
    },
    products: {
      title: 'Nossos Minerais',
      subtitle: 'Catálogo de produtos industriais',
      portfolio: 'Portfólio de Minerais',
      calidad: 'Qualidade Garantida',
      tagEstrella: 'Produto Destaque',
      tagRendimiento: 'Alto Rendimento',
      tagPureza: 'Pureza Certificada',
      tagLineaCompleta: 'Linha Completa',
      aplicaciones: 'Aplicações Industriais',
      talco: 'Talc',
      talcoDesc: 'Silicato de magnésio hidratado de alta pureza, ideal para aplicações que exigem brancura, maciez e propriedades lubrificantes.',
      talcoUses: ['Cerâmica', 'Tintas e revestimentos', 'Plásticos', 'Borracha', 'Cosméticos', 'Papel', 'Farmacêuticos'],
      bentonita: 'Bentonita',
      bentonitaDesc: 'Argila de alta capacidade de inchamento e absorção, essencial para fluidos de perfuração, aglomerados e vedação.',
      bentonitaUses: ['Perfuração de petróleo', 'Fundição', 'Aglomeração de minério', 'Vedação ambiental', 'Alimentação animal', 'Tratamento de água'],
      carbonatos: 'Carbonatos de Cálcio',
      carbonatosDesc: 'Carbonato de cálcio moído e classificado de alta brancura e pureza, para aplicações industriais exigentes.',
      carbonatosUses: ['Plásticos e PVC', 'Tintas', 'Papel', 'Borracha', 'Adesivos', 'Construção', 'Alimentos e farmacêuticos'],
      soluciones: 'Soluções Sob Medida',
      solucionesDesc: 'Desenvolvemos formulações personalizadas conforme as necessidades específicas de cada cliente e indústria.',
      solucionesUses: ['Desenvolvimento de graus especiais', 'Controle de granulometria', 'Tratamentos superficiais', 'Misturas personalizadas', 'Suporte técnico especializado'],
    },
    maquila: {
      title: 'Moagem para Terceiros',
      subtitle: 'Serviço de processamento industrial',
      badge: 'Serviço Certificado',
      description1: 'Oferecemos serviço de moagem e processamento de minerais para terceiros com equipamentos de última geração e controle de qualidade rigoroso.',
      description2: 'Nossa planta em Mendoza conta com moinhos de rolos, classificadores dinâmicos e sistemas de ensacamento automatizado para atender às especificações mais exigentes.',
      badges: ['Moagem ultrafina (< 10 µm)', 'Classificação precisa', 'Ensacamento Big Bag e 25/50 kg', 'Rastreabilidade total', 'Certificados de análise', 'Logística integrada'],
    },
    stats: {
      title: 'Nossos Números',
      subtitle: 'Resultados que respaldam nossa trajetória',
      años: 'Anos de Experiência',
      minerales: 'Minerais Processados',
      clientes: 'Clientes Satisfeitos',
      provincias: 'Províncias Cobertas',
    },
    contact: {
      title: 'Contato',
      subtitle: 'Estamos aqui para ajudar',
      modalTitle: 'Solicitar Orçamento',
      modalDesc: 'Preencha o formulário e nossa equipe comercial entrará em contato em breve.',
      modalSuccessTitle: 'Mensagem Enviada!',
      modalSuccessDesc: 'Obrigado por nos contatar. Responderemos em menos de 24 horas úteis.',
      nombre: 'Nome Completo',
      empresa: 'Empresa',
      email: 'E-mail',
      mineral: 'Mineral de Interesse',
      mensaje: 'Mensagem',
      mensajePlaceholder: 'Conte-nos sua necessidade: volumes, especificações, prazos...',
      enviar: 'Enviar Consulta',
      solicitarCotizacion: 'Solicitar Orçamento',
    },
footer: {
      empresa: 'Empresa',
      contacto: 'Contato',
      derechos: 'Todos os direitos reservados',
      descripcion: 'Mais de 60 anos de tradição e inovação na extração e moagem de minerais industriais em Mendoza, Argentina.',
      navegacion: 'Navegação',
      minerales: 'Minerais',
      ventas: 'Vendas',
      administracion: 'Administração',
      ubicacion: 'Localização',
      mineralesList: ['Talc', 'Bentonita', 'Carbonatos de Cálcio', 'Soluções Sob Medida'],
    },
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language | null
    if (saved) setLanguage(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}