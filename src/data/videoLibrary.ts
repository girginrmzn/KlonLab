import type { SimpleRemediationGuide, VideoLesson, VisualDiagramType } from '../types';

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    "id": "video_dolly_full",
    "title": "Koyun Dolly: Baştan Sona Klonlama",
    "shortTitle": "Koyun Dolly Süreci",
    "durationLabel": "2 dk 25 sn",
    "category": "FEATURE_DOLLY",
    "levelLabel": "Türkçe Sesli • Benzetmeli Anlatım",
    "summary": "1996'da dünyayı şaşırtan Dolly'nin üç koyunla nasıl üretildiğini benzetmelerle adım adım izle.",
    "keyTakeaway": "Dolly, yetişkin bir vücut hücresinden klonlanan ilk memelidir; çekirdek DNA'sı B koyunundan gelir.",
    "relatedDiagrams": [
      "DOLLY_MAMMARY",
      "NUCLEAR_TRANSFER",
      "GENETIC_INHERITANCE"
    ],
    "scenes": [
      {
        "id": "dolly_1",
        "title": "1996: Bilim Tarihinde Dönüm Noktası",
        "visualBadge": "ROSLİN • 1996",
        "analogyTag": "Kilitli kitabı yeniden açmak",
        "narrationText": "Bin dokuz yüz doksan altıda İskoçya'daki Roslin Enstitüsü'nde bilim insanları imkânsız sanılanı başardı. Yetişkin bir koyunun meme bezi hücresinden, yani sıradan bir vücut hücresinden, Dolly adlı kuzu doğdu. O güne kadar yalnızca embriyo hücrelerinin yeni bir canlı oluşturabileceği düşünülüyordu.",
        "subtitleText": "1996'da Roslin Enstitüsü'nde yetişkin bir vücut hücresinden ilk memeli klonlandı: Dolly.",
        "durationSeconds": 20,
        "sceneType": "DOLLY_INTRO_1996",
        "photoUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "dolly_2",
        "title": "Sahnede Üç Farklı Koyun Var",
        "visualBadge": "3 KOYUN MODELİ",
        "analogyTag": "Mutfak + Tarif + Fırın",
        "narrationText": "Dolly'nin doğması için üç farklı koyun görev yaptı. A koyunu, yani siyah yüzlü koyun, yumurtayı verdi: buna boş mutfak diyelim. B koyunu, beyaz yüzlü Finn Dorset koyunu, çekirdek DNA'sını verdi: bu yemek tarifi kitabıdır. C koyunu ise taşıyıcı anne olarak embriyoyu rahminde büyüttü: yani sıcak fırın!",
        "subtitleText": "A: Boş mutfak (yumurta) • B: Tarif kitabı (DNA) • C: Sıcak fırın (taşıyıcı anne).",
        "durationSeconds": 15,
        "sceneType": "DOLLY_THREE_SHEEP",
        "photoUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
        "audioUrl": null,
        "startMs": 18420
      },
      {
        "id": "dolly_3",
        "title": "B Koyunu: Meme Hücresi ve G0 Uykusu",
        "visualBadge": "G0 DİNLENME EVRESİ",
        "analogyTag": "Oyunu duraklatıp sıfırlamak",
        "narrationText": "Bilim insanları altı yaşındaki beyaz yüzlü koyunun meme bezinden iki n kromozomlu vücut hücresi aldı. Bu hücre bölünmeye devam ettiği için besini azaltılarak G0 adı verilen dinlenme evresine alındı. Bunu, yeni görev vermeden önce bilgisayarı yeniden başlatma konumuna getirmek gibi düşünebilirsin.",
        "subtitleText": "Meme bezi hücresinin besini azaltıldı ve hücre bölünmeyi durdurarak G0 evresine geçti.",
        "durationSeconds": 14,
        "sceneType": "DOLLY_MAMMARY_G0",
        "photoUrl": "/images/img_sheep_b_somatic_1797085292161.jpg",
        "audioUrl": null,
        "startMs": 38520
      },
      {
        "id": "dolly_4",
        "title": "A Koyunu: Enükleasyon (Çekirdek Çıkarma)",
        "visualBadge": "ENÜKLEASYON",
        "analogyTag": "İçindeki eski çipi çıkarmak",
        "narrationText": "Sıra yumurta hücresine geldi. Siyah yüzlü koyundan alınan olgun yumurtanın kendi çekirdeği, çok ince bir cam mikropipetle çıkarıldı. Bu işleme enükleasyon denir. Böylece yumurtanın kendi DNA'sı devre dışı kaldı; ama sitoplazması ve enerji üreten mitokondrileri canlı kaldı.",
        "subtitleText": "Mikropipetle yumurtanın kendi çekirdeği çıkarıldı; besleyici sitoplazma ve mitokondri kaldı.",
        "durationSeconds": 13,
        "sceneType": "DOLLY_ENUCLEATION_PIPE",
        "photoUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
        "audioUrl": null,
        "startMs": 57780
      },
      {
        "id": "dolly_5",
        "title": "Birleştirme ve Elektrik Kıvılcımı",
        "visualBadge": "SCNT • AKTİVASYON",
        "analogyTag": "Yeni çipi takıp marşa basmak",
        "narrationText": "Şimdi B koyununun çekirdeği, çekirdeksiz yumurta hücresine aktarıldı. Ardından hafif bir elektrik uyarısı verildi. Bu kıvılcım iki işi birden yaptı: Hücreleri kaynaştırdı ve döllenme olmuş gibi embriyo bölünmesini başlattı. İşte bu yönteme Somatik Hücre Çekirdeği Transferi denir.",
        "subtitleText": "B'nin çekirdeği boş yumurtaya aktarıldı; elektrik uyarısı birleşmeyi ve bölünmeyi başlattı.",
        "durationSeconds": 14,
        "sceneType": "DOLLY_FUSION_SPARK",
        "photoUrl": "/images/img_lab_hero_1797085290481.jpg",
        "audioUrl": null,
        "startMs": 76080
      },
      {
        "id": "dolly_6",
        "title": "277 Denemeden Yalnızca 1 Kuzu!",
        "visualBadge": "277 → 29 → 1",
        "analogyTag": "Zorlu eleme hunisi",
        "narrationText": "Klonlama sanıldığı kadar kolay olmadı. İki yüz yetmiş yedi birleştirme denemesi yapıldı. Bunlardan sadece yirmi dokuzu embriyo olarak gelişebildi ve taşıyıcı annelere aktarıldı. Sonunda, bu zorlu huniden yalnızca tek bir sağlıklı kuzu çıktı: Dolly!",
        "subtitleText": "Gerçek sonuç: 277 deneme → 29 embriyo → 1 sağlıklı kuzu (Dolly).",
        "durationSeconds": 13,
        "sceneType": "DOLLY_FUNNEL_277_1",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 94230
      },
      {
        "id": "dolly_7",
        "title": "Dolly Kime Benzedi? (Çekirdek + mtDNA)",
        "visualBadge": "YÜZDE 99 B KOYUNU",
        "analogyTag": "Tarif aynı, mutfak pili farklı",
        "narrationText": "Dolly doğduğunda siyah yüzlü taşıyıcı anneye değil, çekirdek DNA'sını aldığı beyaz yüzlü B koyununa benzedi! Çünkü kalıtsal özelliklerin yaklaşık yüzde doksan dokuzu çekirdek DNA'sından gelir. Küçük bir fark olarak mitokondriyal DNA'sı ise yumurtayı veren A koyunundan geldi.",
        "subtitleText": "Dolly beyaz yüzlü B koyununun genetik kopyasıydı; mitokondri DNA'sı A koyunundan geldi.",
        "durationSeconds": 14,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
        "audioUrl": null,
        "startMs": 109150
      },
      {
        "id": "dolly_8",
        "title": "Telomerler, Yaş ve Etik Tartışmalar",
        "visualBadge": "BİLİM VE ETİK",
        "analogyTag": "Aşınmış ayakkabı bağcığı ucu",
        "narrationText": "Dolly'nin kromozom uçlarındaki koruyucu telomerler beklenenden biraz kısa bulundu; çünkü çekirdek altı yaşındaki yetişkin bir koyundan gelmişti. Bu olay aynı zamanda şu soruyu gündeme getirdi: Bilim insanları bu gücü tedavi için mi kullanmalı, yoksa sınırlar ne olmalı?",
        "subtitleText": "Yetişkin hücre kaynaklı telomer kısalması ve klonlamanın etik sınırları bilim gündemine girdi.",
        "durationSeconds": 12,
        "sceneType": "DOLLY_TELOMERE_ETHICS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 127960
      }
    ],
    "thumbnailUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
    "audioUrl": "/audio/audio_01_dolly.mp3",
    "totalDurationMs": 144528
  },
  {
    "id": "video_sheep_a",
    "title": "A Koyunu: Yumurta Vericisi",
    "shortTitle": "A • Yumurta Vericisi",
    "durationLabel": "50 sn",
    "category": "STAGE_ROLE",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "A koyununun yumurta hücresini boş bir mutfak ve güç kaynağı benzetmesiyle öğren.",
    "keyTakeaway": "A koyunu çekirdek DNA'sı vermez; sitoplazma ve mitokondriyal DNA sağlar.",
    "relatedDiagrams": [
      "SHEEP_A_OOCYTE",
      "ENUCLEATION"
    ],
    "scenes": [
      {
        "id": "a_1",
        "title": "Neden Yumurta Hücresi Gerekir?",
        "visualBadge": "A KOYUNU",
        "analogyTag": "Donanımlı boş mutfak",
        "narrationText": "Yumurta hücresini, içinde tencere, ocak ve bolca malzeme bulunan dev bir mutfak gibi düşün. Yeni bir canlıya başlangıç yapabilmek için bu zengin ortama, yani yumurta sitoplazmasına ihtiyacımız var.",
        "subtitleText": "Yumurta hücresi, embriyonun ilk günleri için gerekli tüm malzemeyi taşıyan dev mutfaktır.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_A_KITCHEN",
        "photoUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "a_2",
        "title": "Eski Tarifi Çıkar: Enükleasyon",
        "visualBadge": "ÇEKİRDEK ÇIKARILIR",
        "analogyTag": "Defteri temizlemek",
        "narrationText": "Ama mutfakta A koyununun kendi yemek tarifi kitabı, yani kendi çekirdeği duruyor. Eğer kopyalamak istediğimiz canlı B koyunuysa, A'nın kendi tarif defterini dışarı çıkarmalıyız. İşte çekirdeği çıkarma işlemine enükleasyon diyoruz.",
        "subtitleText": "A koyununun kendi çekirdek DNA'sı çıkarılır; yoksa yavru A'nın özelliklerini de alır.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_A_EMPTY_NOTEBOOK",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 12170
      },
      {
        "id": "a_3",
        "title": "Sitoplazmadaki Gizli Pil: Mitokondri",
        "visualBadge": "mtDNA KATKISI",
        "analogyTag": "Mutfaktaki hazır pil paketi",
        "narrationText": "Çekirdek çıkarılsa bile yumurtanın içinde enerji üreten mitokondriler kalır. Mitokondrilerin kendi küçük DNA'sı vardır. Bu yüzden doğan kuzu görünüşte B'ye benzer ama enerji pilleri A koyunundan gelir.",
        "subtitleText": "Yumurtada kalan mitokondriler, yavruya küçük bir mitokondriyal DNA katkısı yapar.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_A_BATTERY_MTDNA",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 27980
      },
      {
        "id": "a_4",
        "title": "Özet: A Koyunu Ne Verir?",
        "visualBadge": "HATIRLA",
        "analogyTag": "Boş mutfak + enerji",
        "narrationText": "Kısaca hatırla: A koyunu yavruya çekirdek DNA'sını vermez. Ona büyümeye başlayacağı sitoplazmayı ve enerji üreten mitokondrilerini verir.",
        "subtitleText": "A Koyunu: Sitoplazma + Mitokondri verir | Çekirdek DNA'sı VERMEZ.",
        "durationSeconds": 9,
        "sceneType": "DOLLY_ENUCLEATION_PIPE",
        "photoUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
        "audioUrl": null,
        "startMs": 40770
      }
    ],
    "thumbnailUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
    "audioUrl": "/audio/audio_02_sheep_a.mp3",
    "totalDurationMs": 50064
  },
  {
    "id": "video_sheep_b",
    "title": "B Koyunu: Vücut Hücresi (DNA Vericisi)",
    "shortTitle": "B • Vücut Hücresi",
    "durationLabel": "47 sn",
    "category": "STAGE_ROLE",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Klon kuzunun kime benzeyeceğini belirleyen B koyununu USB bellek ve tarif kitabı benzetmesiyle izle.",
    "keyTakeaway": "Doğan klon kuzu çekirdek DNA'sını B koyunundan alır ve genetik olarak ona benzer.",
    "relatedDiagrams": [
      "SHEEP_B_SOMATIC",
      "G0_SYNCHRONIZATION"
    ],
    "scenes": [
      {
        "id": "b_1",
        "title": "Kopyalanan Bilgi Nereden Gelir?",
        "visualBadge": "B KOYUNU",
        "analogyTag": "Ana tarif kitabı",
        "narrationText": "B koyununu ana yemek tarifi kitabı gibi düşün. Rengi, tüy yapısı ve vücut planının neredeyse tamamı B koyununun sıradan bir vücut hücresi çekirdeğinde yazılıdır.",
        "subtitleText": "Vücut hücresi (somatik hücre), B koyununun tam 2n genetik planını taşır.",
        "durationSeconds": 11,
        "sceneType": "SHEEP_B_RECIPE_BOOK",
        "photoUrl": "/images/img_sheep_b_somatic_1797085292161.jpg",
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "b_2",
        "title": "Neden Meme veya Deri Hücresi Yeterli?",
        "visualBadge": "USB BELLEK GİBİ",
        "analogyTag": "Tüm dosya tek bellekte",
        "narrationText": "Bir insanın ya da koyunun neredeyse her vücut hücresinde aynı tam DNA dosyası vardır. Tıpkı aynı USB belleğin farklı odalardaki bilgisayarlarda durması gibi. Bu yüzden sperm yerine meme bezi hücresi kullanıldı.",
        "subtitleText": "Her vücut hücresinde aynı tam DNA bulunur; bu yüzden üreme hücresi şart değildir.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_B_USB_CODE",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 10170
      },
      {
        "id": "b_3",
        "title": "G0 Uykusu: Duraklat Düğmesi",
        "visualBadge": "G0 EVRESİ",
        "analogyTag": "Oyunu duraklatmak",
        "narrationText": "Aktarım öncesi bu hücreye az besin verilerek G0 dinlenme evresine alınır. Tıpkı bir oyunu duraklatıp ana menüye dönmek gibi. Böylece yumurta hücresi, bu DNA'yı baştan okuyup sıfırdan embriyo yapabilir.",
        "subtitleText": "Besin azaltılınca hücre G0 evresinde dinlenir; DNA yeniden programlanmaya hazır olur.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_B_PAUSE_G0",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 24290
      },
      {
        "id": "b_4",
        "title": "Özet: Klon Kime Benzer?",
        "visualBadge": "HATIRLA",
        "analogyTag": "DNA sahibi = B",
        "narrationText": "Sonuç çok net: Doğan klon kuzu, çekirdek DNA'sını B koyunundan aldığı için yaklaşık yüzde doksan dokuz oranında B koyununun ikizi gibi olur.",
        "subtitleText": "B Koyunu: Çekirdek DNA'sını verir → Klon kuzu B koyununa benzer.",
        "durationSeconds": 9,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
        "audioUrl": null,
        "startMs": 37910
      }
    ],
    "thumbnailUrl": "/images/img_sheep_b_somatic_1797085292161.jpg",
    "audioUrl": "/audio/audio_03_sheep_b.mp3",
    "totalDurationMs": 47448
  },
  {
    "id": "video_lab_fusion",
    "title": "Laboratuvar: Çekirdek Transferi & Aktivasyon",
    "shortTitle": "Lab • Aktarım",
    "durationLabel": "42 sn",
    "category": "STAGE_ROLE",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Mikropipetle çekirdek aktarımını ve elektrik uyarısıyla bölünme başlangıcını gör.",
    "keyTakeaway": "Aktarılan çekirdek elektrik/kimyasal uyarıyla aktifleşir ve mitozla embriyoya dönüşür.",
    "relatedDiagrams": [
      "LAB_CULTURE",
      "NUCLEAR_TRANSFER",
      "ELECTROFUSION_ACTIVATION",
      "EMBRYO_DIVISION"
    ],
    "scenes": [
      {
        "id": "lab_1",
        "title": "Çipi Değiştir: Çekirdek Transferi",
        "visualBadge": "MİKROPİPET",
        "analogyTag": "Yeni çipi kasaya takmak",
        "narrationText": "Laboratuvarı bir tamir atölyesi gibi düşün. İçi boşaltılmış A yumurtasına, B koyununun çekirdeği çok ince cam bir iğneyle nazikçe yerleştirilir. Yeni hafıza çipi artık boş kasadadır.",
        "subtitleText": "B'nin çekirdeği, boşaltılmış A yumurtasına mikroskop altında dikkatle yerleştirilir.",
        "durationSeconds": 11,
        "sceneType": "LAB_SWAP_CHIP",
        "photoUrl": "/images/img_lab_hero_1797085290481.jpg",
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "lab_2",
        "title": "Marşa Bas: Elektriksel Aktivasyon",
        "visualBadge": "ELEKTRİK UYARISI",
        "analogyTag": "Aküye takviye vermek",
        "narrationText": "Sadece parçayı takmak yetmez; hücreye çalış komutu vermek gerekir. Kısa ve ölçülü bir elektrik akımı, tıpkı arabaya marş basmak gibi iki hücreyi kaynaştırır ve bölünmeyi başlatır.",
        "subtitleText": "Küçük bir elektrik uyarısı kaynaşmayı ve embriyo bölünmesini tetikler.",
        "durationSeconds": 11,
        "sceneType": "LAB_JUMP_START",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 11720
      },
      {
        "id": "lab_3",
        "title": "1 → 2 → 4 → Blastosist",
        "visualBadge": "MİTOZ BÖLÜNME",
        "analogyTag": "Kartopu gibi büyüme",
        "narrationText": "Uyarılan tek hücre artık mitozla bölünmeye başlar. İki, dört, sekiz derken yaklaşık bir hafta içinde yüzlerce hücreli minik bir top olur. Buna blastosist evresi denir.",
        "subtitleText": "Hücre 5–7 gün mitoz bölünmeler geçirerek embriyo (blastosist) halini alır.",
        "durationSeconds": 11,
        "sceneType": "LAB_CELL_DIVISION",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 20810
      },
      {
        "id": "lab_4",
        "title": "Sıra Taşıyıcı Anneye Nakilde",
        "visualBadge": "TRANSFER HAZIR",
        "analogyTag": "Fırına vermeye hazır",
        "narrationText": "Embriyo laboratuvarda güvenli boyuta ulaştığında artık kendi başına gelişebileceği sıcak bir ortama, yani taşıyıcı annenin rahmine nakledilmeye hazırdır.",
        "subtitleText": "Gelişen embriyo, taşıyıcı C koyununun rahmine aktarılmak üzere hazırlanır.",
        "durationSeconds": 9,
        "sceneType": "SHEEP_C_GREENHOUSE",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 32320
      }
    ],
    "thumbnailUrl": "/images/img_lab_hero_1797085290481.jpg",
    "audioUrl": "/audio/audio_04_lab.mp3",
    "totalDurationMs": 41784
  },
  {
    "id": "video_sheep_c",
    "title": "C Koyunu: Taşıyıcı Anne",
    "shortTitle": "C • Taşıyıcı Anne",
    "durationLabel": "30 sn",
    "category": "STAGE_ROLE",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Taşıyıcı annenin rolünü sıcak bir sera benzetmesiyle kolayca kavra.",
    "keyTakeaway": "Taşıyıcı anne embriyoyu büyütür ve doğurur; klon kuzuya DNA katkısı YAPMAZ.",
    "relatedDiagrams": [
      "SHEEP_C_SURROGATE"
    ],
    "scenes": [
      {
        "id": "c_1",
        "title": "Sıcak Sera: Embriyoyu Büyütmek",
        "visualBadge": "C KOYUNU",
        "analogyTag": "Bitki için sıcak sera",
        "narrationText": "C koyununu sıcak bir sera gibi düşün. Tohum başka bir bitkiden gelir ama sıcak toprak, su ve koruma seradan sağlanır. C koyunu embriyoya tam olarak bu yaşam ortamını sunar.",
        "subtitleText": "Taşıyıcı anne rahmi, embriyonun güvenle büyüdüğü sıcak bir sera gibidir.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_C_GREENHOUSE",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "c_2",
        "title": "C Koyunu DNA Verir mi? HAYIR!",
        "visualBadge": "SIFIR DNA KATKISI",
        "analogyTag": "Saksı çiçeğin genini değiştirmez",
        "narrationText": "Çok karıştırılan nokta şudur: C koyunu yavruyu karnında taşısa ve doğursa bile kendi DNA'sını vermez. Bir saksı içine ektiğiniz gül tohumunu papatyaya çeviremez!",
        "subtitleText": "C koyunu gebelik sağlar ama yavruya hiçbir genetik DNA vermez.",
        "durationSeconds": 12,
        "sceneType": "SHEEP_C_NO_DNA",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 10740
      },
      {
        "id": "c_3",
        "title": "148 Gün Sonra Doğum",
        "visualBadge": "KLON KUZU",
        "analogyTag": "Sera görevini tamamladı",
        "narrationText": "Koyunlarda gebelik yaklaşık yüz kırk sekiz gün sürer. Doğum zamanı geldiğinde C koyunu dünyaya sağlıklı ama genetik olarak B koyununa benzeyen bir kuzu getirir.",
        "subtitleText": "~148 gün sonunda doğan kuzu, B koyununun genetik kopyasıdır.",
        "durationSeconds": 10,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
        "audioUrl": null,
        "startMs": 19880
      }
    ],
    "thumbnailUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
    "audioUrl": "/audio/audio_05_sheep_c.mp3",
    "totalDurationMs": 30048
  },
  {
    "id": "video_cloning_basics",
    "title": "Klonlama ve Klon Nedir?",
    "shortTitle": "Klonlama",
    "durationLabel": "30 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Klonlamayı bir belgenin fotokopisini çekmeye benzeterek 30 saniyede kavra.",
    "keyTakeaway": "Klonlama genetik kopya üretmektir; oluşan canlıya klon denir.",
    "relatedDiagrams": [
      "CLONING_OVERVIEW",
      "TERMS_CELL_ANATOMY"
    ],
    "scenes": [
      {
        "id": "cb_1",
        "title": "Fotokopi Benzetmesi",
        "visualBadge": "KLONLAMA",
        "analogyTag": "Birebir fotokopi",
        "narrationText": "Bir sayfayı fotokopi makinesine koyduğunda aynı yazıdan yeni bir kopya çıkar. Klonlama da canlı dünyasında benzer DNA bilgisine sahip yeni bir hücre ya da birey üretmektir.",
        "subtitleText": "Klonlama, aynı genetik bilgiye sahip yeni bir kopya oluşturma işlemidir.",
        "durationSeconds": 11,
        "sceneType": "TERM_PHOTOCOPY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "cb_2",
        "title": "Elde Edilen Canlıya Klon Denir",
        "visualBadge": "KLON",
        "analogyTag": "Aynı kalıptan çıkan ikiz",
        "narrationText": "Bu işlem sonunda oluşan canlıya klon adı verilir. Klonun genleri ana canlıyla neredeyse aynıdır; ama yaşadığı ortam farklıysa davranışları farklı olabilir.",
        "subtitleText": "Oluşan kopya canlıya 'klon' denir; genetik yapısı vericiye çok benzer.",
        "durationSeconds": 10,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": "/images/img_clone_lamb_victory_1797085290841.jpg",
        "audioUrl": null,
        "startMs": 10940
      },
      {
        "id": "cb_3",
        "title": "Özet",
        "visualBadge": "AKILDA TUT",
        "analogyTag": "Sperm gerekmez",
        "narrationText": "Klonlamada döllenme yerine mevcut bir vücut hücresindeki tam DNA kullanılır. Bu yüzden kopya canlı tek bir genetik kaynaktan gelir.",
        "subtitleText": "Klonlama: Döllenmesiz genetik kopyalama | Ürün: Klon canlı.",
        "durationSeconds": 9,
        "sceneType": "TERM_PHOTOCOPY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 21210
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_06_cloning.mp3",
    "totalDurationMs": 29808
  },
  {
    "id": "video_dna_nucleus",
    "title": "DNA ve Hücre Çekirdeği",
    "shortTitle": "DNA & Çekirdek",
    "durationLabel": "28 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Hücre çekirdeğini kütüphane, DNA'yı ise yaşam kitabı olarak gör.",
    "keyTakeaway": "DNA kalıtsal bilgiyi taşır ve hücrenin yönetim merkezi çekirdekte bulunur.",
    "relatedDiagrams": [
      "DNA_NUCLEUS",
      "SOMATIC_VS_GERM"
    ],
    "scenes": [
      {
        "id": "dna_1",
        "title": "Hücrenin Kütüphanesi: Çekirdek",
        "visualBadge": "ÇEKİRDEK",
        "analogyTag": "Şehrin yönetim binası",
        "narrationText": "Her hücreyi küçük bir şehir gibi düşün. Bu şehrin merkezindeki kütüphane ve yönetim binası çekirdektir. Canlının tüm planı burada saklanır.",
        "subtitleText": "Çekirdek, hücrenin yönetim merkezidir ve kalıtsal bilgiyi korur.",
        "durationSeconds": 10,
        "sceneType": "TERM_DNA_LIBRARY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "dna_2",
        "title": "Kitapların İçindeki Yazı: DNA",
        "visualBadge": "DNA",
        "analogyTag": "Yaşamın kullanım kılavuzu",
        "narrationText": "Kütüphanedeki kitapların içindeki yazılar ise DNA'dır. Göz rengi, tüy tipi, boy uzunluğu gibi tüm kalıtsal şifreler DNA'da yazılıdır.",
        "subtitleText": "DNA, canlının tüm kalıtsal özelliklerini şifreleyen moleküldür.",
        "durationSeconds": 10,
        "sceneType": "SHEEP_B_USB_CODE",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 8400
      },
      {
        "id": "dna_3",
        "title": "Vücut Hücresi vs Üreme Hücresi",
        "visualBadge": "2n vs n",
        "analogyTag": "Tam kitap vs yarım kitap",
        "narrationText": "Vücut hücrelerinde yani somatik hücrelerde tam kitap vardır, yani iki n kromozom. Üreme hücrelerinde ise yarım kitap bulunur. Klonlamada tam plan için vücut hücresi seçilir.",
        "subtitleText": "Somatik (vücut) hücre 2n tam DNA taşır; üreme hücresi ise n yarım DNA taşır.",
        "durationSeconds": 10,
        "sceneType": "TERM_DNA_LIBRARY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 17300
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_07_dna.mp3",
    "totalDurationMs": 28368
  },
  {
    "id": "video_enucleation",
    "title": "Enükleasyon (Çekirdek Çıkarma)",
    "shortTitle": "Enükleasyon",
    "durationLabel": "28 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Yumurtanın eski çekirdeğinin neden çıkarıldığını tek bakışta öğren.",
    "keyTakeaway": "Enükleasyon, alıcı yumurtanın kendi çekirdek DNA'sının çıkarılması işlemidir.",
    "relatedDiagrams": [
      "TERMS_SCNT_TOOLS",
      "ENUCLEATION"
    ],
    "scenes": [
      {
        "id": "en_1",
        "title": "Yeni Dosya Önce Yer Açar",
        "visualBadge": "ENÜKLEASYON",
        "analogyTag": "Eski çipi sökmek",
        "narrationText": "Bir telefona yeni hafıza kartı takmadan önce eskisini çıkarırsın. Klonlamada da alıcı yumurtanın kendi çekirdek DNA'sını çıkararak yeni çekirdeğe yer açarız.",
        "subtitleText": "Yumurtanın kendi çekirdeği çıkarılarak yeni DNA'ya temiz alan açılır.",
        "durationSeconds": 10,
        "sceneType": "SHEEP_A_EMPTY_NOTEBOOK",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "en_2",
        "title": "Sitoplazma Zarar Görmez",
        "visualBadge": "MİKROPİPET",
        "analogyTag": "Dikkatli cerrah",
        "narrationText": "Çok ince cam uçlu bir mikropipetle sadece çekirdek alınır. Yumurtanın içi, yani sitoplazma ve enerji organelleri sağlam kalmalıdır.",
        "subtitleText": "Mikropipetle yalnızca çekirdek çıkarılır; sitoplazma canlı tutulur.",
        "durationSeconds": 10,
        "sceneType": "DOLLY_ENUCLEATION_PIPE",
        "photoUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
        "audioUrl": null,
        "startMs": 9670
      },
      {
        "id": "en_3",
        "title": "Çıkarılmazsa Ne Olur?",
        "visualBadge": "DİKKAT",
        "analogyTag": "İki şoförlü araba",
        "narrationText": "Eğer eski çekirdek çıkarılmazsa içeride çift DNA takımı olur. İki şoförün aynı direksiyonu tutması gibi hücre dengesi bozulur ve embriyo gelişemez.",
        "subtitleText": "Eski çekirdek kalırsa fazla kromozom oluşur ve sağlıklı gelişim durur.",
        "durationSeconds": 10,
        "sceneType": "LAB_SWAP_CHIP",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 18580
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_08_enucleation.mp3",
    "totalDurationMs": 28368
  },
  {
    "id": "video_g0_pause",
    "title": "G0 Dinlenme Evresi",
    "shortTitle": "G0 Evresi",
    "durationLabel": "29 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Vücut hücresini klonlamaya hazırlayan uyku molasını öğren.",
    "keyTakeaway": "G0 evresi, DNA'nın yumurtayla uyum içinde yeniden programlanmasını kolaylaştırır.",
    "relatedDiagrams": [
      "G0_SYNCHRONIZATION"
    ],
    "scenes": [
      {
        "id": "g0_1",
        "title": "Koşan Atleti Durdurmak",
        "visualBadge": "G0 EVRESİ",
        "analogyTag": "Bekleme / pause modu",
        "narrationText": "Hızlı bölünen bir hücre, çalışan bir oyun gibidir. İçindeki bilgiyi sıfırlamak için önce oyunu duraklatmak gerekir. İşte bu duraklama molasına G0 evresi denir.",
        "subtitleText": "G0, hücrenin bölünmeyi durdurup beklemeye geçtiği dinlenme evresidir.",
        "durationSeconds": 10,
        "sceneType": "SHEEP_B_PAUSE_G0",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "g0_2",
        "title": "Az Besin → Uyku Modu",
        "visualBadge": "SENKRONİZASYON",
        "analogyTag": "Ekranı kilitlemek",
        "narrationText": "Bilim insanları hücrenin besinini biraz azaltarak onu nazikçe dinlenmeye alır. Böylece çekirdek DNA'sı, boş yumurtaya geçtiğinde baştan okunmaya hazır hale gelir.",
        "subtitleText": "Besin azaltıldığında hücre G0'a geçer ve yumurtayla senkronize olur.",
        "durationSeconds": 10,
        "sceneType": "DOLLY_MAMMARY_G0",
        "photoUrl": "/images/img_sheep_b_somatic_1797085292161.jpg",
        "audioUrl": null,
        "startMs": 10150
      },
      {
        "id": "g0_3",
        "title": "Sıfırdan Başlangıç",
        "visualBadge": "YENİDEN PROGRAMLAMA",
        "analogyTag": "Fabrika ayarı",
        "narrationText": "G0 molası sayesinde uzmanlaşmış bir meme hücresi bile, sanki yeni bir hayatın ilk günüymüş gibi embriyo programına dönebilir.",
        "subtitleText": "G0 evresi sayesinde yetişkin DNA'sı embriyo gibi yeniden çalışmaya başlar.",
        "durationSeconds": 10,
        "sceneType": "LAB_JUMP_START",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 20660
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_09_g0.mp3",
    "totalDurationMs": 28968
  },
  {
    "id": "video_mtdna",
    "title": "Mitokondriyal DNA (mtDNA)",
    "shortTitle": "Mitokondri DNA",
    "durationLabel": "31 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Klonun neden %100 değil %99 benzer olduğunu pil benzetmesiyle gör.",
    "keyTakeaway": "Mitokondriyal DNA yumurta vericisi A koyunundan gelir; çekirdek DNA'sı B'dendir.",
    "relatedDiagrams": [
      "MITOCHONDRIAL_DNA",
      "GENETIC_INHERITANCE"
    ],
    "scenes": [
      {
        "id": "mt_1",
        "title": "Hücrenin Enerji Pilleri",
        "visualBadge": "MİTOKONDRİ",
        "analogyTag": "Küçük enerji pilleri",
        "narrationText": "Sitoplazmanın içinde enerji üreten küçük piller vardır: mitokondriler. Bu pillerin üzerinde kendi küçük kullanım kılavuzları, yani mitokondriyal DNA bulunur.",
        "subtitleText": "Mitokondriler sitoplazmada bulunur ve kendi küçük DNA'larını taşır.",
        "durationSeconds": 10,
        "sceneType": "SHEEP_A_BATTERY_MTDNA",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "mt_2",
        "title": "Nereden Gelir?",
        "visualBadge": "A KOYUNU",
        "analogyTag": "Mutfaktaki eski pil",
        "narrationText": "Klonlamada biz A koyununun sadece çekirdeğini çıkardık, mutfaktaki pilleri yani mitokondrileri bırakmıştık. Bu yüzden mtDNA yumurtayı veren A koyunundan gelir.",
        "subtitleText": "Çekirdek DNA'sı B'den, mitokondriyal DNA ise A yumurtasından gelir.",
        "durationSeconds": 10,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 9930
      },
      {
        "id": "mt_3",
        "title": "Yüzde 99 Kopya!",
        "visualBadge": "%99 B • %1 A",
        "analogyTag": "Küçük ama gerçek fark",
        "narrationText": "İşte bu yüzden klon kuzular yüzde yüz değil, yaklaşık yüzde doksan dokuz oranında B koyununa benzer. Kalan küçük fark sitoplazmadaki mtDNA'dandır.",
        "subtitleText": "Sonuç: Çekirdek DNA'sı B'nin, küçük mtDNA payı A'nın!",
        "durationSeconds": 10,
        "sceneType": "SHEEP_A_BATTERY_MTDNA",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 21170
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_10_mtdna.mp3",
    "totalDurationMs": 31320
  },
  {
    "id": "video_twins",
    "title": "Doğal Klon: Tek Yumurta İkizleri",
    "shortTitle": "Doğal Klonlar",
    "durationLabel": "25 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Doğanın kendi klonlama örneğini saniyeler içinde anla.",
    "keyTakeaway": "Tek yumurta ikizleri aynı zigotun bölünmesiyle oluşan doğal klonlardır.",
    "relatedDiagrams": [
      "IDENTICAL_TWINS"
    ],
    "scenes": [
      {
        "id": "tw_1",
        "title": "Bir Hamur İkiye Bölünürse",
        "visualBadge": "TEK ZİGOT",
        "analogyTag": "Aynı hamurdan iki simit",
        "narrationText": "Tek yumurta ikizleri tek bir döllenmiş yumurtadan başlar. Bu hücre erken dönemde ikiye ayrılır ve her parça aynı tarifle birer bebek olur.",
        "subtitleText": "Tek yumurta ikizleri, aynı zigotun ikiye bölünmesiyle oluşur.",
        "durationSeconds": 10,
        "sceneType": "TERM_TWINS_SPLIT",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "tw_2",
        "title": "Neden Doğal Klon Sayılırlar?",
        "visualBadge": "AYNI DNA",
        "analogyTag": "İki eşit kitap",
        "narrationText": "İki ikiz de aynı çekirdek DNA'sına sahip olduğu için doğada kendiliğinden oluşan birer doğal klon örneği sayılırlar.",
        "subtitleText": "Aynı genetik bilgiyi paylaştıkları için doğal klonlara en güzel örnektir.",
        "durationSeconds": 10,
        "sceneType": "TERM_TWINS_SPLIT",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 8810
      },
      {
        "id": "tw_3",
        "title": "Aynı Gen, Farklı Deneyim",
        "visualBadge": "ÇEVRE ETKİSİ",
        "analogyTag": "Farklı anılar",
        "narrationText": "DNA'ları aynı olsa bile parmak izleri, hobileri ve davranışları zamanla farklılaşabilir. Çünkü hayat deneyimleri ve çevre de bizi şekillendirir.",
        "subtitleText": "DNA aynı olsa da çevre ve yaşam deneyimleri kişilikleri farklılaştırır.",
        "durationSeconds": 10,
        "sceneType": "TERM_ENVIRONMENT_SEEDS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 16240
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_11_twins.mp3",
    "totalDurationMs": 25488
  },
  {
    "id": "video_therapeutic_vs_repro",
    "title": "Üreme vs Terapötik Klonlama",
    "shortTitle": "Üreme vs Terapi",
    "durationLabel": "26 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "İki klonlama türünü yeni araba üretmek ve yedek parça benzetmesiyle ayır.",
    "keyTakeaway": "Üreme amaçlı klonlama yeni birey, terapötik klonlama hücre ve doku araştırması içindir.",
    "relatedDiagrams": [
      "THERAPEUTIC_VS_REPRODUCTIVE"
    ],
    "scenes": [
      {
        "id": "th_1",
        "title": "Yeni Araba mı, Yedek Parça mı?",
        "visualBadge": "İKİ AMAÇ",
        "analogyTag": "Araba vs yedek parça",
        "narrationText": "Üreme amaçlı klonlamayı baştan yepyeni bir araba üretmek gibi düşün. Terapötik klonlamayı ise bozulan bir kapıyı onarmak için yedek parça üretmek gibi düşünebilirsin.",
        "subtitleText": "Üreme = yeni birey (araba) | Terapötik = hücre/doku (yedek parça).",
        "durationSeconds": 12,
        "sceneType": "TERM_CAR_VS_SPARE_PARTS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "th_2",
        "title": "Üreme Amaçlı Klonlama",
        "visualBadge": "YENİ BİREY",
        "analogyTag": "Dolly örneği",
        "narrationText": "Üreme amaçlı klonlamada embriyo taşıyıcı anneye aktarılır ve Dolly gibi yeni bir canlı dünyaya gelir.",
        "subtitleText": "Amaç: Taşıyıcı anneyle yeni bir birey doğurmak (ör. Dolly).",
        "durationSeconds": 11,
        "sceneType": "DOLLY_BIRTH_IDENTITY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 9620
      },
      {
        "id": "th_3",
        "title": "Terapötik Klonlama",
        "visualBadge": "KÖK HÜCRE & TEDAVİ",
        "analogyTag": "Hücre tamiri",
        "narrationText": "Terapötik klonlamada ise amaç yeni bir birey doğurmak değildir. Laboratuvarda kök hücre ve doku elde edip hastalık araştırmaları ve tedaviler için kullanmaktır.",
        "subtitleText": "Amaç: Hastalık araştırmaları ve tedavi için kök hücre/doku elde etmek.",
        "durationSeconds": 11,
        "sceneType": "TERM_CAR_VS_SPARE_PARTS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 16020
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_12_therapeutic.mp3",
    "totalDurationMs": 25680
  },
  {
    "id": "video_cloning_vs_eng",
    "title": "Klonlama vs Genetik Mühendisliği",
    "shortTitle": "Gen Mühendisliği",
    "durationLabel": "26 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Yazıyı kopyalamak ile yazıyı düzenlemek arasındaki farkı gör.",
    "keyTakeaway": "Klonlama mevcut DNA'yı kopyalar; genetik mühendisliği DNA üzerinde değişiklik yapar.",
    "relatedDiagrams": [
      "CLONING_VS_ENGINEERING"
    ],
    "scenes": [
      {
        "id": "ge_1",
        "title": "Kopyala vs Düzenle",
        "visualBadge": "TEMEL FARK",
        "analogyTag": "Fotokopi vs metin editörü",
        "narrationText": "Bilgisayarda bir metni olduğu gibi kopyalarsan bu klonlamadır. Metnin içindeki bir cümleyi silip yerine yeni özellik eklersen bu genetik mühendisliğidir.",
        "subtitleText": "Klonlama = Kopyala | Genetik mühendisliği = Değiştir / Düzenle.",
        "durationSeconds": 11,
        "sceneType": "TERM_EDIT_VS_COPY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "ge_2",
        "title": "İkisi Birlikte de Kullanılabilir",
        "visualBadge": "BİLİMDE KULLANIM",
        "analogyTag": "Düzenle sonra çoğalt",
        "narrationText": "Bilim insanları bazen önce bir DNA parçasını düzenler, sonra klonlama ile bu özellikli canlıları çoğaltır. Yine de tanımları birbirinden farklıdır.",
        "subtitleText": "Önce gen değiştirilip sonra klonlanabilir; ancak ikisi farklı işlemlerdir.",
        "durationSeconds": 10,
        "sceneType": "TERM_EDIT_VS_COPY",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 9300
      },
      {
        "id": "ge_3",
        "title": "Çeşitlilik Uyarısı",
        "visualBadge": "GENETİK ÇEŞİTLİLİK",
        "analogyTag": "Tek tip ürün riski",
        "narrationText": "Klonlama tek başına genetik çeşitliliği artırmaz. Herkes aynı genlere sahip olursa tek bir hastalık tüm sürüyü etkileyebilir.",
        "subtitleText": "Klonlama genetik çeşitliliği artırmaz; bu yüzden doğal üreme çok değerlidir.",
        "durationSeconds": 9,
        "sceneType": "TERM_ENVIRONMENT_SEEDS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 18750
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_13_engineering.mp3",
    "totalDurationMs": 26472
  },
  {
    "id": "video_environment_ethics",
    "title": "Çevre Etkisi ve Etik",
    "shortTitle": "Çevre & Etik",
    "durationLabel": "28 sn",
    "category": "TERM_CONCEPT",
    "levelLabel": "Benzetmeli • Türkçe Sesli",
    "summary": "Aynı DNA'nın farklı ortamlarda neden farklı sonuçlar verebildiğini keşfet.",
    "keyTakeaway": "Davranış ve görünüşü yalnız DNA değil; çevre, beslenme ve deneyimler de belirler.",
    "relatedDiagrams": [
      "ENVIRONMENT_PHENOTYPE",
      "GENETIC_DIVERSITY_RISK",
      "ETHICS_CONSERVATION"
    ],
    "scenes": [
      {
        "id": "ev_1",
        "title": "İki Tohum, İki Farklı Bahçe",
        "visualBadge": "ÇEVRE ETKİSİ",
        "analogyTag": "Güneş vs gölge bahçe",
        "narrationText": "Aynı bitkiden iki özdeş tohum al. Birini güneşli ve bol sulu bahçeye, diğerini gölgeye ek. Aynı DNA'ya sahip olsalar bile boyları ve sağlıkları farklı olur.",
        "subtitleText": "Aynı DNA'ya sahip iki canlı, farklı çevrelerde farklı özellikler gösterebilir.",
        "durationSeconds": 11,
        "sceneType": "TERM_ENVIRONMENT_SEEDS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 0
      },
      {
        "id": "ev_2",
        "title": "Davranışlar Kopyalanamaz",
        "visualBadge": "ÖĞRENME",
        "analogyTag": "Aynı gitar, farklı şarkı",
        "narrationText": "Bir klonun anıları ve huyu kopyalanamaz. Aynı marka iki gitardan farklı müzikler çalmak gibi, her klon kendi hayatını yaşar ve öğrenir.",
        "subtitleText": "Klonlama DNA'yı kopyalar; anıları, eğitimi ve deneyimleri kopyalamaz.",
        "durationSeconds": 10,
        "sceneType": "TERM_ENVIRONMENT_SEEDS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 10380
      },
      {
        "id": "ev_3",
        "title": "Neden Etik Kurallar Gerekir?",
        "visualBadge": "ETİK & SORUMLULUK",
        "analogyTag": "Güçlü araç, güvenli kural",
        "narrationText": "Klonlama güçlü bir bilim aracıdır. Canlı sağlığı, çeşitlilik ve toplumsal etkiler yüzünden bilimde etik kurallar ve sınırlar büyük önem taşır.",
        "subtitleText": "Bilimsel ve toplumsal sonuçları nedeniyle klonlama etik kurallarla değerlendirilir.",
        "durationSeconds": 9,
        "sceneType": "DOLLY_TELOMERE_ETHICS",
        "photoUrl": null,
        "audioUrl": null,
        "startMs": 19410
      }
    ],
    "thumbnailUrl": null,
    "audioUrl": "/audio/audio_14_environment.mp3",
    "totalDurationMs": 28200
  }
];

export const SIMPLE_REMEDIATION_GUIDES: Partial<Record<VisualDiagramType, SimpleRemediationGuide>> = {
  "TERMS_CELL_ANATOMY": {
    "shortTitle": "Basitçe Anlayalım: Klonlama",
    "plainMeaning": "Klonlama, bir canlının genetik olarak neredeyse aynı kopyasını üretmektir. Çıkan canlıya 'klon' denir.",
    "everydayAnalogy": "Fotokopi makinesi gibi: Elindeki sayfanın (DNA'nın) aynısından bir tane daha üretirsin.",
    "quickBullets": [
      "Sperm ve döllenme olmadan vücut hücresinden kopya yapılır.",
      "\"Oluşan yeni canlı, DNA'yı veren canlıya çok benzer."
    ]
  },
  "DOLLY_MAMMARY": {
    "shortTitle": "Basitçe Anlayalım: Koyun Dolly",
    "plainMeaning": "Dolly, yetişkin bir koyunun meme bezi (vücut) hücresinden klonlanan ilk memelidir.",
    "everydayAnalogy": "Vücudun herhangi bir odasındaki (meme bezi) raftan tam yemek kitabı (DNA) almak gibidir.",
    "quickBullets": [
      "Çekirdek 6 yaşındaki yetişkin beyaz yüzlü koyundan alındı.",
      "\"Bu deney memelilerin yetişkin hücreden kopyalanabileceğini kanıtladı."
    ]
  },
  "SOMATIC_VS_GERM": {
    "shortTitle": "Basitçe Anlayalım: Çekirdek ve DNA",
    "plainMeaning": "DNA canlının tüm özellik şifrelerini taşır ve hücrenin çekirdeğinde durur.",
    "everydayAnalogy": "Çekirdek kütüphanedir, DNA içindeki yaşam kitabıdır.",
    "quickBullets": [
      "Vücut (somatik) hücresinde tam DNA (2n) bulunur.",
      "\"Üreme hücresinde ise yarım DNA (n) vardır."
    ]
  },
  "SHEEP_A_OOCYTE": {
    "shortTitle": "Basitçe Anlayalım: Yumurta ve Enükleasyon",
    "plainMeaning": "Alıcı yumurtanın kendi çekirdeği çıkarılır; böylece sadece yeni aktaracağımız DNA çalışır.",
    "everydayAnalogy": "Boş bir mutfaktan eski tarif defterini çıkarıp sadece yeni tarifi koymak gibidir.",
    "quickBullets": [
      "Eski çekirdek çıkarılmazsa iki DNA karışır, gelişim bozulur.",
      "\"Yumurtanın içi (sitoplazma) canlı tutulur."
    ]
  },
  "SHEEP_B_SOMATIC": {
    "shortTitle": "Basitçe Anlayalım: B Koyunu ve G0 Uykusu",
    "plainMeaning": "B koyununun vücut hücresi, besini azaltılarak G0 dinlenme evresine alınır ki yumurta onu sıfırdan okuyabilsin.",
    "everydayAnalogy": "Oyunu duraklatıp ana menüye dönmek gibi: Yeniden başlatmak kolaylaşır.",
    "quickBullets": [
      "Klon kuzu çekirdek DNA'sını B koyunundan alır.",
      "\"G0 molası uyumsuzluk hatasını azaltır."
    ]
  },
  "STAGES_FUSION_TIMELINE": {
    "shortTitle": "Basitçe Anlayalım: Aktarım ve Elektrik Uyarısı",
    "plainMeaning": "B'nin çekirdeği boş A yumurtasına konur; elektrik uyarısı ile birleştirilir ve bölünme başlar.",
    "everydayAnalogy": "Yeni çipi takıp arabaya marş basmak gibidir.",
    "quickBullets": [
      "Elektrik uyarısı döllenme yerine 'başla!' komutu verir.",
      "\"Hücre bölünerek 5–7 günde embriyo (blastosist) olur."
    ]
  },
  "EMBRYO_DIVISION": {
    "shortTitle": "Basitçe Anlayalım: Embriyo Gelişimi",
    "plainMeaning": "Aktive edilen hücre mitozla 2, 4, 8 diye bölünerek embriyo haline gelir; sonra rahme konur.",
    "everydayAnalogy": "Küçük bir kartopunun yuvarlanıp büyümesi gibidir.",
    "quickBullets": [
      "Embriyo henüz yetişkin değildir; gelişimin erken halidir.",
      "\"Rahme nakilden önce uygun bölünme aşamasına ulaşmalıdır."
    ]
  },
  "STAGES_BIRTH_OUTCOME": {
    "shortTitle": "Basitçe Anlayalım: Taşıyıcı Anne (C)",
    "plainMeaning": "C koyunu sadece embriyoyu rahminde büyütür ve doğurur; DNA vermez.",
    "everydayAnalogy": "Sıcak bir sera gibidir: Tohumu büyütür ama tohumun türünü değiştirmez.",
    "quickBullets": [
      "Taşıyıcı anne besin, koruma ve gelişim ortamı sağlar.",
      "\"Doğan yavru C'ye değil, çekirdeği veren B'ye benzer."
    ]
  },
  "GENETIC_INHERITANCE": {
    "shortTitle": "Basitçe Anlayalım: Mitokondriyal DNA",
    "plainMeaning": "Çekirdek DNA'sı B'den gelir (%99), ama sitoplazmadaki mitokondri DNA'sı yumurtayı veren A'dan gelir.",
    "everydayAnalogy": "Tarif kitabı B'den, mutfaktaki hazır enerji pilleri A'dandır.",
    "quickBullets": [
      "Yumurtanın çekirdeği alınsa da mitokondriler içinde kalır.",
      "\"Bu yüzden klon kuzu %100 değil, ~%99 B koyununa benzer."
    ]
  },
  "IDENTICAL_TWINS": {
    "shortTitle": "Basitçe Anlayalım: Doğal Klonlar",
    "plainMeaning": "Tek yumurta ikizleri tek bir yumurtadan bölündüğü için aynı DNA'yı taşıyan doğal klonlardır.",
    "everydayAnalogy": "Aynı hamurun ikiye bölünüp iki eşit ekmek olması gibidir.",
    "quickBullets": [
      "Aynı kromozom sayısı ve benzer genetik bilgi taşırlar.",
      "\"Yaşam deneyimleri farklı olduğu için huyları değişebilir."
    ]
  },
  "THERAPEUTIC_VS_REPRODUCTIVE": {
    "shortTitle": "Basitçe Anlayalım: İki Klonlama Türü",
    "plainMeaning": "Üreme amaçlı klonlama yeni birey doğurur; terapötik klonlama sadece hücre/doku araştırması içindir.",
    "everydayAnalogy": "Biri yeni araba üretmek, diğeri bozulan parça için yedek parça üretmek gibidir.",
    "quickBullets": [
      "Üreme amaçlı: Dolly gibi yeni canlı.",
      "\"Terapötik: Hastalık tedavisi ve kök hücre araştırması."
    ]
  },
  "CLONING_VS_ENGINEERING": {
    "shortTitle": "Basitçe Anlayalım: Kopyala vs Değiştir",
    "plainMeaning": "Klonlama DNA'yı kopyalamaktır; genetik mühendisliği ise DNA üzerinde değişiklik yapmaktır.",
    "everydayAnalogy": "Yazıyı fotokopi çekmek klonlama, cümleyi silip yeniden yazmak gen mühendisliğidir.",
    "quickBullets": [
      "Klonlama = var olan genetik yapıyı çoğaltır.",
      "\"Genetik mühendisliği = yeni özellik ekler veya değiştirir."
    ]
  },
  "ENVIRONMENT_PHENOTYPE": {
    "shortTitle": "Basitçe Anlayalım: Çevre Etkisi",
    "plainMeaning": "Aynı DNA'ya sahip canlılar farklı ortam ve beslenmede farklı görünüş veya davranış gösterebilir.",
    "everydayAnalogy": "Aynı tohumdan biri güneşli, biri gölge bahçede büyürse farklı görünür.",
    "quickBullets": [
      "Davranışlar DNA ile birlikte öğrenme ve deneyimle oluşur.",
      "\"Hastalık direnci ve fiziksel görünüş çevreden etkilenir."
    ]
  },
  "GENETIC_DIVERSITY_RISK": {
    "shortTitle": "Basitçe Anlayalım: Genetik Çeşitlilik",
    "plainMeaning": "Klonlama aynı DNA'yı tekrar ettiği için genetik çeşitliliği artırmaz.",
    "everydayAnalogy": "Tüm futbolcular aynı özellikte olursa her taktiğe karşı savunmasız kalırsın.",
    "quickBullets": [
      "Çeşitlilik doğal üremede farklı genler birleşince artar.",
      "\"Tek tip genler aynı hastalığa aynı anda yakalanma riskini artırır."
    ]
  },
  "STAGE_BOXES_WORKFLOW": {
    "shortTitle": "Basitçe Anlayalım: Bilim ve Etik",
    "plainMeaning": "Klonlama güçlü bir teknoloji olduğu için toplumsal, ahlaki ve sağlık sonuçları nedeniyle etik kurallar gerekir.",
    "everydayAnalogy": "Güçlü bir araba yapıyorsan trafik kuralları da koymak zorundasın.",
    "quickBullets": [
      "Hayvan sağlığı, doğa dengesi ve insan onuru korunmalıdır.",
      "\"Etik tartışmalar bilimin güvenli ilerlemesini sağlar."
    ]
  }
};

export function findLessonById(id: string): VideoLesson | undefined {
  return VIDEO_LESSONS.find(l => l.id === id);
}

export function findLessonForDiagram(diagramType: VisualDiagramType): VideoLesson {
  const exact = VIDEO_LESSONS.find(l => l.relatedDiagrams.includes(diagramType));
  return exact ?? VIDEO_LESSONS[0];
}

export function simpleGuideFor(diagramType: VisualDiagramType): SimpleRemediationGuide {
  const found = SIMPLE_REMEDIATION_GUIDES[diagramType];
  if (found) return found;
  const lesson = findLessonForDiagram(diagramType);
  return {
    shortTitle: lesson.shortTitle,
    plainMeaning: lesson.summary,
    everydayAnalogy: lesson.keyTakeaway,
    quickBullets: lesson.scenes.slice(0, 3).map(s => s.subtitleText),
  };
}
