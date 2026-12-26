export type ClonedSpeciesKey =
  | 'SHEEP'
  | 'COW'
  | 'CAT'
  | 'MOUSE'
  | 'HORSE'
  | 'FROG'
  | 'DOG'
  | 'MONKEY'
  | 'GOAT'
  | 'RABBIT'
  | 'CAMEL'
  | 'FERRET';

export interface ClonedSpeciesInfo {
  key: ClonedSpeciesKey;
  id: string;
  displayName: string;
  scientificName: string;
  famousExample: string;
  year: number;
  originLocation: string;
  sourceCellExample: string;
  difficultyLevel: number;
  difficultyLabel: string;
  baseSuccessPercent: number;
  gestationLabel: string;
  scienceNote: string;
  historicalStory: string;
  keyTraits: string[];
  imagePath: string;
  accentColor: string;
  badgeShort: string;
}

export interface CytoplasmOption {
  id: string;
  speciesKey: ClonedSpeciesKey;
  title: string;
  shortTrait: string;
  isEnucleated: boolean;
  qualityDelta: number;
  mtDnaTrait: string;
  isTrap: boolean;
  warningNote: string | null;
}

export interface DonorCellOption {
  id: string;
  speciesKey: ClonedSpeciesKey;
  title: string;
  shortTrait: string;
  ploidyLabel: string;
  isDiploid: boolean;
  isG0Synced: boolean;
  qualityDelta: number;
  lookTraitLabel: string;
  coatColor: string;
  accentCoatColor: string;
  isTrap: boolean;
  warningNote: string | null;
}

export interface LookalikeGuessOption {
  key: string;
  id: string;
  badge: string;
  title: string;
  isScientificallyAccurate: boolean;
}

export interface CloneFailureReasonInfo {
  key: string;
  id: string;
  optionText: string;
  shortExplanation: string;
  remediationLessonId: string;
}

export interface CloneWorkshopResult {
  species: ClonedSpeciesInfo;
  cytoplasm: CytoplasmOption;
  donorCell: DonorCellOption;
  succeeded: boolean;
  successChancePercent: number;
  nuclearDnaPercent: number;
  mtDnaPercent: number;
  surrogateDnaPercent: number;
  title: string;
  verdictSummary: string;
  phenotypeNote: string;
  warnings: string[];
  xpEarned: number;
  primaryFailureReason: CloneFailureReasonInfo | null;
}

export const CLONED_SPECIES: ClonedSpeciesInfo[] = [
  {
    key: 'SHEEP',
    id: 'sheep',
    displayName: 'Koyun',
    scientificName: 'Ovis aries',
    famousExample: 'Dolly',
    year: 1996,
    originLocation: 'Roslin Enstitüsü, İskoçya',
    sourceCellExample: 'Yetişkin meme bezi hücresi (2n)',
    difficultyLevel: 1,
    difficultyLabel: 'Kolay',
    baseSuccessPercent: 78,
    gestationLabel: '~148 gün',
    scienceNote: 'Evcil koyun yumurtası dayanıklıdır; G0 eşlemesi ve nakil kurbağaya göre daha toleranslıdır.',
    historicalStory: 'Dolly, yetişkin bir vücut hücresinden klonlanan ilk memeli olarak biyoloji tarihinde çığır açtı. 277 birleştirmeden yalnızca biri sağlıklı doğdu.',
    keyTraits: ['İlk yetişkin memeli klonu', 'Dayanıklı yumurta sitoplazması', 'Yüksek G0 senkronizasyon uyumu', '3 farklı koyunun rol aldığı SCNT modeli'],
    imagePath: '/images/workshop_sheep.jpg',
    accentColor: '#2563EB',
    badgeShort: 'KY',
  },
  {
    key: 'COW',
    id: 'cow',
    displayName: 'Sığır (İnek)',
    scientificName: 'Bos taurus',
    famousExample: 'Noto & Kaga',
    year: 1998,
    originLocation: 'Ishikawa Araştırma Merkezi, Japonya',
    sourceCellExample: 'Yumurta çevresi (kümülüs) ve kulak hücresi',
    difficultyLevel: 2,
    difficultyLabel: 'Kolay–Orta',
    baseSuccessPercent: 68,
    gestationLabel: '~280 gün',
    scienceNote: 'Tarımda yüksek verimli ırkları korumak için denenir; uzun gebelikte plasenta takibi önemlidir.',
    historicalStory: 'Noto ve Kaga, yetişkin bir inekten elde edilen hücrelerle aynı yıl doğan ikiz sığır klonları olarak tarımsal biyoteknolojiyi hızlandırdı.',
    keyTraits: ['Geniş ve dayanıklı yumurta hücresi', 'Uzun gebelik (~9 ay) ve plasenta izlemi', 'Genetik olarak üstün süt/et ırkı koruma', 'İlk büyükbaş yetişkin klon ikizleri'],
    imagePath: '/images/workshop_cow.jpg',
    accentColor: '#0D9488',
    badgeShort: 'SG',
  },
  {
    key: 'GOAT',
    id: 'goat',
    displayName: 'Keçi',
    scientificName: 'Capra hircus',
    famousExample: 'Mira',
    year: 1998,
    originLocation: 'Genzyme Transgenics, ABD',
    sourceCellExample: 'Fetal bağ dokusu (fibroblast) hücresi',
    difficultyLevel: 2,
    difficultyLabel: 'Kolay–Orta',
    baseSuccessPercent: 64,
    gestationLabel: '~150 gün',
    scienceNote: 'Küçükbaşlarda süt yoluyla tıbbi protein üretimi araştırmalarında sıklıkla tercih edilen dayanıklı türdür.',
    historicalStory: 'Mira ve iki kardeşi, sütünde faydalı protein üretebilecek şekilde tasarlanan ilk klon keçiler olarak biyoteknolojide önemli bir adım oldu.',
    keyTraits: ['Koyuna benzer dayanıklı üreme döngüsü', 'Tıbbi protein (biyofarmasötik) araştırmaları', 'Orta süreli gebelik (~5 ay)', 'Genetik çeşitlilik koruma potansiyeli'],
    imagePath: '/images/workshop_goat.jpg',
    accentColor: '#0891B2',
    badgeShort: 'KÇ',
  },
  {
    key: 'CAT',
    id: 'cat',
    displayName: 'Kedi',
    scientificName: 'Felis catus',
    famousExample: 'CC (Copy Cat)',
    year: 2001,
    originLocation: 'Texas A&M Üniversitesi, ABD',
    sourceCellExample: 'Üç renkli (calico) dişi kedi hücresi',
    difficultyLevel: 3,
    difficultyLabel: 'Orta',
    baseSuccessPercent: 58,
    gestationLabel: '~65 gün',
    scienceNote: 'Kürk sürprizi: X-kromozomu inaktivasyonu nedeniyle yavrunun desenleri DNA vericisinden farklı çıkabilir!',
    historicalStory: 'CC (Carbon Copy), üç renkli bir kediden klonlanmasına rağmen kürk deseni genetik ikizinden farklı çıktı ve çevresel/epigenetik etkinin en ünlü kanıtı oldu.',
    keyTraits: ['X-inaktivasyonu nedeniyle farklı kürk deseni', 'Kısa gebelik (~2 ay)', 'DNA aynı olsa da dış görünüş birebir olmayabilir', 'İlk evcil kedi klonu'],
    imagePath: '/images/workshop_cat.jpg',
    accentColor: '#F59E0B',
    badgeShort: 'KD',
  },
  {
    key: 'RABBIT',
    id: 'rabbit',
    displayName: 'Tavşan',
    scientificName: 'Oryctolagus cuniculus',
    famousExample: 'INRA Klonu',
    year: 2002,
    originLocation: 'INRA Araştırma Enstitüsü, Fransa',
    sourceCellExample: 'Yetişkin kümülüs hücresi (2n)',
    difficultyLevel: 3,
    difficultyLabel: 'Orta',
    baseSuccessPercent: 55,
    gestationLabel: '~31 gün',
    scienceNote: 'Yumurta bölünmesi çok hızlı başlar; zamanlama penceresi kısa olduğu için çekirdek transferi hız gerektirir.',
    historicalStory: 'Fransız bilim insanlarının 2002 yılında gerçekleştirdiği başarılı tavşan klonlaması, insan fizyolojisine benzer hastalık modellerinin geliştirilmesine yardımcı oldu.',
    keyTraits: ['Çok kısa gebelik süresi (~1 ay)', 'Hızlı bölünen hassas embriyo', 'Tıbbi ve farmakolojik model organizma', 'Kesin hücre döngüsü zamanlaması ister'],
    imagePath: '/images/workshop_rabbit.jpg',
    accentColor: '#EC4899',
    badgeShort: 'TV',
  },
  {
    key: 'MOUSE',
    id: 'mouse',
    displayName: 'Fare',
    scientificName: 'Mus musculus',
    famousExample: 'Cumulina',
    year: 1997,
    originLocation: 'Hawaii Üniversitesi, ABD',
    sourceCellExample: 'Yumurtalık kümülüs hücresi (2n)',
    difficultyLevel: 3,
    difficultyLabel: 'Orta',
    baseSuccessPercent: 52,
    gestationLabel: '~20 gün',
    scienceNote: 'Yumurta hücresi çok küçüktür; mikropipetle çekirdek transferi yüksek el hassasiyeti gerektirir.',
    historicalStory: 'Cumulina, adını verici hücrenin alındığı kümülüs tabakasından aldı ve ardışık nesiller boyunca başarıyla klonlanan ilk memelilerden biri oldu.',
    keyTraits: ['Çok küçük yumurta hücresi (mikro hassasiyet)', 'En kısa memeli gebeliği (~20 gün)', 'Bilimsel tekrarlanabilirliği yüksek laboratuvar türü', 'Doğal yoldan sağlıklı yavrular doğurdu'],
    imagePath: '/images/workshop_mouse.jpg',
    accentColor: '#6366F1',
    badgeShort: 'FR',
  },
  {
    key: 'HORSE',
    id: 'horse',
    displayName: 'At',
    scientificName: 'Equus caballus',
    famousExample: 'Prometea',
    year: 2003,
    originLocation: 'Cremona Laboratuvarı, İtalya',
    sourceCellExample: 'Yetişkin deri fibroblast hücresi',
    difficultyLevel: 4,
    difficultyLabel: 'Zor',
    baseSuccessPercent: 42,
    gestationLabel: '~340 gün',
    scienceNote: 'Embriyo aktivasyonu hassastır ve uzun gebelik süresinde düşük riski yüksektir.',
    historicalStory: 'Prometea’nın en ilginç özelliği, kendi genetik kopyası olan annesi tarafından dünyaya getirilmiş olmasıdır (DNA vericisi = taşıyıcı anne).',
    keyTraits: ['Uzun gebelik (~11 ay)', 'Kendi ikizini doğuran nadir örnek', 'Embriyo aktivasyonu yüksek özen ister', 'Spor ve nadir at ırklarının korunması'],
    imagePath: '/images/workshop_horse.jpg',
    accentColor: '#B45309',
    badgeShort: 'AT',
  },
  {
    key: 'CAMEL',
    id: 'camel',
    displayName: 'Deve',
    scientificName: 'Camelus dromedarius',
    famousExample: 'Injaz',
    year: 2009,
    originLocation: 'Deve Üreme Merkezi, Dubai',
    sourceCellExample: 'Yetişkin yumurtalık kümülüs hücresi',
    difficultyLevel: 4,
    difficultyLabel: 'Zor',
    baseSuccessPercent: 40,
    gestationLabel: '~390 gün',
    scienceNote: 'Listede en uzun gebelik süresine sahip türdür; çöl iklimi uyumlu dayanıklı ırklar için geliştirilir.',
    historicalStory: 'Arapçada "başarı" anlamına gelen Injaz, dünyanın klonlanan ilk devesi oldu ve 378 günlük zorlu bir gebeliğin ardından sağlıklı doğdu.',
    keyTraits: ['Listede en uzun gebelik (~13 ay)', 'Kurak iklime dayanıklı genotip koruma', 'Nadir olgun yumurta toplama süreci', 'İlk klonlanan tek hörgüçlü deve'],
    imagePath: '/images/workshop_camel.jpg',
    accentColor: '#D97706',
    badgeShort: 'DV',
  },
  {
    key: 'FROG',
    id: 'frog',
    displayName: 'Kurbağa',
    scientificName: 'Xenopus laevis',
    famousExample: 'Xenopus',
    year: 1962,
    originLocation: 'Oxford Üniversitesi, İngiltere',
    sourceCellExample: 'İribaş bağırsak hücresi çekirdeği',
    difficultyLevel: 4,
    difficultyLabel: 'Zor',
    baseSuccessPercent: 36,
    gestationLabel: '~1–3 hafta larva',
    scienceNote: 'Koyundan daha zordur: Suda gelişen yumurtalar sıcaklık değişimine çok hassastır ve anomali oranı yüksektir.',
    historicalStory: 'John Gurdon, 1962’de bir kurbağa iribaşının bağırsak hücresinden canlı kurbağa yetiştirerek Nobel Ödülü’ne uzanan yeniden programlama keşfini yaptı.',
    keyTraits: ['Tarihteki ilk omurgalı çekirdek transferi', 'Sıcaklık ve su kimyasına yüksek hassasiyet', 'Nobel Ödüllü keşfin öncü türü (Gurdon)', 'Yetişkin hücre yerine iribaş hücresi daha başarılı'],
    imagePath: '/images/workshop_frog.jpg',
    accentColor: '#16A34A',
    badgeShort: 'KR',
  },
  {
    key: 'DOG',
    id: 'dog',
    displayName: 'Köpek',
    scientificName: 'Canis lupus familiaris',
    famousExample: 'Snuppy',
    year: 2005,
    originLocation: 'Seul Ulusal Üniversitesi, Güney Kore',
    sourceCellExample: 'Afgan tazısı kulak deri hücresi',
    difficultyLevel: 5,
    difficultyLabel: 'Çok Zor',
    baseSuccessPercent: 28,
    gestationLabel: '~63 gün',
    scienceNote: 'Olgun yumurta yakalamak çok güçtür; Snuppy için binden fazla embriyo denemesi yapılmıştır.',
    historicalStory: '1.095 embriyonun 123 taşıyıcı anneye nakledilmesi sonucunda yalnızca iki yavru doğabildi; bunlardan biri olan Snuppy 10 yıl sağlıklı yaşadı.',
    keyTraits: ['Olgun yumurtaları laboratuvarda yakalamak çok zor', '1.095 embriyodan 1 sağlıklı uzun yaşam örneği', 'Görev/rehber köpek soyunu koruma çalışmaları', 'Yüksek uzmanlık gerektiren zamanlama'],
    imagePath: '/images/workshop_dog.jpg',
    accentColor: '#DC2626',
    badgeShort: 'KP',
  },
  {
    key: 'FERRET',
    id: 'ferret',
    displayName: 'Siyah Ayaklı Gelincik',
    scientificName: 'Mustela nigripes',
    famousExample: 'Elizabeth Ann',
    year: 2020,
    originLocation: 'ABD Balık ve Yaban Hayatı Servisi',
    sourceCellExample: '30 yıl dondurulmuş vahşi doku hücresi',
    difficultyLevel: 5,
    difficultyLabel: 'Çok Zor',
    baseSuccessPercent: 24,
    gestationLabel: '~42 gün',
    scienceNote: 'Nesli tükenme tehlikesi altındaki vahşi türleri dondurulmuş hücrelerle geri kazandırma klonlamasının en önemli örneğidir.',
    historicalStory: 'Elizabeth Ann, 1988 yılında ölen ve hücreleri dondurularak saklanan Willa adlı bir gelinciğin hücrelerinden üretildi; türün genetik çeşitliliğini kurtarmaya yardımcı oluyor.',
    keyTraits: ['Tür koruma amaçlı ilk ABD yerlisi klon', '30 yıllık dondurulmuş hücreden canlı doğum', 'Evcil gelincik yumurtası ve taşıyıcı anne kullanıldı', 'Genetik darboğaza karşı biyoçeşitlilik umudu'],
    imagePath: '/images/workshop_ferret.jpg',
    accentColor: '#0F766E',
    badgeShort: 'GL',
  },
  {
    key: 'MONKEY',
    id: 'monkey',
    displayName: 'Maymun',
    scientificName: 'Macaca fascicularis',
    famousExample: 'Zhong Zhong & Hua Hua',
    year: 2018,
    originLocation: 'Çin Bilimler Akademisi, Şanghay',
    sourceCellExample: 'Fetal makak bağ dokusu (fibroblast)',
    difficultyLevel: 5,
    difficultyLabel: 'Uzman',
    baseSuccessPercent: 19,
    gestationLabel: '~165 gün',
    scienceNote: 'Primat DNA’sı yeniden programlamaya güçlü direnç gösterir; özel epigenetik destek şarttır.',
    historicalStory: 'Zhong Zhong ve Hua Hua, Dolly’den 22 yıl sonra aynı yöntemle klonlanan ilk primatlar oldu. Başarı için özel epigenetik düzenleyici enzimler kullanıldı.',
    keyTraits: ['En zorlu memeli grubu: primatlar', 'Güçlü epigenetik direnç nedeniyle enzim desteği şart', 'Yetişkin yerine fetal hücre kullanımı etkili oldu', 'Nörolojik hastalık araştırmaları için model'],
    imagePath: '/images/workshop_monkey.jpg',
    accentColor: '#7C3AED',
    badgeShort: 'MY',
  },
];

export const CYTOPLASM_POOL: CytoplasmOption[] = [
  {
    "id": "cyto_sheep_white",
    "speciesKey": "SHEEP",
    "title": "Beyaz Koyun Yumurtası",
    "shortTrait": "Taze • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 12,
    "mtDnaTrait": "Beyaz yüzlü koyun mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_sheep_black",
    "speciesKey": "SHEEP",
    "title": "Siyah Yüzlü Koyun Yumurtası",
    "shortTrait": "Taze • Güçlü Mitokondri",
    "isEnucleated": true,
    "qualityDelta": 10,
    "mtDnaTrait": "Siyah yüzlü koyun mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_sheep_unenuc",
    "speciesKey": "SHEEP",
    "title": "Çekirdekli Koyun Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride kaldı",
    "isTrap": true,
    "warningNote": "Enükleasyon yapılmadığı için çifte DNA (3n) oluşur; embriyo gelişemez!"
  },
  {
    "id": "cyto_sheep_aged",
    "speciesKey": "SHEEP",
    "title": "Bekletilmiş Koyun Yumurtası",
    "shortTrait": "Yaşlı • Düşük Enerji",
    "isEnucleated": true,
    "qualityDelta": -22,
    "mtDnaTrait": "Zayıf mitokondri aktivitesi",
    "isTrap": true,
    "warningNote": "Uzun beklemiş sitoplazmada enerji düşüktür; başarı şansı ciddi azalır."
  },
  {
    "id": "cyto_cow_fresh",
    "speciesKey": "COW",
    "title": "Benekli Sığır Yumurtası",
    "shortTrait": "Taze • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 8,
    "mtDnaTrait": "Sığır mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cow_nutrient",
    "speciesKey": "COW",
    "title": "Zengin Sığır Sitoplazması",
    "shortTrait": "Besleyici • Yüksek Enerji",
    "isEnucleated": true,
    "qualityDelta": 12,
    "mtDnaTrait": "Güçlü sığır mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cow_holstein",
    "speciesKey": "COW",
    "title": "Holstein İnek Yumurtası",
    "shortTrait": "Yüksek Uyum • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 10,
    "mtDnaTrait": "Holstein sığır mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cow_damaged",
    "speciesKey": "COW",
    "title": "İnce Zarlı Sığır Yumurtası",
    "shortTrait": "Enükleasyon tamam • İnce zar",
    "isEnucleated": true,
    "qualityDelta": -28,
    "mtDnaTrait": "Sızıntılı sitoplazma",
    "isTrap": true,
    "warningNote": "Yumurta zarı hasarlı olduğunda embriyo bütünlüğünü koruyamaz."
  },
  {
    "id": "cyto_cat_fresh",
    "speciesKey": "CAT",
    "title": "Tekir Kedi Yumurtası",
    "shortTrait": "Taze • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 6,
    "mtDnaTrait": "Tekir kedi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cat_calico",
    "speciesKey": "CAT",
    "title": "Sarman Kedi Sitoplazması",
    "shortTrait": "Olgun • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 9,
    "mtDnaTrait": "Sarman kedi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cat_siamese",
    "speciesKey": "CAT",
    "title": "Siyam Kedi Yumurtası",
    "shortTrait": "Temiz Zar • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 8,
    "mtDnaTrait": "Siyam kedi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_cat_unenuc",
    "speciesKey": "CAT",
    "title": "Çekirdekli Kedi Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Enükleasyon eksik",
    "isTrap": true,
    "warningNote": "Eski kedi çekirdeği çıkarılmadığı için kromozom sayısı bozulur (3n)."
  },
  {
    "id": "cyto_mouse_fresh",
    "speciesKey": "MOUSE",
    "title": "Mikro Fare Yumurtası",
    "shortTrait": "Küçük Hacim • Hassas",
    "isEnucleated": true,
    "qualityDelta": 4,
    "mtDnaTrait": "Fare mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_mouse_lab",
    "speciesKey": "MOUSE",
    "title": "Stabilize Fare Sitoplazması",
    "shortTrait": "Tamponlu • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 10,
    "mtDnaTrait": "Laboratuvar faresi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_mouse_young",
    "speciesKey": "MOUSE",
    "title": "Genç Fare Yumurtası",
    "shortTrait": "Yüksek ATP • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 11,
    "mtDnaTrait": "Genç fare mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_mouse_dry",
    "speciesKey": "MOUSE",
    "title": "Dondurulmuş Fare Yumurtası",
    "shortTrait": "Çözülmüş • Mikro hacim",
    "isEnucleated": true,
    "qualityDelta": -24,
    "mtDnaTrait": "Donma hasarlı mtDNA",
    "isTrap": true,
    "warningNote": "Dondurulup hızlı çözünen mikro yumurtada zar yapısı zedelenebilir."
  },
  {
    "id": "cyto_horse_fresh",
    "speciesKey": "HORSE",
    "title": "Taze At Yumurtası",
    "shortTrait": "Taze • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 5,
    "mtDnaTrait": "At mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_horse_arabian",
    "speciesKey": "HORSE",
    "title": "Güçlü At Sitoplazması",
    "shortTrait": "Aktivasyon Destekli ✓",
    "isEnucleated": true,
    "qualityDelta": 11,
    "mtDnaTrait": "Seçkin at mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_horse_cool",
    "speciesKey": "HORSE",
    "title": "Soğutulmuş At Sitoplazması",
    "shortTrait": "Korumalı • Düşük Hız",
    "isEnucleated": true,
    "qualityDelta": -8,
    "mtDnaTrait": "Yavaşlamış at mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_horse_unenuc",
    "speciesKey": "HORSE",
    "title": "Çekirdekli At Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride kaldı",
    "isTrap": true,
    "warningNote": "At yumurtasında enükleasyon atlanırsa çifte DNA nedeniyle bölünme durur."
  },
  {
    "id": "cyto_frog_fresh",
    "speciesKey": "FROG",
    "title": "Soğuk-Dengeli Kurbağa Yumurtası",
    "shortTrait": "Suda Hassas • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 6,
    "mtDnaTrait": "Kurbağa mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_frog_pure",
    "speciesKey": "FROG",
    "title": "Filtreli Xenopus Yumurtası",
    "shortTrait": "Temiz Su • +10 Uyum",
    "isEnucleated": true,
    "qualityDelta": 10,
    "mtDnaTrait": "Xenopus mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_frog_mineral",
    "speciesKey": "FROG",
    "title": "Mineral Dengeli Su Yumurtası",
    "shortTrait": "pH 7.0 • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 9,
    "mtDnaTrait": "Dengeli kurbağa mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_frog_warm",
    "speciesKey": "FROG",
    "title": "Sıcak Kurbağa Yumurtası",
    "shortTrait": "28°C suda bekletilmiş",
    "isEnucleated": true,
    "qualityDelta": -26,
    "mtDnaTrait": "Isıdan yıpranmış kurbağa mtDNA",
    "isTrap": true,
    "warningNote": "Kurbağa yumurtaları sıcağa çok hassastır; zar bozulması riski yüksektir."
  },
  {
    "id": "cyto_dog_fresh",
    "speciesKey": "DOG",
    "title": "Olgun Köpek Yumurtası",
    "shortTrait": "Nadir • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 4,
    "mtDnaTrait": "Köpek mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_dog_prime",
    "speciesKey": "DOG",
    "title": "Tam Zamanlı Köpek Yumurtası",
    "shortTrait": "Metafaz II • +11 Uyum",
    "isEnucleated": true,
    "qualityDelta": 11,
    "mtDnaTrait": "Seçkin köpek mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_dog_lab",
    "speciesKey": "DOG",
    "title": "Destekli Köpek Sitoplazması",
    "shortTrait": "Oksijenli • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 8,
    "mtDnaTrait": "Oksijenli köpek mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_dog_unripe",
    "speciesKey": "DOG",
    "title": "Erken Evre Köpek Yumurtası",
    "shortTrait": "Olgunlaşmamış • Nadir",
    "isEnucleated": true,
    "qualityDelta": -24,
    "mtDnaTrait": "Yetersiz olgunluk",
    "isTrap": true,
    "warningNote": "Köpeklerde yumurta olgunlaşması çok zor yakalanır; ham yumurta bölünmeyi başlatamaz."
  },
  {
    "id": "cyto_monkey_fresh",
    "speciesKey": "MONKEY",
    "title": "Destekli Maymun Yumurtası",
    "shortTrait": "Epigenetik Destekli ✓",
    "isEnucleated": true,
    "qualityDelta": 12,
    "mtDnaTrait": "Maymun mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_monkey_hdac",
    "speciesKey": "MONKEY",
    "title": "Enzim Takviyeli Makak Yumurtası",
    "shortTrait": "Yeniden Programlama ✓",
    "isEnucleated": true,
    "qualityDelta": 14,
    "mtDnaTrait": "Güçlü makak mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_monkey_plain",
    "speciesKey": "MONKEY",
    "title": "Desteksiz Maymun Yumurtası",
    "shortTrait": "Standart • Enzimsiz",
    "isEnucleated": true,
    "qualityDelta": -10,
    "mtDnaTrait": "Standart maymun mtDNA (~%1)",
    "isTrap": true,
    "warningNote": "Primat DNA’sı destekleyici enzim olmadan zor yeniden programlanır."
  },
  {
    "id": "cyto_monkey_unenuc",
    "speciesKey": "MONKEY",
    "title": "Çekirdekli Makak Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride",
    "isTrap": true,
    "warningNote": "Enükleasyon yapılmadığında primat embriyosu ilk bölünmede durur."
  },
  // GOAT (4)
  {
    "id": "cyto_goat_fresh",
    "speciesKey": "GOAT",
    "title": "Beyaz Keçi Yumurtası",
    "shortTrait": "Taze • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 10,
    "mtDnaTrait": "Saanen keçi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_goat_alpine",
    "speciesKey": "GOAT",
    "title": "Alp Keçisi Sitoplazması",
    "shortTrait": "Güçlü Zar • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 12,
    "mtDnaTrait": "Alp keçi mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_goat_cooled",
    "speciesKey": "GOAT",
    "title": "Bekletilmiş Keçi Yumurtası",
    "shortTrait": "Düşük Enerji • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": -20,
    "mtDnaTrait": "Zayıf keçi mtDNA",
    "isTrap": true,
    "warningNote": "Bekletilmiş keçi yumurtasında mitokondri enerjisi düşüktür; bölünme yavaşlar."
  },
  {
    "id": "cyto_goat_unenuc",
    "speciesKey": "GOAT",
    "title": "Çekirdekli Keçi Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride",
    "isTrap": true,
    "warningNote": "Enükleasyon yapılmadığı için çifte DNA (3n) oluşur; embriyo gelişemez!"
  },
  // RABBIT (4)
  {
    "id": "cyto_rabbit_fresh",
    "speciesKey": "RABBIT",
    "title": "Taze Tavşan Yumurtası",
    "shortTrait": "Hızlı Bölünme • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 9,
    "mtDnaTrait": "Yeni Zelanda tavşan mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_rabbit_sync",
    "speciesKey": "RABBIT",
    "title": "Zamanlı Tavşan Sitoplazması",
    "shortTrait": "Metafaz II • +12 Uyum",
    "isEnucleated": true,
    "qualityDelta": 12,
    "mtDnaTrait": "Dengeli tavşan mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_rabbit_aged",
    "speciesKey": "RABBIT",
    "title": "Gecikmiş Tavşan Yumurtası",
    "shortTrait": "Zamanlama Kaçtı • Hassas",
    "isEnucleated": true,
    "qualityDelta": -22,
    "mtDnaTrait": "Yıpranmış sitoplazma",
    "isTrap": true,
    "warningNote": "Tavşan yumurtası zamanlama penceresi çok kısadır; gecikmiş yumurta bölünmeyi aksatır."
  },
  {
    "id": "cyto_rabbit_unenuc",
    "speciesKey": "RABBIT",
    "title": "Çekirdekli Tavşan Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride",
    "isTrap": true,
    "warningNote": "Eski çekirdek çıkarılmadığı için kromozom fazlası (3n) oluşur!"
  },
  // CAMEL (4)
  {
    "id": "cyto_camel_fresh",
    "speciesKey": "CAMEL",
    "title": "Taze Deve Yumurtası",
    "shortTrait": "Dayanıklı • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 8,
    "mtDnaTrait": "Tek hörgüçlü deve mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_camel_desert",
    "speciesKey": "CAMEL",
    "title": "Olgun Deve Sitoplazması",
    "shortTrait": "Yüksek ATP • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 13,
    "mtDnaTrait": "Güçlü deve mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_camel_stress",
    "speciesKey": "CAMEL",
    "title": "Isı Stresli Deve Yumurtası",
    "shortTrait": "Yüksek Sıcaklıkta Beklemiş",
    "isEnucleated": true,
    "qualityDelta": -24,
    "mtDnaTrait": "Stresli mitokondri",
    "isTrap": true,
    "warningNote": "Laboratuvarda ısı kontrolü bozulduğunda deve yumurtası canlılığını hızla kaybeder."
  },
  {
    "id": "cyto_camel_unenuc",
    "speciesKey": "CAMEL",
    "title": "Çekirdekli Deve Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride",
    "isTrap": true,
    "warningNote": "Enükleasyon yapılmadan yeni DNA eklenirse 3n embriyo gelişemez!"
  },
  // FERRET (4)
  {
    "id": "cyto_ferret_domestic",
    "speciesKey": "FERRET",
    "title": "Evcil Gelincik Yumurtası",
    "shortTrait": "Tür Koruma Uyumlu • Enükleasyon ✓",
    "isEnucleated": true,
    "qualityDelta": 11,
    "mtDnaTrait": "Evcil gelincik mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_ferret_prime",
    "speciesKey": "FERRET",
    "title": "Seçkin Gelincik Sitoplazması",
    "shortTrait": "Taze • Yüksek Mitokondri",
    "isEnucleated": true,
    "qualityDelta": 14,
    "mtDnaTrait": "Güçlü gelincik mtDNA (~%1)",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cyto_ferret_unripe",
    "speciesKey": "FERRET",
    "title": "Olgunlaşmamış Gelincik Yumurtası",
    "shortTrait": "Erken Evre • Nadir",
    "isEnucleated": true,
    "qualityDelta": -24,
    "mtDnaTrait": "Yetersiz olgunluk",
    "isTrap": true,
    "warningNote": "Ham yumurta sitoplazması 30 yıllık dondurulmuş DNA’yı yeniden programlamakta zorlanır."
  },
  {
    "id": "cyto_ferret_unenuc",
    "speciesKey": "FERRET",
    "title": "Çekirdekli Gelincik Yumurtası",
    "shortTrait": "Çekirdek mevcut (doğal)",
    "isEnucleated": false,
    "qualityDelta": -100,
    "mtDnaTrait": "Eski çekirdek içeride",
    "isTrap": true,
    "warningNote": "Enükleasyon eksik kaldığında 3n kromozom oluşur ve embriyo durur."
  }
];

export const DONOR_CELL_POOL: DonorCellOption[] = [
  {
    "id": "cell_sheep_white_g0",
    "speciesKey": "SHEEP",
    "title": "Beyaz Koyun Meme Hücresi",
    "shortTrait": "2n • G0 ✓ • Dolly Tipi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Beyaz yüzlü koyun",
    "coatColor": "#F3F4F6",
    "accentCoatColor": "#D1D5DB",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_sheep_black_g0",
    "speciesKey": "SHEEP",
    "title": "Siyah Yüzlü Koyun Deri Hücresi",
    "shortTrait": "2n • G0 ✓ • Sağlam",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Siyah yüzlü koyun",
    "coatColor": "#374151",
    "accentCoatColor": "#E5E7EB",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_sheep_dividing",
    "speciesKey": "SHEEP",
    "title": "Aktif Bölünen Koyun Hücresi",
    "shortTrait": "2n • G2/M (bölünen evre)",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -22,
    "lookTraitLabel": "Koyun embriyosu",
    "coatColor": "#E5E7EB",
    "accentCoatColor": "#F59E0B",
    "isTrap": true,
    "warningNote": "Hücre G0 dinlenme evresinde olmadığı için DNA eşlemesi bozulabilir."
  },
  {
    "id": "cell_sheep_gamete",
    "speciesKey": "SHEEP",
    "title": "Koyun Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Klonlamada tam (2n) vücut hücresi gerekir; n kromozomlu üreme hücresi yetersizdir!"
  },
  {
    "id": "cell_cow_spotted",
    "speciesKey": "COW",
    "title": "Benekli İnek Deri Hücresi",
    "shortTrait": "2n • G0 ✓",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Siyah-beyaz benekli sığır",
    "coatColor": "#F9FAFB",
    "accentCoatColor": "#1F2937",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cow_ear_g0",
    "speciesKey": "COW",
    "title": "Kahverengi İnek Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Dayanıklı",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Kahverengi dağ sığırı",
    "coatColor": "#92400E",
    "accentCoatColor": "#FDE68A",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cow_fibroblast",
    "speciesKey": "COW",
    "title": "Buzağı Bağ Dokusu Hücresi",
    "shortTrait": "2n • G0 ✓ • Genç DNA",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 11,
    "lookTraitLabel": "Açık krem buzağı",
    "coatColor": "#F3E8D2",
    "accentCoatColor": "#78350F",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cow_gamete",
    "speciesKey": "COW",
    "title": "Sığır Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Klonlamada tam (2n) vücut hücresi şarttır; n kromozomlu üreme hücresi kullanılamaz!"
  },
  {
    "id": "cell_cat_calico",
    "speciesKey": "CAT",
    "title": "Üç Renkli Kedi Hücresi",
    "shortTrait": "2n • G0 ✓ • Kürk Sürprizi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 8,
    "lookTraitLabel": "Tekir / farklı benekli kedi",
    "coatColor": "#F59E0B",
    "accentCoatColor": "#78350F",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cat_tabby_g0",
    "speciesKey": "CAT",
    "title": "Tekir Kedi Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Sağlam",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 11,
    "lookTraitLabel": "Çizgili gri-kahve tekir kedi",
    "coatColor": "#9CA3AF",
    "accentCoatColor": "#374151",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cat_black_g0",
    "speciesKey": "CAT",
    "title": "Siyah Kedi Deri Hücresi",
    "shortTrait": "2n • G0 ✓ • Temiz",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 9,
    "lookTraitLabel": "Parlak siyah kedi",
    "coatColor": "#1F2937",
    "accentCoatColor": "#FBBF24",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_cat_old",
    "speciesKey": "CAT",
    "title": "Kedi Bölünen Doku Hücresi",
    "shortTrait": "2n • G2/M (bölünen evre)",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -22,
    "lookTraitLabel": "Zayıf kedi embriyosu",
    "coatColor": "#D97706",
    "accentCoatColor": "#DC2626",
    "isTrap": true,
    "warningNote": "G0 senkronizasyonu olmayan yaşlı kedi hücresi DNA kopyalama hatası üretir."
  },
  {
    "id": "cell_mouse_albino",
    "speciesKey": "MOUSE",
    "title": "Albino Fare Kuyruk Hücresi",
    "shortTrait": "2n • G0 ✓",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 8,
    "lookTraitLabel": "Bembeyaz albino fare",
    "coatColor": "#FFFFFF",
    "accentCoatColor": "#FDA4AF",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_mouse_cumulus",
    "speciesKey": "MOUSE",
    "title": "Cumulina Tipi Küme Hücresi",
    "shortTrait": "2n • G0 ✓ • Yüksek Uyum",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Açık kahve laboratuvar faresi",
    "coatColor": "#D6B598",
    "accentCoatColor": "#78350F",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_mouse_gamete",
    "speciesKey": "MOUSE",
    "title": "Fare Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "n kromozomlu üreme hücresi tek başına tam fare DNA planını sağlayamaz."
  },
  {
    "id": "cell_horse_chestnut",
    "speciesKey": "HORSE",
    "title": "Kestane At Deri Hücresi",
    "shortTrait": "2n • G0 ✓",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 8,
    "lookTraitLabel": "Kestane kahverengi at",
    "coatColor": "#92400E",
    "accentCoatColor": "#451A03",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_horse_white",
    "speciesKey": "HORSE",
    "title": "Kır At Bağ Dokusu Hücresi",
    "shortTrait": "2n • G0 ✓ • Sağlam",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 11,
    "lookTraitLabel": "Beyaz-gümüş kır at",
    "coatColor": "#E5E7EB",
    "accentCoatColor": "#6B7280",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_horse_stressed",
    "speciesKey": "HORSE",
    "title": "At Bölünen Hücresi (G2)",
    "shortTrait": "2n • G2 evresi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -20,
    "lookTraitLabel": "Kestane at embriyosu",
    "coatColor": "#78350F",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "At klonlamasında hücrenin G0 evresinde olmaması düşük riskini artırır."
  },
  {
    "id": "cell_frog_tadpole",
    "speciesKey": "FROG",
    "title": "Kurbağa İribaş Hücresi",
    "shortTrait": "2n • G0 ✓ • Daha Uyumlu",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Zeytin yeşili su kurbağası",
    "coatColor": "#22C55E",
    "accentCoatColor": "#14532D",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_frog_intestine",
    "speciesKey": "FROG",
    "title": "İribaş Bağırsak Hücresi",
    "shortTrait": "2n • Gurdon Tipi ✓",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Parlak yeşil Xenopus kurbağası",
    "coatColor": "#4ADE80",
    "accentCoatColor": "#166534",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_frog_adult",
    "speciesKey": "FROG",
    "title": "Yetişkin Kurbağa Deri Hücresi",
    "shortTrait": "2n • Yetişkin farklılaşmış",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -18,
    "lookTraitLabel": "Benekli yeşil kurbağa",
    "coatColor": "#15803D",
    "accentCoatColor": "#84CC16",
    "isTrap": true,
    "warningNote": "Yetişkin kurbağa hücresinin çekirdeğini başa döndürmek iribaşa göre çok daha zordur."
  },
  {
    "id": "cell_frog_gamete",
    "speciesKey": "FROG",
    "title": "Kurbağa Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Kurbağa klonlamasında da tam 2n vücut hücresi çekirdeği gerekir!"
  },
  {
    "id": "cell_dog_afghan",
    "speciesKey": "DOG",
    "title": "Uzun Tüylü Köpek Hücresi",
    "shortTrait": "2n • G0 ✓ • Nadir",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 8,
    "lookTraitLabel": "Altın-kahve uzun tüylü köpek",
    "coatColor": "#D97706",
    "accentCoatColor": "#451A03",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_dog_golden",
    "speciesKey": "DOG",
    "title": "Altın Tüylü Köpek Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Güçlü",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 11,
    "lookTraitLabel": "Sarı-altın köpek",
    "coatColor": "#FBBF24",
    "accentCoatColor": "#92400E",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_dog_dividing",
    "speciesKey": "DOG",
    "title": "Bölünen Köpek Hücresi",
    "shortTrait": "2n • G2/M (bölünen evre)",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -18,
    "lookTraitLabel": "Zorlu köpek embriyosu",
    "coatColor": "#B45309",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "Köpek klonlaması zaten çok zordur; G0 dışı hücre başarı şansını kritik seviyeye düşürür."
  },
  {
    "id": "cell_monkey_fetal",
    "speciesKey": "MONKEY",
    "title": "Makak Bağ Dokusu Hücresi",
    "shortTrait": "2n • G0 ✓ • Hassas",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Kahverengi makak maymunu",
    "coatColor": "#78350F",
    "accentCoatColor": "#FDE68A",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_monkey_young",
    "speciesKey": "MONKEY",
    "title": "Genç Makak Fibroblastı",
    "shortTrait": "2n • G0 ✓ • En Yüksek Uyum",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 13,
    "lookTraitLabel": "Açık kahve genç makak",
    "coatColor": "#A16207",
    "accentCoatColor": "#FEF3C7",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_monkey_adult_trap",
    "speciesKey": "MONKEY",
    "title": "Yetişkin Maymun Hücresi",
    "shortTrait": "2n • Yetişkin doku",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -22,
    "lookTraitLabel": "Makak embriyosu",
    "coatColor": "#451A03",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "Yetişkin primat çekirdeği epigenetik direnç yüzünden genç fibroblast kadar iyi yeniden programlanmaz."
  },
  // +1 each for MOUSE, HORSE, DOG, MONKEY so every species has 4 donor cells
  {
    "id": "cell_mouse_skin_g0",
    "speciesKey": "MOUSE",
    "title": "Siyah Fare Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Net Kontrast",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Parlak siyah laboratuvar faresi",
    "coatColor": "#1F2937",
    "accentCoatColor": "#9CA3AF",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_horse_bay_g0",
    "speciesKey": "HORSE",
    "title": "Doru At Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Güçlü DNA",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Koyu doru at",
    "coatColor": "#78350F",
    "accentCoatColor": "#1F2937",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_dog_gamete",
    "speciesKey": "DOG",
    "title": "Köpek Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Köpek klonlamasında da tam 2n vücut hücresi çekirdeği gerekir!"
  },
  {
    "id": "cell_monkey_gamete",
    "speciesKey": "MONKEY",
    "title": "Makak Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Primat klonlamasında n kromozomlu üreme hücresi tek başına yeterli değildir."
  },
  // GOAT (4)
  {
    "id": "cell_goat_mira",
    "speciesKey": "GOAT",
    "title": "Mira Tipi Keçi Fibroblastı",
    "shortTrait": "2n • G0 ✓ • Yüksek Uyum",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Beyaz süt keçisi",
    "coatColor": "#F9FAFB",
    "accentCoatColor": "#CBD5E1",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_goat_brown",
    "speciesKey": "GOAT",
    "title": "Kahve Alp Keçisi Deri Hücresi",
    "shortTrait": "2n • G0 ✓ • Dayanıklı",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Kahverengi Alp keçisi",
    "coatColor": "#92400E",
    "accentCoatColor": "#FDE68A",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_goat_dividing",
    "speciesKey": "GOAT",
    "title": "Bölünen Keçi Hücresi (G2)",
    "shortTrait": "2n • G2/M (bölünen evre)",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -20,
    "lookTraitLabel": "Zayıf keçi embriyosu",
    "coatColor": "#D1D5DB",
    "accentCoatColor": "#F59E0B",
    "isTrap": true,
    "warningNote": "G0 dinlenme evresinde olmayan keçi hücresi DNA eşleme hatası oluşturur."
  },
  {
    "id": "cell_goat_gamete",
    "speciesKey": "GOAT",
    "title": "Keçi Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Klonlamada tam (2n) vücut hücresi gerekir; n üreme hücresi yetersizdir."
  },
  // RABBIT (4)
  {
    "id": "cell_rabbit_white",
    "speciesKey": "RABBIT",
    "title": "Beyaz Tavşan Kümülüs Hücresi",
    "shortTrait": "2n • G0 ✓ • INRA Tipi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 12,
    "lookTraitLabel": "Beyaz Yeni Zelanda tavşanı",
    "coatColor": "#FFFFFF",
    "accentCoatColor": "#F9A8D4",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_rabbit_grey",
    "speciesKey": "RABBIT",
    "title": "Gri Tavşan Kulak Hücresi",
    "shortTrait": "2n • G0 ✓ • Sağlam",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 9,
    "lookTraitLabel": "Gümüş-gri tavşan",
    "coatColor": "#9CA3AF",
    "accentCoatColor": "#374151",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_rabbit_dividing",
    "speciesKey": "RABBIT",
    "title": "Hızlı Bölünen Tavşan Hücresi",
    "shortTrait": "2n • S/G2 evresi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -22,
    "lookTraitLabel": "Kararsız embriyo",
    "coatColor": "#E5E7EB",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "Tavşan embriyoları çok hızlı bölündüğünden G0 dışı hücre başarıyı hızla düşürür."
  },
  {
    "id": "cell_rabbit_gamete",
    "speciesKey": "RABBIT",
    "title": "Tavşan Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "n kromozomlu üreme hücresi tek başına tavşan klonu oluşturamaz."
  },
  // CAMEL (4)
  {
    "id": "cell_camel_injaz",
    "speciesKey": "CAMEL",
    "title": "Injaz Tipi Deve Kümülüs Hücresi",
    "shortTrait": "2n • G0 ✓ • Tarihi Model",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 13,
    "lookTraitLabel": "Açık kum rengi tek hörgüçlü deve",
    "coatColor": "#D6B588",
    "accentCoatColor": "#78350F",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_camel_dark",
    "speciesKey": "CAMEL",
    "title": "Kahve Çöl Devesi Deri Hücresi",
    "shortTrait": "2n • G0 ✓ • Dayanıklı",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Koyu kahve deve",
    "coatColor": "#92400E",
    "accentCoatColor": "#451A03",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_camel_stressed",
    "speciesKey": "CAMEL",
    "title": "Bölünen Deve Hücresi (G2)",
    "shortTrait": "2n • G2 evresi",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -20,
    "lookTraitLabel": "Hassas deve embriyosu",
    "coatColor": "#B45309",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "Uzun deve gebeliğinde G0 eşlemesiz hücre erken düşüğe yol açabilir."
  },
  {
    "id": "cell_camel_gamete",
    "speciesKey": "CAMEL",
    "title": "Deve Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Tam (2n) vücut hücresi olmadan deve klonlaması başlatılamaz."
  },
  // FERRET (4)
  {
    "id": "cell_ferret_willa",
    "speciesKey": "FERRET",
    "title": "Dondurulmuş Vahşi Gelincik Hücresi",
    "shortTrait": "2n • G0 ✓ • 1988 Kriyo Arşiv",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 14,
    "lookTraitLabel": "Krem kürklü siyah yüzlü gelincik",
    "coatColor": "#EFE1C6",
    "accentCoatColor": "#1F2937",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_ferret_young",
    "speciesKey": "FERRET",
    "title": "Kültüre Alınmış Gelincik Fibroblastı",
    "shortTrait": "2n • G0 ✓ • Temiz",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": true,
    "qualityDelta": 10,
    "lookTraitLabel": "Siyah ayaklı bozkır gelinciği",
    "coatColor": "#D6C3A5",
    "accentCoatColor": "#111827",
    "isTrap": false,
    "warningNote": null
  },
  {
    "id": "cell_ferret_dividing",
    "speciesKey": "FERRET",
    "title": "Bölünen Gelincik Hücresi",
    "shortTrait": "2n • G2/M (bölünen evre)",
    "ploidyLabel": "2n",
    "isDiploid": true,
    "isG0Synced": false,
    "qualityDelta": -20,
    "lookTraitLabel": "Zayıf gelincik embriyosu",
    "coatColor": "#92400E",
    "accentCoatColor": "#EF4444",
    "isTrap": true,
    "warningNote": "Nesli tehlike altındaki tür klonlarında G0 eşlemesi atlanırsa başarı kritik seviyeye iner."
  },
  {
    "id": "cell_ferret_gamete",
    "speciesKey": "FERRET",
    "title": "Gelincik Üreme Hücresi (n)",
    "shortTrait": "n • Üreme hücresi",
    "ploidyLabel": "n",
    "isDiploid": false,
    "isG0Synced": false,
    "qualityDelta": -100,
    "lookTraitLabel": "Eksik kromozom",
    "coatColor": "#EF4444",
    "accentCoatColor": "#FCA5A5",
    "isTrap": true,
    "warningNote": "Tür koruma klonlamasında da tam 2n vücut hücresi çekirdeği şarttır."
  }
];

export const LOOKALIKE_GUESSES: LookalikeGuessOption[] = [
  {
    "key": "DONOR_OWNER",
    "id": "donor",
    "badge": "A",
    "title": "Vücut hücresini (DNA) veren canlıya",
    "isScientificallyAccurate": true
  },
  {
    "key": "CYTOPLASM_OWNER",
    "id": "cytoplasm",
    "badge": "B",
    "title": "Sitoplazmayı (yumurtayı) veren canlıya",
    "isScientificallyAccurate": false
  },
  {
    "key": "SURROGATE_MOTHER",
    "id": "surrogate",
    "badge": "C",
    "title": "Embriyoyu büyüten taşıyıcı anneye",
    "isScientificallyAccurate": false
  },
  {
    "key": "RANDOM_LOOK",
    "id": "random",
    "badge": "D",
    "title": "Hiçbirine, tamamen rastgele görünür",
    "isScientificallyAccurate": false
  }
];

export const CLONE_FAILURE_REASONS: CloneFailureReasonInfo[] = [
  {
    "key": "UNENUCLEATED_EGG",
    "id": "unenucleated_egg",
    "optionText": "Yumurtanın eski çekirdeği çıkarılmadığı için fazla DNA (3n) oluştu",
    "shortExplanation": "Enükleasyon yapılmadan yeni çekirdek eklenirse kromozom sayısı 3n olur ve embriyo bölünemez.",
    "remediationLessonId": "video_enucleation"
  },
  {
    "key": "HAPLOID_GAMETE",
    "id": "haploid_gamete",
    "optionText": "Tam (2n) vücut hücresi yerine yarım (n) üreme hücresi kullanıldı",
    "shortExplanation": "Klonlamada döllenme olmadığı için canlının tüm DNA planını taşıyan 2n vücut hücresi şarttır.",
    "remediationLessonId": "video_dna_nucleus"
  },
  {
    "key": "SPECIES_MISMATCH",
    "id": "species_mismatch",
    "optionText": "Sitoplazma ile vücut hücresi farklı hayvan türlerinden seçildi",
    "shortExplanation": "Farklı türlerin yumurta sinyalleri ve mitokondrileri birbiriyle uyum sağlamadığı için gelişim durur.",
    "remediationLessonId": "video_lab_fusion"
  },
  {
    "key": "CELL_NOT_G0",
    "id": "cell_not_g0",
    "optionText": "Vücut hücresi G0 dinlenme evresinde değildi veya yeniden programlanması zordu",
    "shortExplanation": "Hücre bölünmeyi durdurup G0 evresine alınmadığında yeni DNA planı düzgün başlatılamaz.",
    "remediationLessonId": "video_g0_pause"
  },
  {
    "key": "LOW_QUALITY_CELL",
    "id": "low_quality_cell",
    "optionText": "Seçilen yumurta sitoplazması yetersiz olgunlukta, yaşlı veya çevresel stres görmüştü",
    "shortExplanation": "Sağlıklı bir embriyo gelişimi için taze, sağlam zarlı ve enerjisi yüksek sitoplazma gerekir.",
    "remediationLessonId": "video_sheep_a"
  }
];

export const LOOKALIKE_BONUS_XP = 15;
export const FAILURE_QUIZ_BONUS_XP = 10;

export function pickNextRandomSpecies(excludeKey: ClonedSpeciesKey): ClonedSpeciesInfo {
  const candidates = CLONED_SPECIES.filter(s => s.key !== excludeKey);
  if (candidates.length === 0) return CLONED_SPECIES[0];
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function lookalikeFeedbackFor(guessKey: string, donorCell?: DonorCellOption | null): string {
  switch (guessKey) {
    case 'DONOR_OWNER':
      return `Tebrikler, doğru cevap (+${LOOKALIKE_BONUS_XP} Puan)! Klon yavru, çekirdek DNA'sını (%99) veren vücut hücresi sahibine (${donorCell?.lookTraitLabel ?? 'DNA vericisi'}) benzer.`;
    case 'CYTOPLASM_OWNER':
      return "Tam değil: Sitoplazma yalnızca ~%1 mitokondriyal DNA verir. Klon, yumurta vericisine değil vücut hücresi (DNA) sahibine benzer.";
    case 'SURROGATE_MOTHER':
      return "Yaygın yanılgı: Taşıyıcı anne yavruya %0 DNA aktarır; yalnızca gebeliği taşır. Doğru cevap A şıkkıdır.";
    default:
      return "Yanlış: Klon yavrunun görünüşü rastgele değildir; %99 oranında çekirdek DNA'sını veren canlıya benzer.";
  }
}

export function buildFailureQuizOptions(actual: CloneFailureReasonInfo): CloneFailureReasonInfo[] {
  const distractors = CLONE_FAILURE_REASONS.filter(r => r.key !== actual.key);
  const shuffledDistractors = [...distractors].sort(() => Math.random() - 0.5).slice(0, 3);
  return [...shuffledDistractors, actual].sort(() => Math.random() - 0.5);
}

export function evaluateClone(
  selectedSpecies: ClonedSpeciesInfo,
  cytoplasm: CytoplasmOption,
  donorCell: DonorCellOption,
): CloneWorkshopResult {
  const warnings: string[] = [];
  let fatalReason: string | null = null;
  let primaryFailure: CloneFailureReasonInfo | null = null;

  const findFailure = (key: string) => CLONE_FAILURE_REASONS.find(f => f.key === key) ?? CLONE_FAILURE_REASONS[0];

  if (!cytoplasm.isEnucleated) {
    fatalReason = 'Yumurtanın eski çekirdeği çıkarılmadığı için 3n kromozom oluştu ve hücre bölünemedi.';
    primaryFailure = findFailure('UNENUCLEATED_EGG');
    warnings.push(cytoplasm.warningNote ?? 'Enükleasyon eksik.');
  }
  if (!donorCell.isDiploid) {
    fatalReason = 'Vücut hücresi yerine n kromozomlu üreme hücresi seçildiği için tam DNA planı oluşamadı.';
    if (!primaryFailure) primaryFailure = findFailure('HAPLOID_GAMETE');
    warnings.push(donorCell.warningNote ?? 'Tam 2n vücut hücresi gerekli.');
  }
  if (cytoplasm.speciesKey !== donorCell.speciesKey) {
    const cSp = CLONED_SPECIES.find(s => s.key === cytoplasm.speciesKey)?.displayName ?? cytoplasm.speciesKey;
    const dSp = CLONED_SPECIES.find(s => s.key === donorCell.speciesKey)?.displayName ?? donorCell.speciesKey;
    fatalReason = `${cSp} sitoplazması ile ${dSp} çekirdeği birbiriyle uyumsuz!`;
    if (!primaryFailure) primaryFailure = findFailure('SPECIES_MISMATCH');
    warnings.push('Farklı türlerin sitoplazma sinyalleri ve mitokondrileri uyuşmadığı için embriyo durur.');
  }
  if (cytoplasm.speciesKey !== selectedSpecies.key || donorCell.speciesKey !== selectedSpecies.key) {
    warnings.push(`Seçtiğin hedef tür (${selectedSpecies.displayName}) ile hücrelerin türü uyuşmuyor.`);
  }
  if (cytoplasm.isTrap && cytoplasm.isEnucleated && cytoplasm.warningNote) {
    warnings.push(cytoplasm.warningNote);
  }
  if (donorCell.isTrap && donorCell.isDiploid && donorCell.warningNote) {
    warnings.push(donorCell.warningNote);
  }

  const donorSpecies = CLONED_SPECIES.find(s => s.key === donorCell.speciesKey) ?? selectedSpecies;
  const chance = fatalReason
    ? 0
    : Math.max(5, Math.min(96, donorSpecies.baseSuccessPercent + cytoplasm.qualityDelta + donorCell.qualityDelta));
  const succeeded = fatalReason === null && chance >= 30;
  if (!succeeded && !primaryFailure) {
    primaryFailure = !donorCell.isG0Synced ? findFailure('CELL_NOT_G0') : findFailure('LOW_QUALITY_CELL');
  }

  let phenotypeNote = '';
  if (donorSpecies.key === 'CAT' && !fatalReason) {
    phenotypeNote = 'Özel Not (CC Kedisi): Kürk rengi genleri aynı olsa da X-inaktivasyonu yüzünden benek düzeni farklı çıkabilir!';
  } else if (donorSpecies.key === 'FROG' && !fatalReason) {
    phenotypeNote = 'Kurbağa Notu: Su ve sıcaklık hassasiyeti nedeniyle kurbağa klonlamak koyuna göre daha zordur.';
  } else if (donorSpecies.key === 'FERRET' && !fatalReason) {
    phenotypeNote = 'Koruma Notu (Elizabeth Ann): 30 yıl dondurulmuş vahşi doku hücresinden canlı klon üreterek nesli tehlikedeki türe genetik çeşitlilik kazandırılır.';
  } else if (cytoplasm.speciesKey === donorCell.speciesKey && succeeded) {
    phenotypeNote = `Görünüm: ${donorCell.lookTraitLabel} (~%99 DNA) • ${cytoplasm.mtDnaTrait}.`;
  } else {
    phenotypeNote = 'Gelişim engellendi — uyumlu ve sağlam hücrelerle yeniden dene!';
  }

  const uniqueWarnings = Array.from(new Set(warnings));
  return {
    species: donorSpecies,
    cytoplasm,
    donorCell,
    succeeded,
    successChancePercent: chance,
    nuclearDnaPercent: fatalReason ? 0 : 99,
    mtDnaPercent: fatalReason ? 0 : 1,
    surrogateDnaPercent: 0,
    title: fatalReason
      ? 'Birleştirme Başarısız!'
      : succeeded
        ? `${donorSpecies.displayName} Klonu Oluştu!`
        : 'Embriyo Gelişimi Çok Zayıf',
    verdictSummary:
      fatalReason ??
      (succeeded
        ? `Tahmini başarı şansı %${chance} (${donorSpecies.difficultyLabel} zorluk). Sağlıklı blastosist aşamasına geçildi!`
        : `Tahmini başarı şansı yalnızca %${chance} kaldı. Daha sağlıklı ve G0 senkron hücreler seçerek oranı artırabilirsin.`),
    phenotypeNote,
    warnings: uniqueWarnings,
    xpEarned: succeeded ? 25 : 0,
    primaryFailureReason: primaryFailure,
  };
}
