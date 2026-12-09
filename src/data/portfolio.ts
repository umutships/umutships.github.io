export type Lang = 'tr' | 'en';
export type ThemeId = 'abyss' | 'daylight' | 'sunset';

export const THEME_OPTIONS: Record<ThemeId, { tr: string; en: string }> = {
  abyss: { tr: 'Gece', en: 'Night' },
  daylight: { tr: 'Aydınlık', en: 'Daylight' },
  sunset: { tr: 'Gün Batımı', en: 'Sunset' },
};

export interface ProjectItem {
  id: string;
  name: string;
  category: 'game' | 'software' | 'linux';
  description: Record<Lang, string>;
  role: Record<Lang, string>;
  stack: string[];
  year: string;
  liveUrl?: string;
  hasLiveBadge?: boolean;
  repoUrl: string;
  repoSlug: string;
  highlights: Record<Lang, string[]>;
  details: Record<Lang, string>;
}

export const PROFILE = {
  name: 'Umut Yavuz',
  handle: 'umutships',
  pronouns: 'he/him',
  tagline: {
    tr: 'Umut Yavuz | Projeler geliştirir ve yayına alır.',
    en: 'Umut Yavuz | I build and ship projects.',
  },
  university: {
    tr: 'Trakya Üniversitesi · Bilişim Sistemleri ve Teknolojileri',
    en: 'Trakya University · Information Systems & Technologies',
  },
  followers: 4,
  following: 10,
  email: '0434umutyavuz@gmail.com',
  website: 'https://klu-shell.pages.dev/',
  websiteLabel: 'klu-shell.pages.dev',
  linkedinUrl: 'https://www.linkedin.com/in/umut-yavuz-bst',
  linkedinLabel: 'in/umut-yavuz-bst',
  githubUrl: 'https://github.com/umutships',
};

export const COPY = {
  tr: {
    nav: {
      about: 'Hakkımda',
      interests: 'İlgi Alanları',
      projects: 'Projeler',
      terminal: 'Terminal',
      contact: 'İletişim',
    },
    bubble: {
      replay: 'Baloncuğu Süz',
      copyEmail: 'E-postayı kopyala',
      copied: 'Kopyalandı',
      openSite: 'Canlı siteye git',
      sendBottle: 'Mesaj Şişesi Bırak',
    },
    banner: {
      subtitle: 'Deniz, origami ve açık kaynak yazılımın kesişim noktası.',
      modeFold: 'Katla',
      modeSail: 'Yüzdür',
      autoFold: 'Katlamayı İzle',
      resetShip: 'Başa Dön',
      foldStepLabel: [
        '1/6 · Düz Kağıt',
        '2/6 · Ortadan Katla',
        '3/6 · Üst Köşeler',
        '4/6 · Denizci Şapkası',
        '5/6 · Kareyi Aç',
        '6/6 · Kağıttan Gemi',
      ],
      sailHint: 'Tıkla veya basılı tutup sürükleyerek gemiye yön ver',
      foldHint: 'Katlamak için tıkla · Yön vermek için basılı tut',
      dockedLabel: 'Limana ulaştı · Süzülmeye devam ediyor',
      voyageUnit: 'mil',
    },
    readme: {
      greeting: 'Merhaba, ben Umut',
      bio1: 'Trakya Üniversitesi Bilişim Sistemleri ve Teknolojileri öğrencisiyim. Linux, oyun geliştirme ve yapay zeka alanlarına derin bir ilgi duyuyorum.',
      bio2: 'Yazılım projeleri geliştiriyor, yeni teknolojileri deneyimliyor ve fikirleri çalışan, pratik ürünlere dönüştürmekten keyif alıyorum.',
      interestsTitle: 'İlgi Alanları',
      interests: [
        {
          area: 'Oyun Geliştirme',
          tools: 'Godot · GDScript',
          note: '2D fizik sistemleri, oyun döngüleri ve çoklu oyun modları.',
        },
        {
          area: 'Linux',
          tools: 'Ubuntu · Özelleştirme · Terminal',
          note: 'Kabuk betikleri, masaüstü ortamı kurgusu ve CLI araçları.',
        },
        {
          area: 'Yapay Zeka Destekli Geliştirme',
          tools: 'Antigravity · Codex · Cursor',
          note: 'Hızlı prototipleme, kod mimarisi ve ajan tabanlı iş akışları.',
        },
      ],
      gameDevTitle: 'Oyun Geliştirme',
      selectedProjectsTitle: 'Seçili Projeler',
      linuxCustomizationTitle: 'Linux & Özelleştirme',
      connectTitle: 'Bağlantılar',
      tableHeaders: {
        project: 'Proje',
        description: 'Açıklama',
        role: 'Rol',
        tech: 'Teknoloji',
      },
      viewDetails: 'İncele',
      liveBadge: 'canlı',
      voyageLogTitle: 'Seyir Defteri & Katkı Haritası',
      voyageLogSubtitle: 'Son 16 haftalık gemi ve kodlama rotası',
      terminalTitle: 'Etkileşimli Güverte Terminali',
      terminalSubtitle: 'Gemiye komut verin veya projeleri sorgulayın (ör. sail, fold, reset, whoami)',
    },
    modal: {
      close: 'Kapat',
      role: 'Rolüm',
      stack: 'Kullandığım Araçlar',
      highlights: 'Öne Çıkanlar',
      visitLive: 'Canlı Projeyi Aç',
      visitRepo: 'GitHub Deposu',
      contactTitle: 'Denize Mesaj Şişesi Bırak',
      contactSubtitle: 'Bir proje fikri, iş birliği veya merhaba demek için doğrudan ulaşabilirsiniz.',
      namePlaceholder: 'Adınız',
      emailPlaceholder: 'E-posta adresiniz',
      messagePlaceholder: 'Mesajınız...',
      sendButton: 'Şişeyi Denize Bırak',
      sentTitle: 'Mesajınız gönderildi',
      sentDesc: 'Mesajınız iletişim servisi tarafından kabul edildi. Doğrudan 0434umutyavuz@gmail.com adresinden de ulaşabilirsiniz.',
    },
    footer: {
      harborNote: 'Sayfa sonu limanı · Kağıttan gemi burada demirler ve dalgalarda hafifçe salınır.',
      sailHere: 'Limana Yüzdür',
      rights: '© 2026 Umut Yavuz · umutships',
    },
  },
  en: {
    nav: {
      about: 'About',
      interests: 'Interests',
      projects: 'Projects',
      terminal: 'Terminal',
      contact: 'Contact',
    },
    bubble: {
      replay: 'Drop Bubble',
      copyEmail: 'Copy email',
      copied: 'Copied',
      openSite: 'Open live site',
      sendBottle: 'Message in a Bottle',
    },
    banner: {
      subtitle: 'Where open-source engineering meets ocean origami.',
      modeFold: 'Fold',
      modeSail: 'Sail',
      autoFold: 'Animate Fold',
      resetShip: 'Reset',
      foldStepLabel: [
        '1/6 · Flat Sheet',
        '2/6 · Half Fold',
        '3/6 · Corner Fold',
        '4/6 · Sailor Hat',
        '5/6 · Diamond Open',
        '6/6 · Paper Ship',
      ],
      sailHint: 'Click or hold & drag the ship to steer anywhere',
      foldHint: 'Click to fold · Hold & drag to steer',
      dockedLabel: 'Docked at shore · Gently bobbing on waves',
      voyageUnit: 'nm',
    },
    readme: {
      greeting: "Hi, I'm Umut",
      bio1: "I'm an Information Systems and Technologies student at Trakya University with a strong interest in Linux, game development, and AI.",
      bio2: 'I build and experiment with software projects, explore emerging technologies, and enjoy turning ideas into practical solutions.',
      interestsTitle: 'Areas of Interest',
      interests: [
        {
          area: 'Game Development',
          tools: 'Godot · GDScript',
          note: '2D physics mechanics, game loops, and multi-mode architectures.',
        },
        {
          area: 'Linux',
          tools: 'Ubuntu · Customization · Terminal',
          note: 'Shell workflows, desktop customization, and terminal tooling.',
        },
        {
          area: 'AI-Assisted Development',
          tools: 'Antigravity · Codex · Cursor',
          note: 'Rapid prototyping, agentic workflows, and clean iteration.',
        },
      ],
      gameDevTitle: 'Game Development',
      selectedProjectsTitle: 'Selected Projects',
      linuxCustomizationTitle: 'Linux & Customization',
      connectTitle: 'Connect',
      tableHeaders: {
        project: 'Project',
        description: 'Description',
        role: 'Role',
        tech: 'Stack',
      },
      viewDetails: 'Details',
      liveBadge: 'live',
      voyageLogTitle: 'Voyage Log & Shipping Activity',
      voyageLogSubtitle: '16-week coding and shipping tide chart',
      terminalTitle: 'Interactive Deck Terminal',
      terminalSubtitle: 'Command the paper ship or inspect projects (try sail, fold, reset, whoami)',
    },
    modal: {
      close: 'Close',
      role: 'Role',
      stack: 'Tech Stack',
      highlights: 'Highlights',
      visitLive: 'Open Live Project',
      visitRepo: 'GitHub Repo',
      contactTitle: 'Send a Message in a Bottle',
      contactSubtitle: 'Reach out directly for collaborations, game dev, or software projects.',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email',
      messagePlaceholder: 'Your message...',
      sendButton: 'Launch Message',
      sentTitle: 'Message set sail',
      sentDesc: 'The contact service accepted your message. You can also reach me at 0434umutyavuz@gmail.com.',
    },
    footer: {
      harborNote: 'Page-end harbor · The paper ship anchors here with a gentle ocean sway.',
      sailHere: 'Sail to Harbor',
      rights: '© 2026 Umut Yavuz · umutships',
    },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tost-flip',
    name: 'Tost Flip',
    category: 'game',
    repoSlug: 'umutships/Tost-Flip-Version-2',
    repoUrl: 'https://github.com/umutships/Tost-Flip-Version-2',
    year: '2025',
    stack: ['Godot', 'GDScript', '2D Physics'],
    description: {
      tr: 'Çoklu oyun modlarına sahip 2D fizik tabanlı oyun',
      en: 'A 2D physics-based game with multiple game modes',
    },
    role: {
      tr: 'Takım lideri ve baş geliştirici (4 kişilik ekip)',
      en: 'Team lead & primary developer (4-person team)',
    },
    highlights: {
      tr: [
        '4 kişilik geliştirme ekibinin teknik koordinasyonu ve görev dağılımı',
        'Godot 2D fizik motoru üzerinde hassas fırlatma ve denge mekanikleri',
        'Modüler sahne yapısıyla birden fazla oyun modunun sorunsuz entegrasyonu',
      ],
      en: [
        'Technical direction and sprint coordination across a 4-person team',
        'Tactile 2D rigid-body physics tuning and collision response in Godot',
        'Modular scene architecture supporting distinct playable game modes',
      ],
    },
    details: {
      tr: 'Tost Flip, Godot ve GDScript kullanılarak geliştirilen, akıcı fizik tepkilerine odaklanan bir 2D beceri oyunudur. Ekip lideri ve ana geliştirici olarak çekirdek fizik döngüsünü, mod geçişlerini ve oynanış hissiyatını tasarladım.',
      en: 'Tost Flip is a 2D skill game built in Godot and GDScript centered around responsive physics interactions. As team lead and primary developer, I architected the core physics loop, mode transitions, and game feel.',
    },
  },
  {
    id: 'klu-shell',
    name: 'KLU Shell',
    category: 'software',
    repoSlug: 'umutships/klu-shell',
    repoUrl: 'https://github.com/umutships/klu-shell',
    year: '2025',
    liveUrl: 'https://klu-shell.pages.dev/',
    hasLiveBadge: true,
    stack: ['TypeScript', 'Linux CLI', 'Git Simulator'],
    description: {
      tr: 'Etkileşimli Linux terminali ve Git öğrenme simülatörü',
      en: 'Interactive Linux terminal and Git learning simulator',
    },
    role: {
      tr: 'Yaratıcı ve tek geliştirici',
      en: 'Creator & solo developer',
    },
    highlights: {
      tr: [
        'Tarayıcı içinde gerçekçi dosya sistemi ve kabuk komut ayrıştırıcısı',
        'Adım adım Git dal (branch), commit ve birleştirme simülasyonları',
        'Kurulum gerektirmeden sıfır sürtünmeyle Linux öğrenme deneyimi',
      ],
      en: [
        'In-browser virtual filesystem and shell command parser',
        'Step-by-step Git branching, commit, and merge visualization',
        'Zero-setup interactive environment tailored for students learning Linux',
      ],
    },
    details: {
      tr: 'KLU Shell, öğrencilerin ve geliştiricilerin gerçek bir sunucuya ihtiyaç duymadan Linux terminal komutlarını ve Git iş akışlarını deneyimleyebilmesi için tasarlanmış web tabanlı bir eğitim simülatörüdür.',
      en: 'KLU Shell is a web-based learning simulator built to let students and developers practice Linux shell commands and Git workflows interactively right in the browser.',
    },
  },
  {
    id: 'qrcard',
    name: 'QRCard',
    category: 'software',
    repoSlug: 'umutships/QRCard',
    repoUrl: 'https://github.com/umutships/QRCard',
    year: '2025',
    liveUrl: 'https://qrcard-eight.vercel.app/',
    hasLiveBadge: true,
    stack: ['Web', 'vCard', 'QR Generator'],
    description: {
      tr: 'Dijital kartvizit ve vCard QR kod oluşturucu',
      en: 'Digital business card and vCard QR generator',
    },
    role: {
      tr: 'Yaratıcı ve geliştirici',
      en: 'Creator & developer',
    },
    highlights: {
      tr: [
        'Tek taramada rehbere eklenebilen standart vCard (.vcf) QR üretimi',
        'Hızlı, sade ve mobil uyumlu dijital kartvizit arayüzü',
        'Anlık önizleme ile kişiselleştirilebilir iletişim kartları',
      ],
      en: [
        'Instant standard vCard (.vcf) QR generation for one-scan contact saving',
        'Fast, clean, mobile-friendly digital business card presentation',
        'Real-time preview for customizable contact profiles',
      ],
    },
    details: {
      tr: 'QRCard, kişisel ve profesyonel iletişim bilgilerini saniyeler içinde dijital kartvizite dönüştüren ve doğrudan telefon rehberine kaydedilebilen vCard QR kodları üreten pratik bir web aracıdır.',
      en: 'QRCard is a lightweight web tool for crafting digital business cards and generating instant vCard QR codes that save directly into mobile contacts.',
    },
  },
  {
    id: 'geodurak',
    name: 'GEODurak',
    category: 'software',
    repoSlug: 'umutships/GEODurak',
    repoUrl: 'https://github.com/umutships/GEODurak',
    year: '2025',
    stack: ['Real-Time', 'Geolocation', 'Queue System'],
    description: {
      tr: 'Gerçek zamanlı taksi durağı ve sıra yönetim sistemi',
      en: 'Real-time taxi stand and queue management system',
    },
    role: {
      tr: 'Geliştirici',
      en: 'Developer',
    },
    highlights: {
      tr: [
        'Durak içi araç sıralamasının canlı ve adil şekilde takibi',
        'Konum tabanlı durak durumu ve anlık güncelleme akışı',
        'Sürücüler ve durak yönetimi için sade, hızlı kontrol ekranı',
      ],
      en: [
        'Live, transparent vehicle queue ordering at taxi stands',
        'Location-aware stand availability and real-time state updates',
        'Streamlined operational interface for drivers and stand dispatchers',
      ],
    },
    details: {
      tr: 'GEODurak, taksi duraklarındaki araç sırasını ve bekleme akışını gerçek zamanlı olarak koordine ederek şeffaf ve hızlı bir durak yönetim deneyimi sunan sistemdir.',
      en: 'GEODurak is a real-time taxi stand and queue management system built to coordinate vehicle dispatch order and live stand status cleanly.',
    },
  },
  {
    id: 'pediatrik-klinik-asistan',
    name: 'Pediatrik Klinik Asistan',
    category: 'software',
    repoSlug: 'umutships/pediatrik-klinik-asistan',
    repoUrl: 'https://github.com/umutships/pediatrik-klinik-asistan',
    year: '2026',
    stack: ['Python', 'Flask', 'RAG'],
    description: {
      tr: 'RAG destekli pediatrik ilaç doz hesaplama ve klinik literatür asistanı',
      en: 'RAG-powered pediatric drug dosage calculator and clinical literature assistant',
    },
    role: {
      tr: 'Ortak geliştirici (Trakya Üniversitesi · Python Programlama)',
      en: 'Co-developer (Trakya University · Python Programming)',
    },
    highlights: {
      tr: [
        'Bilgi getirimli üretim (RAG) yaklaşımı ile 15 literatür kaynağından kanıt arama ve kaynak alıntısı',
        'Parasetamol, ibuprofen ve amoksisilin için yaş ve kiloya göre deterministik Python doz hesaplama',
        'Sonuçları TİTCK KÜB/KT sınırlarıyla karşılaştıran Flask tabanlı web arayüzü',
      ],
      en: [
        'Retrieval-augmented generation (RAG) evidence search across 15 clinical literature sources',
        'Deterministic Python dosage rules by age and weight for paracetamol, ibuprofen, and amoxicillin',
        'Flask web interface comparing outputs against official TİTCK KÜB/KT limits with citations',
      ],
    },
    details: {
      tr: 'Pediatrik Klinik Asistan, seçilmiş pediatrik ilaç kaynaklarını, RAG yaklaşımını ve deterministik Python doz kurallarını bir araya getiren akademik bir araştırma prototipidir. Flask tabanlı arayüzde hem doz hesaplama hem de serbest metinle soru sorma akışları sunar.',
      en: 'Pediatrik Klinik Asistan is an academic research prototype combining curated pediatric pharmacology sources, retrieval-augmented generation (RAG), and deterministic Python dosing rules inside a Flask web interface.',
    },
  },
  {
    id: 'spiderverse-ubuntu',
    name: 'SpiderVerse-Ubuntu',
    category: 'linux',
    repoSlug: 'umutships/SpiderVerse-Ubuntu',
    repoUrl: 'https://github.com/umutships/SpiderVerse-Ubuntu',
    year: '2025',
    stack: ['Ubuntu', 'GNOME', 'Fastfetch'],
    description: {
      tr: 'Spider-Verse temalı Ubuntu masaüstü özelleştirmesi',
      en: 'Spider-Verse-inspired Ubuntu customization',
    },
    role: {
      tr: 'Tasarım ve sistem kurulumu',
      en: 'Theme & system customization',
    },
    highlights: {
      tr: [
        'Kırmızı-siyah yüksek kontrastlı Spider-Verse estetiğinde GNOME kurgusu',
        'Özel ikon paketi, pencere yerleşimi ve masaüstü duvar kağıdı uyumu',
        'Kişiselleştirilmiş Fastfetch sistem bilgisi görseli ve kabuk teması',
      ],
      en: [
        'High-contrast Spider-Verse GNOME desktop theme and layout',
        'Coordinated icon theme, shell styling, and custom wallpapers',
        'Customized Fastfetch terminal banner and visual rice configuration',
      ],
    },
    details: {
      tr: 'SpiderVerse-Ubuntu, Ubuntu masaüstünü Spider-Verse evreninin çizgi roman estetiğiyle baştan aşağı özelleştiren GNOME tema, ikon ve terminal düzenleme projesidir.',
      en: 'SpiderVerse-Ubuntu is a complete Ubuntu desktop customization setup blending GNOME extensions, custom icons, wallpapers, and terminal styling inspired by Spider-Verse.',
    },
  },
  {
    id: 'dotfiles',
    name: 'dotfiles',
    category: 'linux',
    repoSlug: 'umutships/dotfiles',
    repoUrl: 'https://github.com/umutships/dotfiles',
    year: '2025',
    stack: ['Linux', 'Shell', 'Config'],
    description: {
      tr: 'Kişiselleştirilmiş Linux yapılandırması ve terminal kurulumu',
      en: 'Personalized Linux configuration and terminal setup',
    },
    role: {
      tr: 'Sistem sahibi',
      en: 'Maintainer',
    },
    highlights: {
      tr: [
        'Tekrarlanabilir terminal istemi, kısayollar ve kabuk yapılandırmaları',
        'Geliştirici odaklı hızlı iş akışı ve düzenleyici ayarları',
        'Yeni sistemlere kolayca taşınabilen modüler yapılandırma dosyaları',
      ],
      en: [
        'Reproducible shell aliases, prompt styling, and terminal configurations',
        'Developer-centric workflow tweaks and editor dotfiles',
        'Cleanly organized configuration files ready for fresh Linux installs',
      ],
    },
    details: {
      tr: 'dotfiles deposu, günlük Linux ve geliştirme ortamımda kullandığım terminal profillerini, kabuk kısayollarını ve yapılandırma dosyalarını bir arada tutar.',
      en: 'My personal dotfiles repository containing terminal profiles, shell aliases, and Linux environment configurations for fast, consistent setups.',
    },
  },
];
