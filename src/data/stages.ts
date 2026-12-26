import type { CloningStage } from '../types';

export const CLONING_STAGES: CloningStage[] = [
  {
    "id": "stage_sheep_a",
    "stageNumber": 1,
    "title": "Aşama 1: A Koyunu (Yumurta Vericisi)",
    "roleTag": "ALICI YUMURTA HÜCRESİ",
    "objective": "Çekirdeği çıkarılacak sağlıklı, gelişimini tamamlamış ve enerji bakımından zengin bir yumurta hücresi hazırlayın.",
    "chanceFactorExplanation": "İşlem sırasında hücre zarının korunması ve yumurta sitoplazmasındaki enerji düzeyi başarı oranını etkiler.",
    "diagramType": "SHEEP_A_OOCYTE",
    "illustrationUrl": "/images/img_sheep_a_oocyte_1797085291545.jpg",
    "steps": [
      {
        "id": "step_a_maturity",
        "title": "Yumurta Hücresi Olgunluk Seçimi",
        "prompt": "Alıcı olarak kullanmak üzere hangi evredeki yumurta hücresini seçeceksiniz?",
        "isCriticalBottleneck": true,
        "bottleneckLabel": "Kritik Adım: Yumurta Hücresinin Olgunluğu",
        "options": [
          {
            "id": "a_mat_immature",
            "title": "Hızlı Toplanan Genç Oosit Evresi (Profaz I)",
            "scientificSummary": "İşlem süresini kısaltmak için erken dönemde alınan, dış zarı esnek ancak çekirdek sıfırlama maddeleri henüz tam birikmemiş yumurta.",
            "riskRewardHint": "Hızlı toplanır ama gelişim durma ihtimali yüksektir",
            "riskLevel": "HIGH",
            "choicePoints": 32,
            "viabilityDelta": -0.26,
            "luckVarianceMin": 0.72,
            "luckVarianceMax": 0.98,
            "isBottleneckError": true,
            "consequenceNote": "Erken dönem yumurta hücresi aktarılan DNA'yı yeniden başlatacak maddelerden yoksun kaldı."
          },
          {
            "id": "a_mat_in_vitro",
            "title": "Kültürde Ek Süreyle Olgunlaştırılmış Yumurta",
            "scientificSummary": "Laboratuvarda yapay ortamda olgunlaştırıldığı için temel proteinleri içerir ancak enerji rezervi doğal olgunlaşmaya göre dalgalı olabilir.",
            "riskRewardHint": "Orta düzeyde bölünme ve canlılık desteği",
            "riskLevel": "MODERATE",
            "choicePoints": 72,
            "viabilityDelta": 0.01,
            "luckVarianceMin": 0.85,
            "luckVarianceMax": 1.08,
            "isBottleneckError": false,
            "consequenceNote": "Yapay olgunlaştırma temel bölünmeyi başlattı ancak enerji dengesi sınırlı kaldı."
          },
          {
            "id": "a_mat_mii",
            "title": "Bölünmeye Hazır Olgun Yumurta (Metafaz II)",
            "scientificSummary": "Gelişimini tamamlamış, yeni aktarılacak çekirdeği embriyo başlangıcına hazırlayan proteinleri yeterli düzeyde bulunduran yumurta.",
            "riskRewardHint": "Yüksek bölünme ve canlılık desteği",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.14,
            "luckVarianceMin": 0.94,
            "luckVarianceMax": 1.14,
            "isBottleneckError": false,
            "consequenceNote": "Olgun yumurta sitoplazması yeni çekirdeği yeniden programlamak için uygun ortamı sundu."
          },
          {
            "id": "a_mat_aged",
            "title": "Uzun Süre Bekletilmiş Geç Dönem Yumurta",
            "scientificSummary": "Zarı yumuşadığı için mikroskop altında işlemesi kolay görünse de bekleme uzadıkça sitoplazmadaki enerji üretimi zayıflamaya başlar.",
            "riskRewardHint": "Kolay işlenir ama enerji düzeyi düşebilir",
            "riskLevel": "HIGH",
            "choicePoints": 44,
            "viabilityDelta": -0.22,
            "luckVarianceMin": 0.74,
            "luckVarianceMax": 1.0,
            "isBottleneckError": true,
            "consequenceNote": "Geç dönem yumurta hücresinde azalan enerji ve protein dengesi ilk bölünmeyi olumsuz etkiledi."
          }
        ]
      },
      {
        "id": "step_a_enucleation",
        "title": "Çekirdek Çıkarma (Enükleasyon) Yöntemi",
        "prompt": "A koyununun kendi çekirdeğini sitoplazmaya en az zarar vererek nasıl çıkaracaksınız?",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "a_enuc_micropipette",
            "title": "İnce Mikropipet ile Hedefli Çekirdek Çıkarma",
            "scientificSummary": "Mikroskop altında ince cam uçla yalnızca yumurtanın kendi çekirdeğini alıp besleyici sitoplazmayı yüksek oranda koruma.",
            "riskRewardHint": "Sitoplazma ve organel kaybı çok azdır",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.12,
            "luckVarianceMin": 0.92,
            "luckVarianceMax": 1.13,
            "isBottleneckError": false,
            "consequenceNote": "Yumurta sitoplazması ve enerji üreten mitokondriler büyük ölçüde korundu."
          },
          {
            "id": "a_enuc_wide_suction",
            "title": "Geniş Uçlu Pipet ile Tek Hamlede Vakumlama",
            "scientificSummary": "Hücreyi uzun süre dışarıda tutmamak için daha geniş bir pipetle çekirdeği tek seferde çekme; yanında az miktarda sitoplazma da alınabilir.",
            "riskRewardHint": "İşlemi hızlandırır, hafif sitoplazma kaybı olabilir",
            "riskLevel": "MODERATE",
            "choicePoints": 74,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.86,
            "luckVarianceMax": 1.08,
            "isBottleneckError": false,
            "consequenceNote": "Çekirdek hızlı alındı ancak çevresinden bir miktar sitoplazma kaybı gözlendi."
          },
          {
            "id": "a_enuc_mechanical",
            "title": "Dış Zar Baskısı ile Çekirdeği Uzaklaştırma",
            "scientificSummary": "Hücre zarına ekstra pipet girişi açmamak için kontrollü basınç uygulayarak çekirdek bölgesini dışarı yönlendirme.",
            "riskRewardHint": "Zaman kazandırır ama zar gerilebilir",
            "riskLevel": "HIGH",
            "choicePoints": 48,
            "viabilityDelta": -0.16,
            "luckVarianceMin": 0.75,
            "luckVarianceMax": 1.04,
            "isBottleneckError": false,
            "consequenceNote": "Uygulanan dış basınç hücre zarını zorladı ve sitoplazma hacminde düşüşe yol açtı."
          }
        ]
      },
      {
        "id": "step_a_dna_check",
        "title": "Kalıntı DNA Kontrolü",
        "prompt": "Çekirdek çıkarıldıktan sonra yumurtada A koyununa ait kromozom kalmadığından nasıl emin olacaksınız?",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "a_dna_skip",
            "title": "Işık Stresini Önlemek İçin Doğrudan Aktarıma Geçme",
            "scientificSummary": "Hücreyi ek ışık ve boya temasından korumak amacıyla doğrulama aşamasını atlayıp hemen çekirdek transferine ilerleme.",
            "riskRewardHint": "Fazla kromozom birikme ihtimali oluşur",
            "riskLevel": "MODERATE",
            "choicePoints": 55,
            "viabilityDelta": -0.14,
            "luckVarianceMin": 0.78,
            "luckVarianceMax": 1.05,
            "isBottleneckError": false,
            "consequenceNote": "Kalıntı DNA kontrolü yapılmadığı için kromozom sayısı dengesizliği riski oluştu."
          },
          {
            "id": "a_dna_pipette_inspect",
            "title": "Çıkarılan Parçayı Dışarıda Mikroskopla İnceleme",
            "scientificSummary": "Yumurta hücresini yormamak adına sadece dışarı çekilen çekirdek parçasının bütünlüğünü kontrol ederek karar verme.",
            "riskRewardHint": "Yumurtayı korur ama kalıntı riski sürebilir",
            "riskLevel": "MODERATE",
            "choicePoints": 75,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.87,
            "luckVarianceMax": 1.09,
            "isBottleneckError": false,
            "consequenceNote": "Çıkarılan çekirdek doğrulandı ancak hücre içi küçük kalıntı olasılığı tamamen elenemedi."
          },
          {
            "id": "a_dna_verify",
            "title": "Kısa Süreli Optik Kontrol ile Boşluğu Doğrulama",
            "scientificSummary": "Düşük yoğunluklu optik incelemeyle yumurta içinde kalıntı kromozom kalmadığını doğrulayarak fazla kromozom seti riskini önleme.",
            "riskRewardHint": "Sağlıklı 2n kromozom düzenini korur",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.1,
            "luckVarianceMin": 0.95,
            "luckVarianceMax": 1.12,
            "isBottleneckError": false,
            "consequenceNote": "Yumurtanın kendi çekirdek DNA'sından tamamen arındırıldığı doğrulandı."
          }
        ]
      }
    ]
  },
  {
    "id": "stage_sheep_b",
    "stageNumber": 2,
    "title": "Aşama 2: B Koyunu (Vücut Hücresi Vericisi)",
    "roleTag": "KLONLANACAK GENETİK KAYNAK",
    "objective": "Kopyalanacak B koyununun tam (2n) DNA'sını taşıyan uygun bir vücut hücresi seçin ve dinlenme evresine hazırlayın.",
    "chanceFactorExplanation": "Aktarılan vücut hücresi çekirdeğinin embriyonik duruma yeniden uyum sağlama hızı sonucu etkiler.",
    "diagramType": "SHEEP_B_SOMATIC",
    "illustrationUrl": "/images/img_sheep_b_somatic_1797085292161.jpg",
    "steps": [
      {
        "id": "step_b_cell_type",
        "title": "Vücut Hücresi Seçimi",
        "prompt": "B koyunundan alınan hangi vücut hücresi yeniden programlanmaya daha elverişlidir?",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "b_cell_fibroblast",
            "title": "Kulak Derisi Bağ Doku Hücresi (Fibroblast)",
            "scientificSummary": "Örneklemesi kolay ve kültürde direnci yüksek vücut hücresi; çekirdeğinin sıfırlanması biraz daha zaman gerektirir.",
            "riskRewardHint": "Dayanıklıdır, orta düzeyde uyum sağlar",
            "riskLevel": "MODERATE",
            "choicePoints": 78,
            "viabilityDelta": 0.04,
            "luckVarianceMin": 0.86,
            "luckVarianceMax": 1.09,
            "isBottleneckError": false,
            "consequenceNote": "Deri hücresi dengeli ama çekirdeğin sıfırlanması biraz daha çaba gerektiriyor."
          },
          {
            "id": "b_cell_mammary",
            "title": "Genç Yetişkin Meme Bezi Epitel Hücresi",
            "scientificSummary": "Dolly deneyinde de tercih edilen, çekirdeği embriyonik gelişim genlerini açmaya daha kolay uyum sağlayabilen vücut hücresi.",
            "riskRewardHint": "Yeniden programlamaya en uygun hücre hattı",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.14,
            "luckVarianceMin": 0.93,
            "luckVarianceMax": 1.15,
            "isBottleneckError": false,
            "consequenceNote": "Seçilen meme bezi hücresi embriyonik gelişim genlerini açmaya yüksek uyum gösterdi."
          },
          {
            "id": "b_cell_muscle",
            "title": "Erken Kültür Pasajından Kas Öncü Hücresi",
            "scientificSummary": "Enerji üretimi ve metabolizması güçlüdür ancak doku görevine bağlı gen baskılaması çekirdeği sıfırlamayı yavaşlatabilir.",
            "riskRewardHint": "Canlılığı iyidir ama genetik sıfırlama zorlaşabilir",
            "riskLevel": "MODERATE",
            "choicePoints": 64,
            "viabilityDelta": -0.04,
            "luckVarianceMin": 0.82,
            "luckVarianceMax": 1.06,
            "isBottleneckError": false,
            "consequenceNote": "Kas öncü hücresinin doku özelleşmesi nedeniyle embriyonik genlerin açılması yavaş ilerledi."
          },
          {
            "id": "b_cell_senescent",
            "title": "Çok Sayıda Çoğaltılmış Uzun Pasajlı Hücre Hattı",
            "scientificSummary": "Laboratuvarda bol stok oluşturmak için defalarca bölündürülmüş hücre; sayısı fazladır ancak kromozom uçları yıpranmaya başlamıştır.",
            "riskRewardHint": "Bol hücre bulunur ama DNA yıpranması risklidir",
            "riskLevel": "HIGH",
            "choicePoints": 35,
            "viabilityDelta": -0.2,
            "luckVarianceMin": 0.72,
            "luckVarianceMax": 0.98,
            "isBottleneckError": false,
            "consequenceNote": "Uzun pasajlı hücre çekirdeği embriyonik programa geri dönmekte ciddi zorluk yaşadı."
          }
        ]
      },
      {
        "id": "step_b_g0_sync",
        "title": "Hücre Döngüsünü Dinlenme Evresine Alma",
        "prompt": "Vücut hücresini çekirdeksiz yumurtayla birleştirmeden önce hücre bölünme döngüsünü nasıl hazırlarsınız?",
        "isCriticalBottleneck": true,
        "bottleneckLabel": "Kritik Adım: Hücre Döngüsü Uyumu (G0 Evresi)",
        "options": [
          {
            "id": "b_sync_none",
            "title": "Yüksek Canlılıklı Aktif Bölünme Evresi (S/G2)",
            "scientificSummary": "Enerjisi ve metabolik hızı en yüksek hücreyi kullanmak amacıyla DNA eşlemesi aktifken doğrudan yumurtaya aktarım yapma.",
            "riskRewardHint": "Hücre canlı görünür ama DNA kırılmalarına yol açabilir",
            "riskLevel": "HIGH",
            "choicePoints": 25,
            "viabilityDelta": -0.28,
            "luckVarianceMin": 0.7,
            "luckVarianceMax": 0.95,
            "isBottleneckError": true,
            "consequenceNote": "Aktif bölünen hücrenin döngüsü yumurta ile uyuşmadığı için DNA'da kırılmalar ve kromozom bozuklukları oluştu."
          },
          {
            "id": "b_sync_confluent",
            "title": "Yoğun Kültürde Temas ile Doğal Yavaşlatma (G0/G1)",
            "scientificSummary": "Besini kesmeden hücrelerin kapta birbirine değerek bölünmeyi kendiliğinden yavaşlatmasını bekleme.",
            "riskRewardHint": "Yumuşak geçiş sağlar ama tüm hücreler eşzamanlı olmaz",
            "riskLevel": "MODERATE",
            "choicePoints": 70,
            "viabilityDelta": 0.01,
            "luckVarianceMin": 0.85,
            "luckVarianceMax": 1.07,
            "isBottleneckError": false,
            "consequenceNote": "Hücrelerin büyük kısmı sakinleşti ancak tam G0 eşzamanlılığı kısmen sağlandı."
          },
          {
            "id": "b_sync_g0",
            "title": "Düşük Serum Besini ile Dinlenme Evresine (G0) Alma",
            "scientificSummary": "Kültür ortamındaki büyüme besinini geçici olarak azaltıp hücreyi DNA eşlemesi durmuş sakin dinlenme evresine geçirme.",
            "riskRewardHint": "Yumurta ile tam hücre uyumu sağlar",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.16,
            "luckVarianceMin": 0.95,
            "luckVarianceMax": 1.15,
            "isBottleneckError": false,
            "consequenceNote": "Dinlenme evresi sayesinde donör çekirdek ile yumurta hücresi uyum içinde birleşti."
          }
        ]
      }
    ]
  },
  {
    "id": "stage_lab",
    "stageNumber": 3,
    "title": "Aşama 3: Laboratuvar Ortamı",
    "roleTag": "BİRLEŞTİRME • UYARI • EMBRİYO KÜLTÜRÜ",
    "objective": "A yumurtası ile B vücut hücresini birleştirin, bölünmeyi başlatın ve embriyoyu laboratuvar ortamında büyütün.",
    "chanceFactorExplanation": "Hücre kaynaşma verimi ve erken embriyonik mitoz bölünmelerdeki doğal dalgalanmalar şansı belirler.",
    "diagramType": "LAB_CULTURE",
    "illustrationUrl": "/images/img_lab_hero_1797085290481.jpg",
    "steps": [
      {
        "id": "step_lab_fusion",
        "title": "Birleştirme ve Bölünmeyi Başlatma",
        "prompt": "Çekirdeksiz yumurta ile vücut hücresini kaynaştırıp ilk mitoz bölünmeyi nasıl başlatacaksınız?",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "lab_fus_high_volt",
            "title": "Tek Seferde Güçlü Akımla Hızlı Kaynaştırma",
            "scientificSummary": "Zarların aynı anda kesin biçimde birleşmesini garantilemek için kısa ama yoğun voltajlı elektrik darbesi uygulama.",
            "riskRewardHint": "Kaynaşma hızlıdır ama zar geçirgenliği zorlanabilir",
            "riskLevel": "HIGH",
            "choicePoints": 42,
            "viabilityDelta": -0.18,
            "luckVarianceMin": 0.74,
            "luckVarianceMax": 1.03,
            "isBottleneckError": false,
            "consequenceNote": "Yoğun voltaj hücre zarına zarar vererek embriyonun canlılığını düşürdü."
          },
          {
            "id": "lab_fus_chem_only",
            "title": "Yalnızca Kimyasal Zar Kaynaştırıcı Kullanımı",
            "scientificSummary": "Elektrik darbesinden kaynaklanabilecek zar stresini önlemek için yalnızca kimyasal birleştirici çözelti ile kaynaştırma.",
            "riskRewardHint": "Zarı korur ama çekirdek uyarımı gecikebilir",
            "riskLevel": "MODERATE",
            "choicePoints": 60,
            "viabilityDelta": -0.05,
            "luckVarianceMin": 0.8,
            "luckVarianceMax": 1.06,
            "isBottleneckError": false,
            "consequenceNote": "Kimyasal birleştirme zarı korudu ancak bölünme sinyali zayıf kaldığı için başlangıç gecikti."
          },
          {
            "id": "lab_fus_delayed",
            "title": "Orta Voltajlı Elektrik ve Doğal Bekleme",
            "scientificSummary": "Ek kimyasal ajan eklemeden ölçülü tek elektrik uyarısıyla kaynaştırma yapıp hücrenin kendiliğinden bölünmeye girmesini bekleme.",
            "riskRewardHint": "Orta düzeyde bölünme başlangıcı",
            "riskLevel": "MODERATE",
            "choicePoints": 74,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.84,
            "luckVarianceMax": 1.09,
            "isBottleneckError": false,
            "consequenceNote": "Embriyo ilk bölünmeye yavaş girdi ancak gelişim şansını korudu."
          },
          {
            "id": "lab_fus_balanced",
            "title": "Ölçülü Çift Elektrik Uyarısı + Kalsiyum Aktivasyonu",
            "scientificSummary": "Zarlara zarar vermeyen dengeli elektrik darbesiyle kaynaştırma ve kalsiyum sinyaliyle bölünmeyi düzenli başlatma.",
            "riskRewardHint": "Sperm olmadan ilk mitoz bölünmeyi başlatır",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.14,
            "luckVarianceMin": 0.93,
            "luckVarianceMax": 1.14,
            "isBottleneckError": false,
            "consequenceNote": "Hücre zarları güvenle kaynaştı ve embriyonun ilk mitoz bölünmesi düzenli başladı."
          }
        ]
      },
      {
        "id": "step_lab_incubator",
        "title": "Embriyo Büyütme (İnkübatör) Koşulları",
        "prompt": "Embriyonun birkaç gün boyunca bölünüp gelişeceği laboratuvar kabini koşullarını seçin.",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "lab_inc_optimal",
            "title": "38.5°C Düşük Oksijen (%5) ve Özel Embriyo Sıvısı",
            "scientificSummary": "Anne rahmindeki doğal gaz oranını ve aminoasit dengesini taklit ederek hücre stresini azaltan embriyo kültür ortamı.",
            "riskRewardHint": "Embriyonun sağlıklı bölünmesini destekler",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.14,
            "luckVarianceMin": 0.94,
            "luckVarianceMax": 1.15,
            "isBottleneckError": false,
            "consequenceNote": "Uygun sıcaklık ve besin ortamı sayesinde embriyo çok hücreli aşamaya güçlü ilerledi."
          },
          {
            "id": "lab_inc_general",
            "title": "38.5°C Standart İnkübatör ve Genel Kültür Sıvısı",
            "scientificSummary": "Vücut sıcaklığı korunur ancak rutin laboratuvar gaz oranı ve genel besin sıvısı ileri embriyo bölünmelerinde verimi sınırlayabilir.",
            "riskRewardHint": "Dengeli ama orta düzey büyüme sağlar",
            "riskLevel": "MODERATE",
            "choicePoints": 74,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.86,
            "luckVarianceMax": 1.08,
            "isBottleneckError": false,
            "consequenceNote": "Embriyo bölünmeye devam etti ancak büyüme hızı orta düzeyde seyretti."
          },
          {
            "id": "lab_inc_standard",
            "title": "Yüksek Oksijenli (%20) ve Yoğun Glikozlu Ortam",
            "scientificSummary": "Hücrelerin enerji üretimini artırmak için daha fazla oksijen ve yoğun şeker içeren hızlı büyüme çözeltisi kullanma.",
            "riskRewardHint": "Enerji sağlar ama oksidatif stres oluşturabilir",
            "riskLevel": "HIGH",
            "choicePoints": 45,
            "viabilityDelta": -0.17,
            "luckVarianceMin": 0.76,
            "luckVarianceMax": 1.02,
            "isBottleneckError": false,
            "consequenceNote": "Yüksek oksijen ve yoğun şeker erken embriyoda metabolik stres yaratarak bölünmeyi yavaşlattı."
          }
        ]
      }
    ]
  },
  {
    "id": "stage_sheep_c",
    "stageNumber": 4,
    "title": "Aşama 4: C Koyunu (Taşıyıcı Anne)",
    "roleTag": "RAHME YERLEŞME • GEBELİK • DOĞUM",
    "objective": "Gelişen embriyoyu döngüsü uyumlu taşıyıcı anneye aktarın ve gebeliği takip edin.",
    "chanceFactorExplanation": "Embriyonun rahme tutunması, plasenta gelişimi ve doğum sürecindeki biyolojik şans sonucu belirler.",
    "diagramType": "SHEEP_C_SURROGATE",
    "illustrationUrl": "/images/img_sheep_c_surrogate.jpg",
    "steps": [
      {
        "id": "step_c_estrus",
        "title": "Taşıyıcı Koyunun Üreme Döngüsü Uyumu",
        "prompt": "Embriyonun rahme tutunabilmesi için hangi taşıyıcı koyunu seçeceksiniz?",
        "isCriticalBottleneck": true,
        "bottleneckLabel": "Kritik Adım: Taşıyıcı Anne Rahim Uyumu",
        "options": [
          {
            "id": "c_estrus_synced",
            "title": "Embriyo Günüyle Eşzamanlı Genç-Sağlıklı Taşıyıcı",
            "scientificSummary": "Üreme döngüsü ve hormon seviyesi embriyonun gelişim günüyle birebir eşleştirilmiş sağlıklı taşıyıcı koyun.",
            "riskRewardHint": "Rahme tutunma ihtimalini artırır",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.16,
            "luckVarianceMin": 0.94,
            "luckVarianceMax": 1.16,
            "isBottleneckError": false,
            "consequenceNote": "Taşıyıcı annenin rahmi embriyonun tutunmasına uygun hormon dengesine sahipti."
          },
          {
            "id": "c_estrus_offset",
            "title": "1 Gün Farklı Üreme Döngüsüne Sahip Taşıyıcı",
            "scientificSummary": "Genel sağlık durumu iyi olan ancak hormon takvimi embriyonun gelişim günüyle yaklaşık 24 saat fark gösteren taşıyıcı.",
            "riskRewardHint": "Kısmi tutunma şansı sunar",
            "riskLevel": "MODERATE",
            "choicePoints": 72,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.85,
            "luckVarianceMax": 1.07,
            "isBottleneckError": false,
            "consequenceNote": "Küçük hormon zamanlama farkı nedeniyle embriyonun rahme yerleşmesi ek süre aldı."
          },
          {
            "id": "c_estrus_mismatch",
            "title": "Fiziksel Dayanıklılığı Yüksek Yetişkin Taşıyıcı",
            "scientificSummary": "Doğal direnci yüksek ve iri yapılı olduğu için tercih edilen ancak üreme döngüsü embriyo evresine göre ayarlanmamış taşıyıcı koyun.",
            "riskRewardHint": "Güçlü yapılıdır ama rahim uyumu düşük olabilir",
            "riskLevel": "HIGH",
            "choicePoints": 22,
            "viabilityDelta": -0.32,
            "luckVarianceMin": 0.68,
            "luckVarianceMax": 0.95,
            "isBottleneckError": true,
            "consequenceNote": "Üreme döngüsü embriyo evresiyle uyuşmadığı için rahim duvarı embriyoyu kabul edemedi."
          }
        ]
      },
      {
        "id": "step_c_transfer",
        "title": "Embriyo Aktarım Planı",
        "prompt": "Taşıyıcı C koyununun rahmine embriyoyu hangi yöntemle aktaracaksınız?",
        "isCriticalBottleneck": false,
        "bottleneckLabel": null,
        "options": [
          {
            "id": "c_trans_excessive",
            "title": "Sayısal Şansı Artırmak İçin 5+ Embriyo Aktarımı",
            "scientificSummary": "En az birinin tutunma olasılığını artırmak amacıyla aynı anda beş veya daha fazla embriyoyu rahme yerleştirme.",
            "riskRewardHint": "Tutunma sayısını zorlar ama besin rekabeti doğurur",
            "riskLevel": "HIGH",
            "choicePoints": 40,
            "viabilityDelta": -0.18,
            "luckVarianceMin": 0.74,
            "luckVarianceMax": 1.01,
            "isBottleneckError": false,
            "consequenceNote": "Çok sayıda embriyo rahimde besin ve alan rekabeti oluşturarak gebeliği zorlaştırdı."
          },
          {
            "id": "c_trans_three",
            "title": "Orta Düzeyde 3 Embriyo ile Denge Transferi",
            "scientificSummary": "Tek embriyoda yaşanabilecek kayıp riskini azaltmak için seçilmiş üç embriyoyu birlikte aktarma.",
            "riskRewardHint": "Dengeli ama plasenta alanı paylaşımı gerektirir",
            "riskLevel": "MODERATE",
            "choicePoints": 74,
            "viabilityDelta": 0.02,
            "luckVarianceMin": 0.86,
            "luckVarianceMax": 1.08,
            "isBottleneckError": false,
            "consequenceNote": "Üçlü aktarım tutunmayı destekledi ancak rahim içi besin paylaşımını artırdı."
          },
          {
            "id": "c_trans_optimal",
            "title": "Seçilmiş 1–2 Sağlıklı Embriyonun Hassas Transferi",
            "scientificSummary": "Bölünme kalitesi gözlenmiş 1–2 sağlıklı embriyonun rahimde yeterli besin ve alan kalacak biçimde yerleştirilmesi.",
            "riskRewardHint": "Sağlıklı gebelik gelişimini destekler",
            "riskLevel": "LOW",
            "choicePoints": 99,
            "viabilityDelta": 0.12,
            "luckVarianceMin": 0.93,
            "luckVarianceMax": 1.14,
            "isBottleneckError": false,
            "consequenceNote": "Rahimde dengeli gelişim için yeterli besin ve plasenta alanı sağlandı."
          }
        ]
      }
    ]
  }
];
