import type { BiologyTerm } from '../types';

export const ALL_QUESTION_TERMS: BiologyTerm[] = [
  {
    "id": "q_easy_01",
    "title": "Klonlama Kavramı",
    "subtitle": "Temel Bilgi",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama nedir?",
    "options": [
      {
        "id": "q_easy_01_0",
        "label": "Bir canlının beslenmesini değiştirme işlemi",
        "isCorrect": false,
        "quickFeedback": "Klonlama beslenme ya da yaş belirleme değil, genetik kopya oluşturma sürecidir."
      },
      {
        "id": "q_easy_01_1",
        "label": "Genetik olarak aynı veya çok benzer kopyalar oluşturma işlemi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonlama, genetik olarak aynı veya çok benzer kopyalar oluşturma işlemidir."
      },
      {
        "id": "q_easy_01_2",
        "label": "Canlıların yaşını belirleme işlemi",
        "isCorrect": false,
        "quickFeedback": "Klonlama beslenme ya da yaş belirleme değil, genetik kopya oluşturma sürecidir."
      },
      {
        "id": "q_easy_01_3",
        "label": "Hücreleri yok etme işlemi",
        "isCorrect": false,
        "quickFeedback": "Klonlama beslenme ya da yaş belirleme değil, genetik kopya oluşturma sürecidir."
      }
    ],
    "remediation": {
      "title": "Klonlama Nedir?",
      "summary": "Klonlama, bir hücre ya da canlının kalıtsal bilgisi esas alınarak genetik olarak aynı veya çok benzer kopyalarının üretilmesidir.",
      "schematicPoints": [
        "Eşeyli üreme yerine vücut hücresi çekirdeği kullanılır.",
        "Oluşan birey çekirdek DNA'sı yönünden verici canlıya benzer."
      ],
      "analogy": "Bir belgenin birebir fotokopisini almak gibidir; içerik aynı kalır.",
      "diagramType": "CLONING_OVERVIEW"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_02",
    "title": "Klon Kavramı",
    "subtitle": "Temel Bilgi",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama sonucunda oluşturulan canlıya ne denir?",
    "options": [
      {
        "id": "q_easy_02_0",
        "label": "Klon",
        "isCorrect": true,
        "quickFeedback": "Harika! Klonlama yöntemiyle elde edilen canlıya klon adı verilir."
      },
      {
        "id": "q_easy_02_1",
        "label": "Mutasyon",
        "isCorrect": false,
        "quickFeedback": "Mutasyon DNA değişimi, hibrit melez, fosil ise kalıntıdır; doğru yanıt klondur."
      },
      {
        "id": "q_easy_02_2",
        "label": "Hibrit",
        "isCorrect": false,
        "quickFeedback": "Mutasyon DNA değişimi, hibrit melez, fosil ise kalıntıdır; doğru yanıt klondur."
      },
      {
        "id": "q_easy_02_3",
        "label": "Fosil",
        "isCorrect": false,
        "quickFeedback": "Mutasyon DNA değişimi, hibrit melez, fosil ise kalıntıdır; doğru yanıt klondur."
      }
    ],
    "remediation": {
      "title": "Klon Ne Demektir?",
      "summary": "Klonlama sonucunda ortaya çıkan ve genetik yapısı verici canlıyla neredeyse aynı olan yeni bireye 'klon' denir.",
      "schematicPoints": [
        "Klon, İngilizce 'clone' kelimesinden gelir ve kopya canlıyı ifade eder.",
        "Doğal tek yumurta ikizleri de birer doğal klon örneğidir."
      ],
      "analogy": "Aynı kalıptan çıkan iki heykel gibi; ikincisi birincisinin klonudur.",
      "diagramType": "CLONING_OVERVIEW"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_03",
    "title": "Dolly'nin Yöntemi",
    "subtitle": "Klonlama Tarihi",
    "difficulty": "EASY",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Dünyaca tanınan koyun Dolly hangi yöntemle klonlanmıştır?",
    "options": [
      {
        "id": "q_easy_03_0",
        "label": "Yapay seçilim",
        "isCorrect": false,
        "quickFeedback": "Dolly spermle döllenmeyle değil, vücut hücresi çekirdeğinin yumurtaya aktarılmasıyla üretildi."
      },
      {
        "id": "q_easy_03_1",
        "label": "Somatik hücre çekirdeği transferi",
        "isCorrect": true,
        "quickFeedback": "Tebrikler! Dolly, somatik hücre çekirdeği transferi (SCNT) yöntemiyle üretildi."
      },
      {
        "id": "q_easy_03_2",
        "label": "Aşılama",
        "isCorrect": false,
        "quickFeedback": "Dolly spermle döllenmeyle değil, vücut hücresi çekirdeğinin yumurtaya aktarılmasıyla üretildi."
      },
      {
        "id": "q_easy_03_3",
        "label": "Döllenme",
        "isCorrect": false,
        "quickFeedback": "Dolly spermle döllenmeyle değil, vücut hücresi çekirdeğinin yumurtaya aktarılmasıyla üretildi."
      }
    ],
    "remediation": {
      "title": "Somatik Hücre Çekirdeği Transferi",
      "summary": "1996 yılında klonlanan Dolly, yetişkin bir koyunun vücut hücresi çekirdeğinin çekirdeksiz yumurtaya aktarılmasıyla dünyaya gelmiştir.",
      "schematicPoints": [
        "Yetişkin bir memelinin vücut hücresinden ilk kez yeni bir canlı elde edildi.",
        "Bu teknikte sperm ve döllenme kullanılmaz."
      ],
      "analogy": "Eski bir arabanın motorunu (çekirdeğini) başka bir gövdeye (yumurtaya) takıp yeniden çalıştırmak gibidir.",
      "diagramType": "NUCLEAR_TRANSFER"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_04",
    "title": "Dolly'nin Hücre Kaynağı",
    "subtitle": "B Koyunu Vericisi",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Dolly'nin klonlanmasında çekirdek hangi hücreden alınmıştır?",
    "options": [
      {
        "id": "q_easy_04_0",
        "label": "Yumurta hücresi",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde çekirdek vericisi olarak yetişkin bir koyunun meme bezi hücresi kullanıldı."
      },
      {
        "id": "q_easy_04_1",
        "label": "Sinir hücresi",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde çekirdek vericisi olarak yetişkin bir koyunun meme bezi hücresi kullanıldı."
      },
      {
        "id": "q_easy_04_2",
        "label": "Yetişkin koyunun meme bezi hücresi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Dolly'nin genetik bilgisi yetişkin bir koyunun meme bezi hücresinden alındı."
      },
      {
        "id": "q_easy_04_3",
        "label": "Kan hücresi",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde çekirdek vericisi olarak yetişkin bir koyunun meme bezi hücresi kullanıldı."
      }
    ],
    "remediation": {
      "title": "Meme Bezi Hücresi Kullanımı",
      "summary": "Dolly deneyinde 6 yaşındaki yetişkin bir koyunun meme bezinden alınan vücut hücresi çekirdek kaynağı olarak kullanıldı.",
      "schematicPoints": [
        "Meme bezi hücresi bir vücut (somatik) hücresidir.",
        "2n kromozomlu çekirdek tüm vücut genetik bilgisini taşır."
      ],
      "analogy": "Vücudun herhangi bir bölümündeki kütüphaneden (meme bezi hücresi) tam ansiklopedi setini almak gibidir.",
      "diagramType": "DOLLY_MAMMARY"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_05",
    "title": "Çekirdekteki Kalıtım",
    "subtitle": "Hücre Yapısı",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Hücre çekirdeğinde ağırlıklı olarak hangi kalıtsal bilgi bulunur?",
    "options": [
      {
        "id": "q_easy_05_0",
        "label": "DNA",
        "isCorrect": true,
        "quickFeedback": "Kesinlikle! Kalıtsal özellikleri belirleyen DNA molekülü hücre çekirdeğinde yer alır."
      },
      {
        "id": "q_easy_05_1",
        "label": "Su",
        "isCorrect": false,
        "quickFeedback": "Su, yağ ve glikoz kalıtsal bilgi taşımaz; kalıtsal bilgi DNA'dadır."
      },
      {
        "id": "q_easy_05_2",
        "label": "Yağ",
        "isCorrect": false,
        "quickFeedback": "Su, yağ ve glikoz kalıtsal bilgi taşımaz; kalıtsal bilgi DNA'dadır."
      },
      {
        "id": "q_easy_05_3",
        "label": "Glikoz",
        "isCorrect": false,
        "quickFeedback": "Su, yağ ve glikoz kalıtsal bilgi taşımaz; kalıtsal bilgi DNA'dadır."
      }
    ],
    "remediation": {
      "title": "Çekirdek ve DNA",
      "summary": "Ökaryot hücrelerde canlının kalıtsal özelliklerini kodlayan DNA molekülleri kromozomlar halinde çekirdeğin içinde korunur.",
      "schematicPoints": [
        "DNA canlının genetik şifresini taşır.",
        "Klonlamada aktarılan şey aslında bu çekirdek DNA'sıdır."
      ],
      "analogy": "Çekirdek kasa, DNA ise o kasanın içindeki ana şifre defteridir.",
      "diagramType": "DNA_NUCLEUS"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_06",
    "title": "Somatik Hücre Tanımı",
    "subtitle": "Hücre Çeşitleri",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Somatik hücre neyi ifade eder?",
    "options": [
      {
        "id": "q_easy_06_0",
        "label": "Üreme hücresi",
        "isCorrect": false,
        "quickFeedback": "Yumurta ve sperm üreme hücresidir; somatik hücre vücut hücresi anlamına gelir."
      },
      {
        "id": "q_easy_06_1",
        "label": "Vücut hücresi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Somatik hücre, sperm ve yumurta dışındaki tüm vücut hücreleridir."
      },
      {
        "id": "q_easy_06_2",
        "label": "Sadece yumurta hücresi",
        "isCorrect": false,
        "quickFeedback": "Yumurta ve sperm üreme hücresidir; somatik hücre vücut hücresi anlamına gelir."
      },
      {
        "id": "q_easy_06_3",
        "label": "Sadece sperm hücresi",
        "isCorrect": false,
        "quickFeedback": "Yumurta ve sperm üreme hücresidir; somatik hücre vücut hücresi anlamına gelir."
      }
    ],
    "remediation": {
      "title": "Somatik (Vücut) Hücre",
      "summary": "Canlının deri, kas, meme bezi veya karaciğer gibi dokularını oluşturan ve tam kromozom sayısına (2n) sahip hücrelere somatik hücre denir.",
      "schematicPoints": [
        "Üreme hücreleri (n) değil, vücut hücreleridir (2n).",
        "Klonlamada çekirdek kaynağı olarak kullanılırlar."
      ],
      "analogy": "Bir binanın duvarlarını oluşturan standart tuğlalar vücut hücreleridir.",
      "diagramType": "SOMATIC_VS_GERM"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_07",
    "title": "Çekirdek Çıkarma Amacı",
    "subtitle": "A Koyunu İşlemi",
    "difficulty": "EASY",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Klonlama çalışmalarında yumurta hücresinin çekirdeğinin çıkarılmasının temel amacı nedir?",
    "options": [
      {
        "id": "q_easy_07_0",
        "label": "Hücreyi büyütmek",
        "isCorrect": false,
        "quickFeedback": "Amaç yumurta hücresinin kendi çekirdek DNA'sını ortamdan uzaklaştırıp yeni çekirdeğe yer açmaktır."
      },
      {
        "id": "q_easy_07_1",
        "label": "Yumurta hücresinin kendi çekirdek DNA'sını devre dışı bırakmak",
        "isCorrect": true,
        "quickFeedback": "Doğru! Yumurta hücresinin kendi DNA'sı çıkarılır ki yerine klonlanacak DNA konabilsin."
      },
      {
        "id": "q_easy_07_2",
        "label": "Hücreyi renklendirmek",
        "isCorrect": false,
        "quickFeedback": "Amaç yumurta hücresinin kendi çekirdek DNA'sını ortamdan uzaklaştırıp yeni çekirdeğe yer açmaktır."
      },
      {
        "id": "q_easy_07_3",
        "label": "DNA'yı tamamen yok etmek",
        "isCorrect": false,
        "quickFeedback": "Amaç yumurta hücresinin kendi çekirdek DNA'sını ortamdan uzaklaştırıp yeni çekirdeğe yer açmaktır."
      }
    ],
    "remediation": {
      "title": "Yumurtanın Çekirdeği Neden Çıkarılır?",
      "summary": "Yumurta hücresinin kendi çekirdeği kalırsa yeni aktarılan çekirdekle kromozomlar üst üste biner. Bu yüzden yumurtanın kendi çekirdek DNA'sı çıkarılır.",
      "schematicPoints": [
        "Yumurta hücresi boşaltılmış olur ama besleyici sitoplazması korunur.",
        "Böylece yeni canlı yumurta vericisinin değil, çekirdek vericisinin özelliklerini taşır."
      ],
      "analogy": "Eski çizimi tahtadan silip üzerine yeni resmi çizmeye benzer.",
      "diagramType": "ENUCLEATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_08",
    "title": "Çekirdeksiz Yumurtaya Aktarım",
    "subtitle": "Transfer Adımı",
    "difficulty": "EASY",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Klonlama işleminde çekirdeği çıkarılmış yumurta hücresine ne aktarılır?",
    "options": [
      {
        "id": "q_easy_08_0",
        "label": "Bir somatik hücre çekirdeği",
        "isCorrect": true,
        "quickFeedback": "Harika! Çekirdeği çıkarılmış yumurtaya kopyalanacak canlının somatik hücre çekirdeği aktarılır."
      },
      {
        "id": "q_easy_08_1",
        "label": "Bir kemik parçası",
        "isCorrect": false,
        "quickFeedback": "Çekirdeksiz yumurta hücresine klonlanacak bireyin somatik (vücut) hücre çekirdeği yerleştirilir."
      },
      {
        "id": "q_easy_08_2",
        "label": "Bir bakteri",
        "isCorrect": false,
        "quickFeedback": "Çekirdeksiz yumurta hücresine klonlanacak bireyin somatik (vücut) hücre çekirdeği yerleştirilir."
      },
      {
        "id": "q_easy_08_3",
        "label": "Bir kan damlası",
        "isCorrect": false,
        "quickFeedback": "Çekirdeksiz yumurta hücresine klonlanacak bireyin somatik (vücut) hücre çekirdeği yerleştirilir."
      }
    ],
    "remediation": {
      "title": "Çekirdek Transferi",
      "summary": "Çekirdeği çıkarılan yumurta hücresi alıcı görevi görür. İçine kopyalanmak istenen canlıdan alınan bir vücut hücresi çekirdeği aktarılır.",
      "schematicPoints": [
        "Alıcı: Çekirdeği çıkarılmış yumurta hücresi.",
        "Verici: Tam DNA taşıyan somatik hücre çekirdeği."
      ],
      "analogy": "Boş kasetin içine yeni bir müzik kaydı yüklemek gibidir.",
      "diagramType": "NUCLEAR_TRANSFER"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_09",
    "title": "Taşıyıcı Annenin Görevi",
    "subtitle": "C Koyunu Rolü",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama çalışmalarında taşıyıcı anne ne işe yarar?",
    "options": [
      {
        "id": "q_easy_09_0",
        "label": "DNA'yı üretir",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne DNA vermez veya gen değiştirmez; yalnızca embriyonun gelişeceği rahim ortamını sağlar."
      },
      {
        "id": "q_easy_09_1",
        "label": "Embriyonun gelişeceği ortamı sağlar",
        "isCorrect": true,
        "quickFeedback": "Doğru! Taşıyıcı anne rahminde embriyonun beslenip doğuma kadar gelişmesini sağlar."
      },
      {
        "id": "q_easy_09_2",
        "label": "Yumurta hücresini oluşturur",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne DNA vermez veya gen değiştirmez; yalnızca embriyonun gelişeceği rahim ortamını sağlar."
      },
      {
        "id": "q_easy_09_3",
        "label": "Klonun genlerini değiştirir",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne DNA vermez veya gen değiştirmez; yalnızca embriyonun gelişeceği rahim ortamını sağlar."
      }
    ],
    "remediation": {
      "title": "Taşıyıcı Anne (C Koyunu)",
      "summary": "Laboratuvarda bölünmeye başlayan embriyo, büyümesi ve doğuma ulaşması için taşıyıcı bir annenin rahmine yerleştirilir.",
      "schematicPoints": [
        "Çekirdek DNA'sına katkı yapmaz.",
        "Gebelik süresince besin, oksijen ve güvenli gelişim ortamı sunar."
      ],
      "analogy": "Tohum başka bitkiden gelse de onu büyüten verimli toprak ve sera gibidir.",
      "diagramType": "SHEEP_C_SURROGATE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_10",
    "title": "Klonların Özellikleri",
    "subtitle": "Genetik & Çevre",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      {
        "id": "q_easy_10_0",
        "label": "Her klon tamamen aynı davranışlara sahip olur",
        "isCorrect": false,
        "quickFeedback": "Klonlama hayvanlarda da yapılır ve DNA gerektirir; doğru ifade genetik özelliklerin benzer olabileceğidir."
      },
      {
        "id": "q_easy_10_1",
        "label": "Klonların genetik özellikleri benzer olabilir",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonların genetik özellikleri büyük ölçüde benzerdir; ancak davranışlar çevreden etkilenir."
      },
      {
        "id": "q_easy_10_2",
        "label": "Klonlama yalnızca bitkilerde yapılır",
        "isCorrect": false,
        "quickFeedback": "Klonlama hayvanlarda da yapılır ve DNA gerektirir; doğru ifade genetik özelliklerin benzer olabileceğidir."
      },
      {
        "id": "q_easy_10_3",
        "label": "Klonlama için DNA gerekli değildir",
        "isCorrect": false,
        "quickFeedback": "Klonlama hayvanlarda da yapılır ve DNA gerektirir; doğru ifade genetik özelliklerin benzer olabileceğidir."
      }
    ],
    "remediation": {
      "title": "Klonlarda Genetik Benzerlik",
      "summary": "Klon canlılar aynı çekirdek DNA'sını paylaştıkları için genetik özellikleri çok benzerdir; fakat çevre ve yaşam deneyimleri farklı olabilir.",
      "schematicPoints": [
        "DNA olmadan klonlama yapılamaz.",
        "Bitki ve hayvanlarda farklı klonlama teknikleri uygulanabilir."
      ],
      "analogy": "Aynı nota kağıdını çalan iki müzisyenin farklı salonlarda biraz farklı tını vermesi gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_11",
    "title": "Doğal Klon Örneği",
    "subtitle": "Tek Yumurta İkizleri",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Tek yumurta ikizleri hangi açıdan doğal klonlara örnek gösterilebilir?",
    "options": [
      {
        "id": "q_easy_11_0",
        "label": "Benzer genetik bilgi taşımaları",
        "isCorrect": true,
        "quickFeedback": "Doğru! Tek yumurta ikizleri aynı zigottan bölündüğü için aynı genetik bilgiyi taşır."
      },
      {
        "id": "q_easy_11_1",
        "label": "Farklı türlerden olmaları",
        "isCorrect": false,
        "quickFeedback": "Tek yumurta ikizleri tek bir döllenmiş yumurtadan oluşur ve benzer genetik bilgi taşır."
      },
      {
        "id": "q_easy_11_2",
        "label": "Farklı kromozom sayılarına sahip olmaları",
        "isCorrect": false,
        "quickFeedback": "Tek yumurta ikizleri tek bir döllenmiş yumurtadan oluşur ve benzer genetik bilgi taşır."
      },
      {
        "id": "q_easy_11_3",
        "label": "Birbirlerinden farklı yumurtalardan oluşmaları",
        "isCorrect": false,
        "quickFeedback": "Tek yumurta ikizleri tek bir döllenmiş yumurtadan oluşur ve benzer genetik bilgi taşır."
      }
    ],
    "remediation": {
      "title": "Doğal Klonlar: Tek Yumurta İkizleri",
      "summary": "Tek yumurta ikizleri, başlangıçtaki tek bir embriyonun erken dönemde ikiye ayrılmasıyla oluştuğu için genetik yapıları birbirinin kopyasıdır.",
      "schematicPoints": [
        "Aynı türdendirler ve kromozom sayıları eşittir.",
        "Genetik bilgi ortak olduğu için doğadaki klon örneğidirler."
      ],
      "analogy": "Tek bir hamurun iki eşit parçaya bölünüp aynı tarifle pişirilmesi gibidir.",
      "diagramType": "IDENTICAL_TWINS"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_12",
    "title": "Kullanım Alanları",
    "subtitle": "Bilim & Biyoteknoloji",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama işlemi aşağıdaki alanlardan hangisinde kullanılabilir?",
    "options": [
      {
        "id": "q_easy_12_0",
        "label": "Bilimsel araştırmalar",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonlama tıp, genetik ve biyoloji alanındaki bilimsel araştırmalarda kullanılır."
      },
      {
        "id": "q_easy_12_1",
        "label": "Yalnızca ulaşım",
        "isCorrect": false,
        "quickFeedback": "Klonlama biyolojik bir teknik olup ulaşım ya da inşaat değil, bilimsel araştırmalarda kullanılır."
      },
      {
        "id": "q_easy_12_2",
        "label": "Yalnızca inşaat",
        "isCorrect": false,
        "quickFeedback": "Klonlama biyolojik bir teknik olup ulaşım ya da inşaat değil, bilimsel araştırmalarda kullanılır."
      },
      {
        "id": "q_easy_12_3",
        "label": "Yalnızca meteoroloji",
        "isCorrect": false,
        "quickFeedback": "Klonlama biyolojik bir teknik olup ulaşım ya da inşaat değil, bilimsel araştırmalarda kullanılır."
      }
    ],
    "remediation": {
      "title": "Klonlamanın Kullanım Alanı",
      "summary": "Klonlama; hastalıkların incelenmesi, hücre yenilenmesi ve genetik çalışmalar gibi bilimsel araştırmalarda önemli bir araçtır.",
      "schematicPoints": [
        "Tıp ve biyoteknoloji araştırmalarında yararlanılır.",
        "Hücrelerin nasıl geliştiğini anlamaya yardımcı olur."
      ],
      "analogy": "Bir mekanizmayı anlamak için laboratuvarda kontrollü modeller üretmek gibidir.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_13",
    "title": "Terapötik Klonlama",
    "subtitle": "Tedavi Araştırmaları",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Terapötik klonlamanın temel amacı nedir?",
    "options": [
      {
        "id": "q_easy_13_0",
        "label": "Yeni bir birey doğurmak",
        "isCorrect": false,
        "quickFeedback": "Yeni bir birey doğurtmak üreme amaçlı klonlamadır; terapötik klonlama hücre ve doku elde etmeyi hedefler."
      },
      {
        "id": "q_easy_13_1",
        "label": "Hücre ve doku araştırmaları için hücre elde etmek",
        "isCorrect": true,
        "quickFeedback": "Harika! Terapötik (tedavi amaçlı) klonlamada hedef yeni bir birey değil, araştırma ve doku hücreleri üretmektir."
      },
      {
        "id": "q_easy_13_2",
        "label": "Canlıların rengini değiştirmek",
        "isCorrect": false,
        "quickFeedback": "Yeni bir birey doğurtmak üreme amaçlı klonlamadır; terapötik klonlama hücre ve doku elde etmeyi hedefler."
      },
      {
        "id": "q_easy_13_3",
        "label": "Canlıların yaşını artırmak",
        "isCorrect": false,
        "quickFeedback": "Yeni bir birey doğurtmak üreme amaçlı klonlamadır; terapötik klonlama hücre ve doku elde etmeyi hedefler."
      }
    ],
    "remediation": {
      "title": "Terapötik (Tedavi Amaçlı) Klonlama",
      "summary": "Terapötik klonlamada embriyo taşıyıcı anneye verilmez; laboratuvarda kök hücre ve doku araştırmaları için hücreler elde edilir.",
      "schematicPoints": [
        "Amaç doğurtmak değil, hücre ve doku üretmektir.",
        "Hasarlı dokuların onarımı üzerine araştırmalara zemin hazırlar."
      ],
      "analogy": "Yeni bir araç üretmek yerine bozulan parça için yedek parça (doku) geliştirmeye benzer.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_14",
    "title": "Üreme Amaçlı Klonlama",
    "subtitle": "Klonlama Türleri",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Üreme amaçlı klonlamanın hedefi nedir?",
    "options": [
      {
        "id": "q_easy_14_0",
        "label": "Yeni bir birey oluşturmak",
        "isCorrect": true,
        "quickFeedback": "Doğru! Üreme amaçlı klonlamada embriyo taşıyıcı anneye aktarılır ve yeni bir birey doğması hedeflenir."
      },
      {
        "id": "q_easy_14_1",
        "label": "Sadece DNA'yı incelemek",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde olduğu gibi üreme amaçlı klonlamanın temel hedefi yeni bir canlı birey oluşturmaktır."
      },
      {
        "id": "q_easy_14_2",
        "label": "Hücreleri dondurmak",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde olduğu gibi üreme amaçlı klonlamanın temel hedefi yeni bir canlı birey oluşturmaktır."
      },
      {
        "id": "q_easy_14_3",
        "label": "Hastalıkları doğrudan tedavi etmek",
        "isCorrect": false,
        "quickFeedback": "Dolly deneyinde olduğu gibi üreme amaçlı klonlamanın temel hedefi yeni bir canlı birey oluşturmaktır."
      }
    ],
    "remediation": {
      "title": "Üreme Amaçlı Klonlama",
      "summary": "Üreme amaçlı klonlamada oluşturulan embriyo taşıyıcı anne rahmine yerleştirilir ve genetik olarak benzer yeni bir bireyin dünyaya gelmesi amaçlanır.",
      "schematicPoints": [
        "Sonuçta canlı bir organizma (örneğin klon kuzu) doğar.",
        "Taşıyıcı anne aşamasını içerir."
      ],
      "analogy": "Bir bitkinin dalından yeni bir saksıda bağımsız bir ağaç yetiştirmek gibidir.",
      "diagramType": "SHEEP_C_SURROGATE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_15",
    "title": "DNA'nın Görevi",
    "subtitle": "Temel Genetik",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "DNA'nın temel görevi nedir?",
    "options": [
      {
        "id": "q_easy_15_0",
        "label": "Kalıtsal bilgiyi taşımak",
        "isCorrect": true,
        "quickFeedback": "Doğru! DNA canlının tüm kalıtsal bilgisini taşır ve nesilden nesile aktarır."
      },
      {
        "id": "q_easy_15_1",
        "label": "Vücut sıcaklığını ölçmek",
        "isCorrect": false,
        "quickFeedback": "Sindirim enzimlerle, oksijen taşıma ise hemoglobinle olur; DNA'nın görevi kalıtsal bilgiyi taşımaktır."
      },
      {
        "id": "q_easy_15_2",
        "label": "Besinleri sindirmek",
        "isCorrect": false,
        "quickFeedback": "Sindirim enzimlerle, oksijen taşıma ise hemoglobinle olur; DNA'nın görevi kalıtsal bilgiyi taşımaktır."
      },
      {
        "id": "q_easy_15_3",
        "label": "Oksijen taşımak",
        "isCorrect": false,
        "quickFeedback": "Sindirim enzimlerle, oksijen taşıma ise hemoglobinle olur; DNA'nın görevi kalıtsal bilgiyi taşımaktır."
      }
    ],
    "remediation": {
      "title": "DNA Ne İş Yapar?",
      "summary": "DNA, hücredeki protein sentezini ve canlıya özgü kalıtsal özellikleri şifreleyen ana genetik moleküldür.",
      "schematicPoints": [
        "Göz renginden organ yapısına kadar pek çok bilginin kodunu taşır.",
        "Hücre bölünürken yeni hücrelere aktarılır."
      ],
      "analogy": "Canlının tüm yapı planını içinde barındıran ana yazılım kodudur.",
      "diagramType": "DNA_NUCLEUS"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_16",
    "title": "Embriyo Tanımı",
    "subtitle": "Gelişim Biyolojisi",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Embriyo nedir?",
    "options": [
      {
        "id": "q_easy_16_0",
        "label": "Gelişimin erken dönemindeki canlı",
        "isCorrect": true,
        "quickFeedback": "Doğru! Embriyo, bir canlının gelişim sürecindeki en erken dönemidir."
      },
      {
        "id": "q_easy_16_1",
        "label": "Yetişkin bir hayvan",
        "isCorrect": false,
        "quickFeedback": "Embriyo bir bakteri ya da yetişkin canlı değil, gelişimin erken dönemindeki canlıdır."
      },
      {
        "id": "q_easy_16_2",
        "label": "Bir çeşit bakteri",
        "isCorrect": false,
        "quickFeedback": "Embriyo bir bakteri ya da yetişkin canlı değil, gelişimin erken dönemindeki canlıdır."
      },
      {
        "id": "q_easy_16_3",
        "label": "Bir organ",
        "isCorrect": false,
        "quickFeedback": "Embriyo bir bakteri ya da yetişkin canlı değil, gelişimin erken dönemindeki canlıdır."
      }
    ],
    "remediation": {
      "title": "Embriyo Evresi",
      "summary": "Döllenme ya da çekirdek transferi sonrasında ilk hücre bölünmeleriyle oluşan erken dönem gelişim aşamasına embriyo denir.",
      "schematicPoints": [
        "Tek hücreden çok hücreli yapıya doğru hızla bölünür.",
        "Taşıyıcı anne rahmine bu dönemde aktarılır."
      ],
      "analogy": "Büyük bir ağacın ilk filiz vermeye başladığı başlangıç evresi gibidir.",
      "diagramType": "EMBRYO_DIVISION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_17",
    "title": "Hücre Bölünmesi",
    "subtitle": "Büyüme ve Gelişme",
    "difficulty": "EASY",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Hücre bölünmesi canlılarda hangi süreç için gereklidir?",
    "options": [
      {
        "id": "q_easy_17_0",
        "label": "Büyüme ve gelişme",
        "isCorrect": true,
        "quickFeedback": "Doğru! Tek hücreli embriyonun çok hücreli canlıya dönüşmesi hücre bölünmeleri sayesinde olur."
      },
      {
        "id": "q_easy_17_1",
        "label": "Sadece ses üretme",
        "isCorrect": false,
        "quickFeedback": "Hücre bölünmesi canlılarda büyüme, gelişme ve doku yenilenmesi için gereklidir."
      },
      {
        "id": "q_easy_17_2",
        "label": "Işık yayma",
        "isCorrect": false,
        "quickFeedback": "Hücre bölünmesi canlılarda büyüme, gelişme ve doku yenilenmesi için gereklidir."
      },
      {
        "id": "q_easy_17_3",
        "label": "Yer çekimini değiştirme",
        "isCorrect": false,
        "quickFeedback": "Hücre bölünmesi canlılarda büyüme, gelişme ve doku yenilenmesi için gereklidir."
      }
    ],
    "remediation": {
      "title": "Hücre Bölünmesinin Önemi",
      "summary": "Klonlanan tek bir hücre ancak ardışık mitoz bölünmeler geçirerek embriyoyu, ardından organları ve yeni bir canlıyı oluşturabilir.",
      "schematicPoints": [
        "Bölünme olmadan embriyo büyüyemez.",
        "Canlılarda büyüme ve gelişmenin temelidir."
      ],
      "analogy": "Tek bir tuğlanın çoğalarak koca bir duvar örmesine benzer.",
      "diagramType": "EMBRYO_DIVISION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_18",
    "title": "Yanlış İfadeyi Bul",
    "subtitle": "Klonlama Gerçekleri",
    "difficulty": "EASY",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      {
        "id": "q_easy_18_0",
        "label": "Bilimsel araştırmalarda kullanılabilir",
        "isCorrect": false,
        "quickFeedback": "Dikkat! Soru 'hangisi yanlıştır' diye soruyor. Klonlama her zaman doğal yolla gerçekleşmez; laboratuvarda da yapılır."
      },
      {
        "id": "q_easy_18_1",
        "label": "Genetik benzerlik sağlayabilir",
        "isCorrect": false,
        "quickFeedback": "Dikkat! Soru 'hangisi yanlıştır' diye soruyor. Klonlama her zaman doğal yolla gerçekleşmez; laboratuvarda da yapılır."
      },
      {
        "id": "q_easy_18_2",
        "label": "Her zaman doğal yolla gerçekleşir",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit! Somatik hücre çekirdeği transferi gibi klonlama yöntemleri laboratuvarda yapay olarak da uygulanır."
      },
      {
        "id": "q_easy_18_3",
        "label": "Farklı canlı türlerinde araştırılmıştır",
        "isCorrect": false,
        "quickFeedback": "Dikkat! Soru 'hangisi yanlıştır' diye soruyor. Klonlama her zaman doğal yolla gerçekleşmez; laboratuvarda da yapılır."
      }
    ],
    "remediation": {
      "title": "Doğal ve Yapay Klonlama",
      "summary": "Tek yumurta ikizleri doğal klon örneğiyken, koyun Dolly gibi örnekler laboratuvar ortamında bilim insanları tarafından gerçekleştirilmiştir.",
      "schematicPoints": [
        "Bilimsel araştırmalarda kullanılır ve genetik benzerlik sağlar.",
        "Her zaman doğal yolla gerçekleştiği iddiası yanlıştır."
      ],
      "analogy": "Doğa bazen kendiliğinden ikiz üretir, laboratuvarda ise insanlar kontrollü şekilde aynı süreci taklit eder.",
      "diagramType": "IDENTICAL_TWINS"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_19",
    "title": "Yumurta Hücresi Kaynağı",
    "subtitle": "Tür Uyumu",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama çalışmalarında kullanılan yumurta hücresi hangi canlıya ait olabilir?",
    "options": [
      {
        "id": "q_easy_19_0",
        "label": "Klonlanacak türle aynı türe ait bir canlıya",
        "isCorrect": true,
        "quickFeedback": "Doğru! Koyun klonlarken aynı türden (bir dişi koyundan) alınan yumurta hücresi kullanılır."
      },
      {
        "id": "q_easy_19_1",
        "label": "Yalnızca bitkilere",
        "isCorrect": false,
        "quickFeedback": "Çekirdek ile yumurta sitoplazmasının uyumlu çalışabilmesi için yumurta hücresi klonlanacak türle aynı türden olmalıdır."
      },
      {
        "id": "q_easy_19_2",
        "label": "Yalnızca bakterilere",
        "isCorrect": false,
        "quickFeedback": "Çekirdek ile yumurta sitoplazmasının uyumlu çalışabilmesi için yumurta hücresi klonlanacak türle aynı türden olmalıdır."
      },
      {
        "id": "q_easy_19_3",
        "label": "Her zaman insana",
        "isCorrect": false,
        "quickFeedback": "Çekirdek ile yumurta sitoplazmasının uyumlu çalışabilmesi için yumurta hücresi klonlanacak türle aynı türden olmalıdır."
      }
    ],
    "remediation": {
      "title": "Türler Arası Uyum",
      "summary": "Aktarılan çekirdeğin sorunsuz çalışabilmesi için alıcı yumurta hücresi genellikle klonlanacak canlıyla aynı türden seçilir.",
      "schematicPoints": [
        "Koyun klonlamak için A koyunu da bir koyundur.",
        "Sitoplazma ve organel uyumu gelişim için şarttır."
      ],
      "analogy": "Aynı marka cihazın yedek bataryasını kullanmak gibi; sistem parçaları birbirine uymalıdır.",
      "diagramType": "SHEEP_A_OOCYTE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_easy_20",
    "title": "Etik Tartışmalar",
    "subtitle": "Bilim ve Toplum",
    "difficulty": "EASY",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama konusunda etik tartışmaların yapılmasının temel nedeni nedir?",
    "options": [
      {
        "id": "q_easy_20_0",
        "label": "Bilimsel ve toplumsal sonuçlarının bulunması",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonlama teknolojisi sağlık, canlı hakları ve toplum düzeni üzerinde önemli sonuçlar doğurabileceği için etik açıdan tartışılır."
      },
      {
        "id": "q_easy_20_1",
        "label": "DNA'nın renksiz olması",
        "isCorrect": false,
        "quickFeedback": "Etik tartışmalar hücrelerin görünümüyle değil, bilimsel ve toplumsal etkileriyle ilgilidir."
      },
      {
        "id": "q_easy_20_2",
        "label": "Hücrelerin mikroskopta görülmesi",
        "isCorrect": false,
        "quickFeedback": "Etik tartışmalar hücrelerin görünümüyle değil, bilimsel ve toplumsal etkileriyle ilgilidir."
      },
      {
        "id": "q_easy_20_3",
        "label": "Canlıların suya ihtiyaç duyması",
        "isCorrect": false,
        "quickFeedback": "Etik tartışmalar hücrelerin görünümüyle değil, bilimsel ve toplumsal etkileriyle ilgilidir."
      }
    ],
    "remediation": {
      "title": "Klonlama ve Bilim Etiği",
      "summary": "Klonlama çalışmaları biyolojik çeşitlilik, hayvan refahı ve insan hakları gibi konularda önemli toplumsal ve bilimsel sonuçlar doğurur.",
      "schematicPoints": [
        "Düşük başarı oranları ve sağlık sorunları etik soruları gündeme getirir.",
        "Bilimsel ilerleme toplum kurallarıyla birlikte değerlendirilir."
      ],
      "analogy": "Güçlü bir teknolojinin nasıl ve hangi sınırlar içinde kullanılacağına karar vermek gibidir.",
      "diagramType": "ETHICS_CONSERVATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_21",
    "title": "SCNT Çekirdek Kaynağı",
    "subtitle": "Çekirdek Transferi",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Somatik hücre çekirdeği transferinde çekirdek hangi kaynaktan alınır?",
    "options": [
      {
        "id": "q_med_21_0",
        "label": "Yumurta hücresinden",
        "isCorrect": false,
        "quickFeedback": "Somatik hücre demek vücut hücresi demektir; üreme hücreleri bu rolü üstlenmez."
      },
      {
        "id": "q_med_21_1",
        "label": "Vücut hücresinden",
        "isCorrect": true,
        "quickFeedback": "Doğru! Adından da anlaşılacağı gibi somatik (vücut) hücresinden alınır."
      },
      {
        "id": "q_med_21_2",
        "label": "Sperm hücresinden",
        "isCorrect": false,
        "quickFeedback": "Somatik hücre demek vücut hücresi demektir; üreme hücreleri bu rolü üstlenmez."
      },
      {
        "id": "q_med_21_3",
        "label": "Bakteri hücresinden",
        "isCorrect": false,
        "quickFeedback": "Somatik hücre demek vücut hücresi demektir; üreme hücreleri bu rolü üstlenmez."
      }
    ],
    "remediation": {
      "title": "Somatik Çekirdek Vericisi",
      "summary": "Klonlanmak istenen canlının vücut hücresinden (2n) alınan çekirdek, tam genetik seti taşıdığı için çekirdek kaynağı olur.",
      "schematicPoints": [
        "Yumurtanın kendi çekirdeği ise çıkarılıp atılır.",
        "Sperm hücresi sürece katılmaz."
      ],
      "analogy": "Mevcut canlının vücudundaki tam DNA dosyasını kopyalamak gibidir.",
      "diagramType": "SOMATIC_VS_GERM"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_22",
    "title": "Aktarılan Çekirdeğin İşlevi",
    "subtitle": "Kalıtsal Yönetim",
    "difficulty": "MEDIUM",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Çekirdeği çıkarılmış yumurta hücresine aktarılan somatik hücre çekirdeğinin temel işlevi nedir?",
    "options": [
      {
        "id": "q_med_22_0",
        "label": "Hücreye kalıtsal çekirdek bilgisini sağlamak",
        "isCorrect": true,
        "quickFeedback": "Doğru! Aktarılan somatik çekirdek, yeni embriyonun tüm kalıtsal yönetim merkezini oluşturur."
      },
      {
        "id": "q_med_22_1",
        "label": "Hücreyi beslemek",
        "isCorrect": false,
        "quickFeedback": "Beslemeyi sitoplazma sağlar; aktarılan çekirdeğin görevi hücreye kalıtsal çekirdek bilgisini vermektir."
      },
      {
        "id": "q_med_22_2",
        "label": "Hücreyi oksijensiz bırakmak",
        "isCorrect": false,
        "quickFeedback": "Beslemeyi sitoplazma sağlar; aktarılan çekirdeğin görevi hücreye kalıtsal çekirdek bilgisini vermektir."
      },
      {
        "id": "q_med_22_3",
        "label": "Hücre zarını parçalamak",
        "isCorrect": false,
        "quickFeedback": "Beslemeyi sitoplazma sağlar; aktarılan çekirdeğin görevi hücreye kalıtsal çekirdek bilgisini vermektir."
      }
    ],
    "remediation": {
      "title": "Yeni Yönetim Merkezi",
      "summary": "Yumurta kendi çekirdeğini kaybettikten sonra yeni bir genetik komuta merkezine ihtiyaç duyar. Bunu aktarılan vücut hücresi çekirdeği sağlar.",
      "schematicPoints": [
        "Sitoplazma besin ve organel desteği verir.",
        "Çekirdek ise kalıtsal bilgiyi (DNA) yönetir."
      ],
      "analogy": "Fabrikanın (yumurtanın) içine yeni yönetim kurulunu (çekirdeği) yerleştirmek gibidir.",
      "diagramType": "NUCLEAR_TRANSFER"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_23",
    "title": "Gelişimi Başlatma",
    "subtitle": "Aktivasyon Adımı",
    "difficulty": "MEDIUM",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Somatik hücre çekirdeği transferinde yeniden oluşturulan hücrenin gelişimini başlatmak için bazı yöntemlerde hangi işlem uygulanır?",
    "options": [
      {
        "id": "q_med_23_0",
        "label": "Hücreyi kurutma",
        "isCorrect": false,
        "quickFeedback": "Hücreyi kurutmak ya da parçalamak canlılığı bitirir; bölünmeyi başlatmak için elektriksel uyarı veya kimyasal aktivasyon gerekir."
      },
      {
        "id": "q_med_23_1",
        "label": "Elektriksel uyarı veya kimyasal aktivasyon",
        "isCorrect": true,
        "quickFeedback": "Mükemmel! Elektrik uyarısı ve kimyasal aktivasyon, sperm olmadan bölünme sürecini tetikler."
      },
      {
        "id": "q_med_23_2",
        "label": "Hücreyi dondurup parçalama",
        "isCorrect": false,
        "quickFeedback": "Hücreyi kurutmak ya da parçalamak canlılığı bitirir; bölünmeyi başlatmak için elektriksel uyarı veya kimyasal aktivasyon gerekir."
      },
      {
        "id": "q_med_23_3",
        "label": "DNA'yı tamamen çıkarma",
        "isCorrect": false,
        "quickFeedback": "Hücreyi kurutmak ya da parçalamak canlılığı bitirir; bölünmeyi başlatmak için elektriksel uyarı veya kimyasal aktivasyon gerekir."
      }
    ],
    "remediation": {
      "title": "Elektrik Uyarısı ve Aktivasyon",
      "summary": "Doğal üremede yumurtayı uyandıran sinyal spermden gelir. Klonlamada sperm olmadığı için hafif elektrik uyarısı veya kimyasal aktivasyon uygulanır.",
      "schematicPoints": [
        "Zarların kaynaşmasını ve ilk bölünmenin başlamasını sağlar.",
        "Hücre bu uyarıyla embriyo gelişimine geçer."
      ],
      "analogy": "Kontak anahtarını çevirip motorun ilk kıvılcımını vermek gibidir.",
      "diagramType": "ELECTROFUSION_ACTIVATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_24",
    "title": "Çekirdek DNA'sı Kime Benzer?",
    "subtitle": "Genetik Köken",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlanan canlının çekirdek DNA'sı hangi canlıya büyük ölçüde benzer?",
    "options": [
      {
        "id": "q_med_24_0",
        "label": "Çekirdek donörüne",
        "isCorrect": true,
        "quickFeedback": "Doğru! Çekirdek DNA'sını veren canlı hangisiyse, klonun çekirdek DNA'sı da ona benzer."
      },
      {
        "id": "q_med_24_1",
        "label": "Taşıyıcı anneye",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın kendi çekirdeği çıkarılmıştır, taşıyıcı anne de sadece rahim sağlar; çekirdek DNA'sı çekirdek donörüne benzer."
      },
      {
        "id": "q_med_24_2",
        "label": "Her zaman yumurta donörüne",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın kendi çekirdeği çıkarılmıştır, taşıyıcı anne de sadece rahim sağlar; çekirdek DNA'sı çekirdek donörüne benzer."
      },
      {
        "id": "q_med_24_3",
        "label": "Besin kaynağına",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın kendi çekirdeği çıkarılmıştır, taşıyıcı anne de sadece rahim sağlar; çekirdek DNA'sı çekirdek donörüne benzer."
      }
    ],
    "remediation": {
      "title": "Çekirdek DNA'sının Sahibi",
      "summary": "Klonlamada B koyunundan alınan vücut hücresi çekirdeği embriyonun çekirdeğini oluşturduğu için klon canlı çekirdek DNA'sı bakımından B'ye benzer.",
      "schematicPoints": [
        "A koyunu çekirdeği çıkarıldığı için çekirdek DNA'sı vermez.",
        "C koyunu yalnızca gebeliği taşır."
      ],
      "analogy": "Hangi ustanın projesi kullanıldıysa bina o projeye göre yükselir.",
      "diagramType": "GENETIC_INHERITANCE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_25",
    "title": "Görünüş Farklılıkları",
    "subtitle": "Fenotip & Çevre",
    "difficulty": "MEDIUM",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlanan canlının fiziksel görünüşünün çekirdek donörüyle tamamen aynı olmamasının olası nedeni nedir?",
    "options": [
      {
        "id": "q_med_25_0",
        "label": "Çevresel koşullar ve genlerin çalışma biçimi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Beslenme, sıcaklık, rahim koşulları ve genlerin aktifleşme biçimi dış görünüşte küçük farklar yaratabilir."
      },
      {
        "id": "q_med_25_1",
        "label": "DNA'nın kalıtsal bilgi taşımaması",
        "isCorrect": false,
        "quickFeedback": "Genetik benzerlik çok yüksek olsa da çevre koşulları ve genlerin çalışma biçimi nedeniyle görünüş birebir aynı olmayabilir."
      },
      {
        "id": "q_med_25_2",
        "label": "Hücrelerin çekirdeksiz olması",
        "isCorrect": false,
        "quickFeedback": "Genetik benzerlik çok yüksek olsa da çevre koşulları ve genlerin çalışma biçimi nedeniyle görünüş birebir aynı olmayabilir."
      },
      {
        "id": "q_med_25_3",
        "label": "Kromozomların canlılarda bulunmaması",
        "isCorrect": false,
        "quickFeedback": "Genetik benzerlik çok yüksek olsa da çevre koşulları ve genlerin çalışma biçimi nedeniyle görünüş birebir aynı olmayabilir."
      }
    ],
    "remediation": {
      "title": "Genetik ve Çevre Etkisi",
      "summary": "Aynı DNA'ya sahip canlılarda bile beslenme, iklim, gelişim ortamı ve genlerin çalışma düzeyi fiziksel özellikleri etkileyebilir.",
      "schematicPoints": [
        "Klonlarda kürk deseni veya kilo gibi özellikler hafifçe değişebilir.",
        "Tek yumurta ikizlerinde de zamanla küçük farklar görülebilir."
      ],
      "analogy": "Aynı tohumdan çıkan iki fidanın güneş ve suya bağlı olarak farklı boyda büyümesi gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_26",
    "title": "Mitokondriyal DNA Kaynağı",
    "subtitle": "Sitoplazma Mirası",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Somatik hücre çekirdeği transferiyle klonlamada mitokondriyal DNA çoğunlukla hangi kaynaktan gelir?",
    "options": [
      {
        "id": "q_med_26_0",
        "label": "Çekirdek donörünün hücresinden",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın çekirdeği çıkarılır ama sitoplazması korunur; mitokondriler sitoplazmada yer alır!"
      },
      {
        "id": "q_med_26_1",
        "label": "Çekirdeği çıkarılmış yumurta hücresinden",
        "isCorrect": true,
        "quickFeedback": "Çok iyi! Mitokondriler sitoplazmada bulunduğu için mitokondriyal DNA çoğunlukla alıcı yumurta hücresinden gelir."
      },
      {
        "id": "q_med_26_2",
        "label": "Taşıyıcı annenin kanından",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın çekirdeği çıkarılır ama sitoplazması korunur; mitokondriler sitoplazmada yer alır!"
      },
      {
        "id": "q_med_26_3",
        "label": "Sperm hücresinden",
        "isCorrect": false,
        "quickFeedback": "Yumurtanın çekirdeği çıkarılır ama sitoplazması korunur; mitokondriler sitoplazmada yer alır!"
      }
    ],
    "remediation": {
      "title": "Mitokondriyal DNA Nereden Gelir?",
      "summary": "Yumurta hücresi çekirdeği çıkarılsa bile çok sayıda mitokondri içeren zengin sitoplazması korunur. Bu nedenle mitokondriyal DNA ağırlıklı olarak A koyunundan gelir.",
      "schematicPoints": [
        "Çekirdek DNA'sı B koyunundan, mitokondriyal DNA çoğunlukla A koyunundan gelir.",
        "Bu durum gerçek hayatta %100 yerine en fazla %99'luk benzerlik oluşmasının bilimsel nedenlerinden biridir."
      ],
      "analogy": "Bilgisayarın işlemcisi B'den, güç üniteleri (mitokondriler) ise A'dan gelir.",
      "diagramType": "MITOCHONDRIAL_DNA"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_27",
    "title": "Üreme vs Terapötik Farkı",
    "subtitle": "Amaç Karşılaştırması",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Üreme amaçlı klonlama ile terapötik klonlama arasındaki temel fark nedir?",
    "options": [
      {
        "id": "q_med_27_0",
        "label": "Kullanılan bütün hücrelerin farklı olması",
        "isCorrect": false,
        "quickFeedback": "İkisinde de DNA kullanılır; temel fark hedefledikleri sonuçtur (yeni birey vs hücre ve doku)."
      },
      {
        "id": "q_med_27_1",
        "label": "Birinin yeni birey oluşturmayı, diğerinin hücre ve doku elde etmeyi hedeflemesi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Başlangıç teknikleri benzer olsa da hedefleri farklıdır: biri birey doğurtur, diğeri doku/hücre üretir."
      },
      {
        "id": "q_med_27_2",
        "label": "Birinin DNA kullanmaması",
        "isCorrect": false,
        "quickFeedback": "İkisinde de DNA kullanılır; temel fark hedefledikleri sonuçtur (yeni birey vs hücre ve doku)."
      },
      {
        "id": "q_med_27_3",
        "label": "Birinin yalnızca bitkilerde yapılması",
        "isCorrect": false,
        "quickFeedback": "İkisinde de DNA kullanılır; temel fark hedefledikleri sonuçtur (yeni birey vs hücre ve doku)."
      }
    ],
    "remediation": {
      "title": "İki Klonlama Amacı",
      "summary": "Üreme amaçlı klonlamada embriyo taşıyıcı anneye aktarılıp yeni bir canlı elde edilir; terapötik klonlamada ise tedavi/araştırma için kök hücreler alınır.",
      "schematicPoints": [
        "Üreme amaçlı: Taşıyıcı anne ile doğum hedeflenir.",
        "Terapötik: Hücre ve doku araştırmaları hedeflenir."
      ],
      "analogy": "Aynı temel mutfak malzemeleriyle birinde bütün bir pasta, diğerinde özel dolgu kreması hazırlamaya benzer.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_28",
    "title": "Hastalık Dayanıklılığı",
    "subtitle": "Genetik ve Çevre",
    "difficulty": "MEDIUM",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama sonucunda elde edilen canlıların hastalıklara karşı tamamen aynı dayanıklılığa sahip olacağı söylenebilir mi?",
    "options": [
      {
        "id": "q_med_28_0",
        "label": "Evet, her zaman",
        "isCorrect": false,
        "quickFeedback": "Çevre, bağışıklık gelişimi ve epigenetik etkenler nedeniyle her klon hastalıklara birebir aynı direnci göstermeyebilir."
      },
      {
        "id": "q_med_28_1",
        "label": "Hayır, genetik ve çevresel etkenler farklı sonuçlar doğurabilir",
        "isCorrect": true,
        "quickFeedback": "Doğru! Beslenme, geçirilen enfeksiyonlar ve çevresel etkenler bağışıklık yanıtını değiştirebilir."
      },
      {
        "id": "q_med_28_2",
        "label": "Evet, çünkü çevre etkisizdir",
        "isCorrect": false,
        "quickFeedback": "Çevre, bağışıklık gelişimi ve epigenetik etkenler nedeniyle her klon hastalıklara birebir aynı direnci göstermeyebilir."
      },
      {
        "id": "q_med_28_3",
        "label": "Hayır, çünkü klonların DNA'sı bulunmaz",
        "isCorrect": false,
        "quickFeedback": "Çevre, bağışıklık gelişimi ve epigenetik etkenler nedeniyle her klon hastalıklara birebir aynı direnci göstermeyebilir."
      }
    ],
    "remediation": {
      "title": "Klonlarda Sağlık ve Bağışıklık",
      "summary": "Genetik yapı benzer olsa bile bakım şartları, stres, beslenme ve aşılanma gibi çevresel faktörler hastalıklara karşı direnci farklılaştırır.",
      "schematicPoints": [
        "Çevre etkisiz değildir; bağışıklık sistemini şekillendirir.",
        "Klonların elbette DNA'sı vardır, ancak çevreyle etkileşimi farklıdır."
      ],
      "analogy": "Aynı model iki telefonun kullanım şartlarına göre farklı pil ömrü göstermesi gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_29",
    "title": "Transfer Öncesi Gelişim",
    "subtitle": "Embriyo Hazırlığı",
    "difficulty": "MEDIUM",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Klonlama sürecinde embriyonun taşıyıcı anneye aktarılmasından önce hangi gelişim gerçekleşmelidir?",
    "options": [
      {
        "id": "q_med_29_0",
        "label": "Hücre bölünmeleriyle uygun embriyo aşamasına ulaşması",
        "isCorrect": true,
        "quickFeedback": "Doğru! Hücre laboratuvarda birkaç gün bölünerek uygun embriyo aşamasına ulaştıktan sonra rahme aktarılır."
      },
      {
        "id": "q_med_29_1",
        "label": "Yetişkin hâle gelmesi",
        "isCorrect": false,
        "quickFeedback": "Organlar ve yetişkinlik rahimde gelişir; taşıyıcı anneye aktarım öncesi hücre bölünmeleriyle uygun embriyo aşamasına ulaşması gerekir."
      },
      {
        "id": "q_med_29_2",
        "label": "Organlarının tamamının oluşması",
        "isCorrect": false,
        "quickFeedback": "Organlar ve yetişkinlik rahimde gelişir; taşıyıcı anneye aktarım öncesi hücre bölünmeleriyle uygun embriyo aşamasına ulaşması gerekir."
      },
      {
        "id": "q_med_29_3",
        "label": "Doğum yapabilecek duruma gelmesi",
        "isCorrect": false,
        "quickFeedback": "Organlar ve yetişkinlik rahimde gelişir; taşıyıcı anneye aktarım öncesi hücre bölünmeleriyle uygun embriyo aşamasına ulaşması gerekir."
      }
    ],
    "remediation": {
      "title": "Taşıyıcıya Aktarım Zamanı",
      "summary": "Kaynaşma sonrası embriyo birkaç gün laboratuvar ortamında bölünerek çok hücreli uygun embriyo aşamasına gelir, ardından taşıyıcıya aktarılır.",
      "schematicPoints": [
        "Önce 2, 4, 8 hücreli aşamalar ve erken embriyo oluşur.",
        "Sonra taşıyıcı annenin rahmine yerleştirilir."
      ],
      "analogy": "Fideyi bahçeye dikmeden önce küçük saksıda ilk köklerini vermesini beklemek gibidir.",
      "diagramType": "EMBRYO_DIVISION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_30",
    "title": "Dolly'nin Bilimsel Önemi",
    "subtitle": "Bilim Tarihi",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Dolly'nin klonlanması bilim dünyası açısından neden önemli kabul edilmiştir?",
    "options": [
      {
        "id": "q_med_30_0",
        "label": "Bir memelinin yetişkin vücut hücresi çekirdeği kullanılarak klonlanabileceğini göstermesi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Dolly, özelleşmiş yetişkin bir vücut hücresinin sıfırlanıp tam bir memeli oluşturabileceğini kanıtladı."
      },
      {
        "id": "q_med_30_1",
        "label": "DNA'nın ilk kez keşfedilmesi",
        "isCorrect": false,
        "quickFeedback": "DNA çok daha önce biliniyordu; Dolly'nin önemi yetişkin bir memeli vücut hücresinden klon üretilebilmesini kanıtlamasıdır."
      },
      {
        "id": "q_med_30_2",
        "label": "İlk bakterinin üretilmesi",
        "isCorrect": false,
        "quickFeedback": "DNA çok daha önce biliniyordu; Dolly'nin önemi yetişkin bir memeli vücut hücresinden klon üretilebilmesini kanıtlamasıdır."
      },
      {
        "id": "q_med_30_3",
        "label": "İlk yumurta hücresinin bulunması",
        "isCorrect": false,
        "quickFeedback": "DNA çok daha önce biliniyordu; Dolly'nin önemi yetişkin bir memeli vücut hücresinden klon üretilebilmesini kanıtlamasıdır."
      }
    ],
    "remediation": {
      "title": "Dolly Neden Çığır Açtı?",
      "summary": "Bilim insanları uzun süre yetişkin vücut hücrelerinin artık sıfırlanamayacağını düşünüyordu. Dolly bunun mümkün olduğunu gösterdi.",
      "schematicPoints": [
        "Yetişkin bir meme bezi hücresinin çekirdeği embriyonik programa geri döndürüldü.",
        "Hücre biyolojisi ve kök hücre araştırmalarına yeni bir kapı açtı."
      ],
      "analogy": "Artık sadece tek iş için ayarlanmış bir bilgisayarı fabrika ayarlarına döndürüp yeniden kurmaya benzer.",
      "diagramType": "DOLLY_MAMMARY"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_31",
    "title": "Enükleasyon Terimi",
    "subtitle": "Laboratuvar Terimi",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama sırasında yumurta hücresinin çekirdeğinin çıkarılması işlemi hangi terimle ifade edilir?",
    "options": [
      {
        "id": "q_med_31_0",
        "label": "Döllenme",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon enerji olaylarıdır; yumurta çekirdeğinin çıkarılmasına enükleasyon denir."
      },
      {
        "id": "q_med_31_1",
        "label": "Enükleasyon",
        "isCorrect": true,
        "quickFeedback": "Tebrikler! Çekirdek çıkarma işlemine enükleasyon denir."
      },
      {
        "id": "q_med_31_2",
        "label": "Fotosentez",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon enerji olaylarıdır; yumurta çekirdeğinin çıkarılmasına enükleasyon denir."
      },
      {
        "id": "q_med_31_3",
        "label": "Fermantasyon",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon enerji olaylarıdır; yumurta çekirdeğinin çıkarılmasına enükleasyon denir."
      }
    ],
    "remediation": {
      "title": "Enükleasyon",
      "summary": "Latince 'çekirdekten arındırma' anlamına gelen enükleasyon, alıcı yumurta hücresinin kendi çekirdeğinin mikropipetle çıkarılmasıdır.",
      "schematicPoints": [
        "Yumurtanın kendi genetik yükünü temizler.",
        "Sitoplazma sağlam bırakılır."
      ],
      "analogy": "Kirazın sadece çekirdeğini meyveyi ezmeden çıkarmaya benzer.",
      "diagramType": "ENUCLEATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_32",
    "title": "Embriyonik Kök Hücreler",
    "subtitle": "Hücre Dönüşümü",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama çalışmalarında kullanılan embriyonik kök hücrelerin önemli özelliği nedir?",
    "options": [
      {
        "id": "q_med_32_0",
        "label": "Farklı hücre türlerine dönüşebilme potansiyelleri",
        "isCorrect": true,
        "quickFeedback": "Doğru! Embriyonik kök hücreler sinir, kas veya kalp gibi pek çok farklı hücre türüne dönüşebilir."
      },
      {
        "id": "q_med_32_1",
        "label": "Yalnızca kan hücresine dönüşmeleri",
        "isCorrect": false,
        "quickFeedback": "Embriyonik kök hücrelerin en büyük değeri hızla bölünebilmeleri ve farklı hücre türlerine dönüşebilmeleridir."
      },
      {
        "id": "q_med_32_2",
        "label": "DNA taşımamaları",
        "isCorrect": false,
        "quickFeedback": "Embriyonik kök hücrelerin en büyük değeri hızla bölünebilmeleri ve farklı hücre türlerine dönüşebilmeleridir."
      },
      {
        "id": "q_med_32_3",
        "label": "Hücre bölünmesi yapamamaları",
        "isCorrect": false,
        "quickFeedback": "Embriyonik kök hücrelerin en büyük değeri hızla bölünebilmeleri ve farklı hücre türlerine dönüşebilmeleridir."
      }
    ],
    "remediation": {
      "title": "Embriyonik Kök Hücre Gücü",
      "summary": "Erken embriyodan elde edilen kök hücreler henüz tek bir göreve özelleşmemiştir; uygun koşullarda vücuttaki pek çok doku hücresine dönüşebilir.",
      "schematicPoints": [
        "Hem bölünerek çoğalabilir hem farklılaşabilirler.",
        "Terapötik klonlama araştırmalarının odağındadırlar."
      ],
      "analogy": "Henüz şekil verilmemiş oyun hamuru gibi istenen organ hücresine dönüşebilme potansiyeli taşır.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_33",
    "title": "Klonlama vs Genetik Mühendisliği",
    "subtitle": "Kavram Ayrımı",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama ile genetik mühendisliği arasındaki temel fark nedir?",
    "options": [
      {
        "id": "q_med_33_0",
        "label": "Klonlama genetik kopya oluşturmayı, genetik mühendisliği DNA üzerinde değişiklik yapmayı hedefleyebilir",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonlama mevcut genetik yapıyı kopyalarken, genetik mühendisliği gen ekleyip çıkararak DNA'yı değiştirir."
      },
      {
        "id": "q_med_33_1",
        "label": "İkisi de her zaman aynı işlemdir",
        "isCorrect": false,
        "quickFeedback": "Klonlama var olan DNA'nın kopyasını çıkarır; genetik mühendisliği ise DNA dizilimi üzerinde değişiklik yapabilir."
      },
      {
        "id": "q_med_33_2",
        "label": "Genetik mühendisliği DNA kullanmaz",
        "isCorrect": false,
        "quickFeedback": "Klonlama var olan DNA'nın kopyasını çıkarır; genetik mühendisliği ise DNA dizilimi üzerinde değişiklik yapabilir."
      },
      {
        "id": "q_med_33_3",
        "label": "Klonlama yalnızca bitki yetiştirmektir",
        "isCorrect": false,
        "quickFeedback": "Klonlama var olan DNA'nın kopyasını çıkarır; genetik mühendisliği ise DNA dizilimi üzerinde değişiklik yapabilir."
      }
    ],
    "remediation": {
      "title": "Kopyalama mı, Değiştirme mi?",
      "summary": "Klonlama bir canlının genetik bilgisini değiştirmeden kopyasını üretir. Genetik mühendisliği ise gen aktarımı veya gen düzenleme ile DNA'yı değiştirir.",
      "schematicPoints": [
        "Klonlama = Mevcut DNA'yı kopyalama.",
        "Genetik Mühendisliği = DNA'da yeni özellikler oluşturma/değiştirme."
      ],
      "analogy": "Bir kitabı aynen çoğaltmak klonlama, kitabın bazı cümlelerini yeniden yazmak genetik mühendisliğidir.",
      "diagramType": "CLONING_VS_ENGINEERING"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_34",
    "title": "Davranış Farklılıkları",
    "subtitle": "Çevre ve Öğrenme",
    "difficulty": "MEDIUM",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Bir klonun davranışlarının çekirdek donöründen farklı olabilmesinin nedeni nedir?",
    "options": [
      {
        "id": "q_med_34_0",
        "label": "Öğrenme, çevre ve yaşam deneyimlerinin farklı olması",
        "isCorrect": true,
        "quickFeedback": "Doğru! Davranışlar sadece genlerle değil, büyütüldüğü ortam, öğrenme ve deneyimlerle şekillenir."
      },
      {
        "id": "q_med_34_1",
        "label": "Klonların hücrelerinin bulunmaması",
        "isCorrect": false,
        "quickFeedback": "DNA her gün değişmez; davranışların farklılaşması öğrenme, çevre ve yaşam deneyimlerinin sonucudur."
      },
      {
        "id": "q_med_34_2",
        "label": "DNA'nın her gün tamamen değişmesi",
        "isCorrect": false,
        "quickFeedback": "DNA her gün değişmez; davranışların farklılaşması öğrenme, çevre ve yaşam deneyimlerinin sonucudur."
      },
      {
        "id": "q_med_34_3",
        "label": "Kromozomların yalnızca davranışları belirlemesi",
        "isCorrect": false,
        "quickFeedback": "DNA her gün değişmez; davranışların farklılaşması öğrenme, çevre ve yaşam deneyimlerinin sonucudur."
      }
    ],
    "remediation": {
      "title": "Klonların Kişiliği ve Davranışları",
      "summary": "Klon canlı, çekirdek donörüyle aynı zamanda ve aynı yerde yaşamaz. Farklı deneyimler, farklı davranışlar doğurur.",
      "schematicPoints": [
        "Genler temel eğilimleri verse de öğrenme ve çevre belirleyicidir.",
        "Anılar ve tecrübeler DNA ile kopyalanmaz."
      ],
      "analogy": "İki özdeş piyanonun farklı öğretmenlerle farklı ezgiler öğrenen öğrencilere verilmesi gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_35",
    "title": "Düşük Başarı Oranı",
    "subtitle": "Biyolojik Zorluklar",
    "difficulty": "MEDIUM",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama yöntemlerinin başarı oranlarının düşük olabilmesinin nedenlerinden biri nedir?",
    "options": [
      {
        "id": "q_med_35_0",
        "label": "Embriyonik gelişimde hatalar oluşabilmesi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Yetişkin çekirdeğin sıfırlanması ve erken embriyonik bölünmelerde sık sık gelişim hataları oluşabilir."
      },
      {
        "id": "q_med_35_1",
        "label": "DNA'nın suda çözünmesi",
        "isCorrect": false,
        "quickFeedback": "Klonlamada başarı oranını düşüren ana sebep, çekirdek uyumu ve embriyonik gelişimde hatalar meydana gelebilmesidir."
      },
      {
        "id": "q_med_35_2",
        "label": "Bütün hücrelerin aynı büyüklükte olması",
        "isCorrect": false,
        "quickFeedback": "Klonlamada başarı oranını düşüren ana sebep, çekirdek uyumu ve embriyonik gelişimde hatalar meydana gelebilmesidir."
      },
      {
        "id": "q_med_35_3",
        "label": "Hücrelerin enerji kullanmaması",
        "isCorrect": false,
        "quickFeedback": "Klonlamada başarı oranını düşüren ana sebep, çekirdek uyumu ve embriyonik gelişimde hatalar meydana gelebilmesidir."
      }
    ],
    "remediation": {
      "title": "Neden Her Deneme Başarılı Olmaz?",
      "summary": "Dolly deneyinde dahi yüzlerce denemeden yalnızca biri sağlıklı doğuma ulaşabilmiştir; çünkü embriyo gelişimi çok hassastır.",
      "schematicPoints": [
        "Çekirdek sıfırlanırken veya hücreler bölünürken aksaklıklar çıkabilir.",
        "Bu yüzden hiçbir klonlama %100 başarı garantisi taşımaz."
      ],
      "analogy": "Çok hassas bir saati yüzlerce küçük dişliyle hatasız kurmaya benzer; küçük bir aksaklık sistemi durdurabilir.",
      "diagramType": "EMBRYO_DIVISION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_36",
    "title": "Genetik Çeşitlilik Etkisi",
    "subtitle": "Ekoloji & Genetik",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama ile genetik çeşitlilik arasındaki ilişki için hangisi doğrudur?",
    "options": [
      {
        "id": "q_med_36_0",
        "label": "Klonlama tek başına genetik çeşitliliği artırmaz",
        "isCorrect": true,
        "quickFeedback": "Doğru! Klonlama var olan genetik yapıyı kopyaladığı için yeni çeşitlilik üretmez."
      },
      {
        "id": "q_med_36_1",
        "label": "Klonlama her zaman yeni mutasyon oluşturur",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik mayoz ve döllenmeyle artar; klonlama ise aynı genetik bilgiyi çoğalttığı için çeşitliliği artırmaz."
      },
      {
        "id": "q_med_36_2",
        "label": "Klonlama bütün canlıların DNA'sını değiştirir",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik mayoz ve döllenmeyle artar; klonlama ise aynı genetik bilgiyi çoğalttığı için çeşitliliği artırmaz."
      },
      {
        "id": "q_med_36_3",
        "label": "Klonlama mayoz bölünmeyi zorunlu kılar",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik mayoz ve döllenmeyle artar; klonlama ise aynı genetik bilgiyi çoğalttığı için çeşitliliği artırmaz."
      }
    ],
    "remediation": {
      "title": "Klonlama ve Genetik Çeşitlilik",
      "summary": "Eşeyli üreme anne ve babadan farklı gen kombinasyonları oluşturur. Klonlama ise tek kaynaktan kopya ürettiği için çeşitliliği artırmaz.",
      "schematicPoints": [
        "Aynı özellikte çok sayıda birey üretilir.",
        "Mayoz bölünme olmadan vücut hücresiyle gerçekleşir."
      ],
      "analogy": "Aynı kitaptan 100 tane basmak kütüphanedeki farklı kitap çeşidini artırmaz.",
      "diagramType": "GENETIC_DIVERSITY_RISK"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_37",
    "title": "Yumurta Donörü DNA Farkı",
    "subtitle": "A Koyunu Rolü",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Bir klonun çekirdek DNA'sı ile yumurta donörünün çekirdek DNA'sı neden aynı değildir?",
    "options": [
      {
        "id": "q_med_37_0",
        "label": "Yumurta donörünün çekirdeği işlem sırasında çıkarılmıştır",
        "isCorrect": true,
        "quickFeedback": "Doğru! A koyununun kendi çekirdeği çıkarıldığı için klon yavrunun çekirdeğinde A koyununa ait DNA kalmaz."
      },
      {
        "id": "q_med_37_1",
        "label": "Yumurta hücresi DNA taşımaz",
        "isCorrect": false,
        "quickFeedback": "Normal yumurta canlıdır ve DNA taşır; ancak klonlama işleminde yumurta donörünün çekirdeği çıkarılır."
      },
      {
        "id": "q_med_37_2",
        "label": "Yumurta hücresi canlı değildir",
        "isCorrect": false,
        "quickFeedback": "Normal yumurta canlıdır ve DNA taşır; ancak klonlama işleminde yumurta donörünün çekirdeği çıkarılır."
      },
      {
        "id": "q_med_37_3",
        "label": "Çekirdek DNA'sı yalnızca taşıyıcı anneden gelir",
        "isCorrect": false,
        "quickFeedback": "Normal yumurta canlıdır ve DNA taşır; ancak klonlama işleminde yumurta donörünün çekirdeği çıkarılır."
      }
    ],
    "remediation": {
      "title": "Neden Yumurta Vericisine Benzemez?",
      "summary": "İşlem başında yumurta vericisi olan A koyununun kendi çekirdeği mikropipetle çıkarılır. Yerine B koyununun çekirdeği konur.",
      "schematicPoints": [
        "Yumurtanın normalde yarı (n) kromozomlu çekirdeği vardır ama o çıkarılır.",
        "Yeni bireyin çekirdek DNA'sı B koyunundan gelir."
      ],
      "analogy": "Başkasından aldığınız boş zarfın içine kendi mektubunuzu koyarsanız, mektup size ait olur.",
      "diagramType": "ENUCLEATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_38",
    "title": "Taşıyıcı Anne Katkısı",
    "subtitle": "C Koyunu Gerçeği",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama çalışmalarında taşıyıcı annenin genetik katkısı için hangisi doğrudur?",
    "options": [
      {
        "id": "q_med_38_0",
        "label": "Klonun çekirdek DNA'sının temel kaynağıdır",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne sadece gelişim ortamı (rahim) sağlar; kromozomları ve çekirdek DNA'yı oluşturmaz."
      },
      {
        "id": "q_med_38_1",
        "label": "Embriyonun gelişeceği ortamı sağlar; çekirdek DNA'sının temel kaynağı değildir",
        "isCorrect": true,
        "quickFeedback": "Doğru! Taşıyıcı anne yavruyu rahminde büyütür ama çekirdek DNA'sının kaynağı değildir."
      },
      {
        "id": "q_med_38_2",
        "label": "Klonun bütün kromozomlarını oluşturur",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne sadece gelişim ortamı (rahim) sağlar; kromozomları ve çekirdek DNA'yı oluşturmaz."
      },
      {
        "id": "q_med_38_3",
        "label": "Embriyoya sperm hücresi sağlar",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anne sadece gelişim ortamı (rahim) sağlar; kromozomları ve çekirdek DNA'yı oluşturmaz."
      }
    ],
    "remediation": {
      "title": "Taşıyıcı Annenin Genetik Rolü",
      "summary": "C koyunu (taşıyıcı anne) embriyonun rahme tutunup büyümesini sağlar; yavrunun çekirdek genlerini belirlemez.",
      "schematicPoints": [
        "Siyah yüzlü veya farklı cinsten bir koyun, beyaz yüzlü bir klon kuzu doğurabilir.",
        "Çekirdek DNA'sı tamamen B koyunundan gelir."
      ],
      "analogy": "Farklı bir şehirdeki fidanlıkta yetişen zeytin fidanının yine zeytin vermesi gibidir.",
      "diagramType": "SHEEP_C_SURROGATE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_39",
    "title": "Nesli Tükenen Türler",
    "subtitle": "Doğa Koruma",
    "difficulty": "MEDIUM",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama teknolojisi nesli tükenme tehlikesindeki türler için neden tek başına yeterli bir çözüm değildir?",
    "options": [
      {
        "id": "q_med_39_0",
        "label": "Yaşam alanı kaybı ve genetik çeşitlilik gibi sorunları çözmez",
        "isCorrect": true,
        "quickFeedback": "Doğru! Türleri korumak için doğal yaşam alanlarının korunması ve sağlıklı genetik çeşitlilik şarttır."
      },
      {
        "id": "q_med_39_1",
        "label": "Hiçbir canlıda hücre bölünmesi gerçekleşmez",
        "isCorrect": false,
        "quickFeedback": "Klonlama birey sayısını artırmaya yardım edebilse de yaşam alanı kaybı ve genetik çeşitlilik sorunlarını tek başına çözemez."
      },
      {
        "id": "q_med_39_2",
        "label": "Klonlanan canlılar beslenemez",
        "isCorrect": false,
        "quickFeedback": "Klonlama birey sayısını artırmaya yardım edebilse de yaşam alanı kaybı ve genetik çeşitlilik sorunlarını tek başına çözemez."
      },
      {
        "id": "q_med_39_3",
        "label": "DNA yalnızca laboratuvarda bulunur",
        "isCorrect": false,
        "quickFeedback": "Klonlama birey sayısını artırmaya yardım edebilse de yaşam alanı kaybı ve genetik çeşitlilik sorunlarını tek başına çözemez."
      }
    ],
    "remediation": {
      "title": "Tür Koruma ve Klonlamanın Sınırları",
      "summary": "Aynı bireyi kopyalamak topluluğun genetik çeşitliliğini artırmaz; ayrıca yaşam alanı ve besin olmadan canlılar doğada tutunamaz.",
      "schematicPoints": [
        "Doğa koruma için habitat (yaşam alanı) korunmalıdır.",
        "Genetik çeşitlilik hastalık direnci için hayati önem taşır."
      ],
      "analogy": "Orman yangınını durdurmadan sadece yeni fidan dikmeye benzer; önce ortam korunmalıdır.",
      "diagramType": "ETHICS_CONSERVATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_med_40",
    "title": "Araştırmalarda Klon Kullanımı",
    "subtitle": "Bilimsel Katkı",
    "difficulty": "MEDIUM",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Klonlama ile genetik olarak benzer bireyler elde edilmesi, bilim insanlarına hangi konuda yardımcı olabilir?",
    "options": [
      {
        "id": "q_med_40_0",
        "label": "Kalıtsal ve çevresel etkileri araştırmada",
        "isCorrect": true,
        "quickFeedback": "Doğru! Genetik yapıları aynı bireyler farklı ortamlarda incelenerek çevrenin etkisi net biçimde ölçülebilir."
      },
      {
        "id": "q_med_40_1",
        "label": "Yer çekimini ortadan kaldırmada",
        "isCorrect": false,
        "quickFeedback": "Genetik olarak benzer canlılar özellikle kalıtsal özellikler ile çevre şartlarının etkilerini karşılaştırmakta değerlidir."
      },
      {
        "id": "q_med_40_2",
        "label": "Güneş ışığını üretmede",
        "isCorrect": false,
        "quickFeedback": "Genetik olarak benzer canlılar özellikle kalıtsal özellikler ile çevre şartlarının etkilerini karşılaştırmakta değerlidir."
      },
      {
        "id": "q_med_40_3",
        "label": "Hücreleri cansız hâle getirmede",
        "isCorrect": false,
        "quickFeedback": "Genetik olarak benzer canlılar özellikle kalıtsal özellikler ile çevre şartlarının etkilerini karşılaştırmakta değerlidir."
      }
    ],
    "remediation": {
      "title": "Kalıtım ve Çevre Araştırmaları",
      "summary": "Bilim insanları genetik olarak benzer bireyleri karşılaştırarak hangi özelliğin genlerden, hangisinin çevreden kaynaklandığını daha net inceleyebilir.",
      "schematicPoints": [
        "Genetik faktör sabit tutulunca çevresel farklar daha net gözlenir.",
        "Biyoloji ve tıp araştırmalarında kontrollü veri sağlar."
      ],
      "analogy": "İki özdeş deneyi aynı başlangıç şartıyla kurup yalnızca tek bir değişkeni değiştirmeye benzer.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_41",
    "title": "Mitokondri Mirası Senaryosu",
    "subtitle": "A ve B Koyunu Ayrımı",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Bir klonun çekirdek DNA'sı A canlısından, yumurta hücresi B canlısından alınmıştır. Bu durumda klonun mitokondriyal DNA'sı için en olası açıklama hangisidir?",
    "options": [
      {
        "id": "q_hard_41_0",
        "label": "Tamamı A canlısından gelir",
        "isCorrect": false,
        "quickFeedback": "Dikkat: Soruda harfler değişmiş! Yumurta hücresi B'den alındığı için sitoplazmadaki mitokondriyal DNA çoğunlukla B canlısından gelir."
      },
      {
        "id": "q_hard_41_1",
        "label": "Çoğunlukla B canlısından gelir",
        "isCorrect": true,
        "quickFeedback": "Harika analiz! Çekirdek A'dan alınsa bile yumurta hücresi B'ye ait olduğu için mitokondriyal DNA çoğunlukla B'den gelir."
      },
      {
        "id": "q_hard_41_2",
        "label": "Tamamı taşıyıcı anneden gelir",
        "isCorrect": false,
        "quickFeedback": "Dikkat: Soruda harfler değişmiş! Yumurta hücresi B'den alındığı için sitoplazmadaki mitokondriyal DNA çoğunlukla B canlısından gelir."
      },
      {
        "id": "q_hard_41_3",
        "label": "Mitokondriyal DNA bulunmaz",
        "isCorrect": false,
        "quickFeedback": "Dikkat: Soruda harfler değişmiş! Yumurta hücresi B'den alındığı için sitoplazmadaki mitokondriyal DNA çoğunlukla B canlısından gelir."
      }
    ],
    "remediation": {
      "title": "Harflere Dikkat: Mitokondri Yumurtadadır",
      "summary": "Kimden ne alındığını takip etmek gerekir: Çekirdek DNA'sı çekirdek vericisinden, mitokondriyal DNA ise çoğunlukla yumurta hücresini veren canlının sitoplazmasından gelir.",
      "schematicPoints": [
        "Çekirdeği A verdi → Çekirdek DNA'sı A'dan.",
        "Yumurta hücresini B verdi → Mitokondriyal DNA çoğunlukla B'den."
      ],
      "analogy": "Hangi kargodan kutu (yumurta sitoplazması) geldiyse içindeki piller (mitokondriler) de o kutudan çıkar.",
      "diagramType": "MITOCHONDRIAL_DNA"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_42",
    "title": "Embriyonun Gelişememe Nedeni",
    "subtitle": "Yeniden Programlama",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Somatik hücre çekirdeği transferiyle elde edilen bir embriyonun gelişememesinin olası nedenlerinden biri hangisidir?",
    "options": [
      {
        "id": "q_hard_42_0",
        "label": "Çekirdek yeniden programlamasının eksik veya hatalı gerçekleşmesi",
        "isCorrect": true,
        "quickFeedback": "Kesinlikle! Yetişkin hücre çekirdeği embriyonik duruma tam döndürülemezse embriyo gelişimi durur."
      },
      {
        "id": "q_hard_42_1",
        "label": "Hücrede DNA bulunması",
        "isCorrect": false,
        "quickFeedback": "Hücrede DNA, sitoplazma ve enerji olması zaten gereklidir; gelişimi durduran sorun çekirdeğin yeniden programlanmasındaki hatalardır."
      },
      {
        "id": "q_hard_42_2",
        "label": "Yumurta hücresinin sitoplazmaya sahip olması",
        "isCorrect": false,
        "quickFeedback": "Hücrede DNA, sitoplazma ve enerji olması zaten gereklidir; gelişimi durduran sorun çekirdeğin yeniden programlanmasındaki hatalardır."
      },
      {
        "id": "q_hard_42_3",
        "label": "Hücrelerin enerji kullanması",
        "isCorrect": false,
        "quickFeedback": "Hücrede DNA, sitoplazma ve enerji olması zaten gereklidir; gelişimi durduran sorun çekirdeğin yeniden programlanmasındaki hatalardır."
      }
    ],
    "remediation": {
      "title": "Çekirdek Yeniden Programlaması",
      "summary": "Yetişkin bir vücut hücresinde sadece o dokuya ait genler açıktır. Embriyonun gelişebilmesi için yumurta sitoplazmasının bu çekirdeği başlangıç ayarına (yeniden programlamaya) çevirmesi gerekir.",
      "schematicPoints": [
        "Bu sıfırlama eksik kalırsa gerekli embriyo genleri açılamaz.",
        "Klonlamada kayıpların büyük kısmı bu aşamada görülür."
      ],
      "analogy": "Eski programı silip yeni işletim sistemini kurarken kurulumun yarıda kalması gibidir.",
      "diagramType": "G0_SYNCHRONIZATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_43",
    "title": "İki Klon Arasındaki Fark",
    "subtitle": "Gen İfadesi ve Çevre",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Aynı çekirdek donöründen elde edilen iki klonun farklı fiziksel özellikler göstermesi hangi kavramlarla açıklanabilir?",
    "options": [
      {
        "id": "q_hard_43_0",
        "label": "Çevresel etkiler ve gen ifadesindeki farklılıklar",
        "isCorrect": true,
        "quickFeedback": "Doğru! Aynı DNA'ya sahip olsalar bile genlerin aktifleşme düzeyi ve çevre koşulları fiziksel görünüşü etkileyebilir."
      },
      {
        "id": "q_hard_43_1",
        "label": "DNA'nın tamamen yok olması",
        "isCorrect": false,
        "quickFeedback": "DNA yok olmaz ve kromozom sayısı sıfırlanmaz; farkı oluşturan etkenler çevre ve gen ifadesindeki (genlerin çalışma biçimindeki) değişimlerdir."
      },
      {
        "id": "q_hard_43_2",
        "label": "Kromozom sayısının her hücrede sıfırlanması",
        "isCorrect": false,
        "quickFeedback": "DNA yok olmaz ve kromozom sayısı sıfırlanmaz; farkı oluşturan etkenler çevre ve gen ifadesindeki (genlerin çalışma biçimindeki) değişimlerdir."
      },
      {
        "id": "q_hard_43_3",
        "label": "Hücre zarının kalıtsal bilgiyi taşıması",
        "isCorrect": false,
        "quickFeedback": "DNA yok olmaz ve kromozom sayısı sıfırlanmaz; farkı oluşturan etkenler çevre ve gen ifadesindeki (genlerin çalışma biçimindeki) değişimlerdir."
      }
    ],
    "remediation": {
      "title": "Gen İfadesi ve Çevresel Etkenler",
      "summary": "İki klon aynı genetik bilgiye sahip olsa da gelişim sırasındaki çevre şartları ve bazı genlerin ne kadar çalışacağı (gen ifadesi) ufak farklılıklar ortaya çıkarabilir.",
      "schematicPoints": [
        "DNA dizisi aynı kalır ama genlerin çalışma derecesi değişebilir.",
        "Bu da klonlar arasında küçük görünüş farkları yaratır."
      ],
      "analogy": "Aynı yemek tarifini iki farklı aşçının pişirmesiyle kıvamın hafifçe değişmesine benzer.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_44",
    "title": "Sitoplazmanın Korunması",
    "subtitle": "Yumurta İçeriği",
    "difficulty": "HARD",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Klonlama sırasında yumurta hücresinin çekirdeği çıkarıldığı hâlde sitoplazmasının korunmasının temel nedeni nedir?",
    "options": [
      {
        "id": "q_hard_44_0",
        "label": "Gelişimi destekleyen hücresel yapıları ve molekülleri korumak",
        "isCorrect": true,
        "quickFeedback": "Mükemmel! Yumurta sitoplazması ilk bölünmeleri besleyecek enerjiyi, organelleri ve yeniden programlama moleküllerini taşır."
      },
      {
        "id": "q_hard_44_1",
        "label": "Yumurta hücresini cansızlaştırmak",
        "isCorrect": false,
        "quickFeedback": "Yumurta canlı kalmalı ve zarı korunmalıdır; sitoplazmanın korunma nedeni gelişimi başlatan molekülleri ve yapıları saklamaktır."
      },
      {
        "id": "q_hard_44_2",
        "label": "Hücre zarını ortadan kaldırmak",
        "isCorrect": false,
        "quickFeedback": "Yumurta canlı kalmalı ve zarı korunmalıdır; sitoplazmanın korunma nedeni gelişimi başlatan molekülleri ve yapıları saklamaktır."
      },
      {
        "id": "q_hard_44_3",
        "label": "Embriyoya taşıyıcı annenin DNA'sını aktarmak",
        "isCorrect": false,
        "quickFeedback": "Yumurta canlı kalmalı ve zarı korunmalıdır; sitoplazmanın korunma nedeni gelişimi başlatan molekülleri ve yapıları saklamaktır."
      }
    ],
    "remediation": {
      "title": "Sitoplazma Neden Korunur?",
      "summary": "Yumurta sitoplazması sadece sıvı değildir; enerji üreten mitokondriler, besin depoları ve aktarılan çekirdeği embriyonik hâle döndüren proteinlerle doludur.",
      "schematicPoints": [
        "Sitoplazma olmadan aktarılan vücut çekirdeği tek başına embriyo oluşturamaz.",
        "Gelişimin ilk günlerindeki enerji ve molekül desteğini sağlar."
      ],
      "analogy": "Sadece eski sürücüyü çıkarıp bilgisayarın güç kaynağını, belleğini ve anakartını korumak gibidir.",
      "diagramType": "MITOCHONDRIAL_DNA"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_45",
    "title": "Beslenme Deneyi Değişkeni",
    "subtitle": "Fenotip & Çevre",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Bir araştırmacı, klonlanan iki canlının farklı beslenme koşullarında yetiştirildiğini gözlemliyor. Bu deneyde hangi değişkenin etkisi araştırılmaktadır?",
    "options": [
      {
        "id": "q_hard_45_0",
        "label": "Çevresel koşulların fenotip üzerindeki etkisi",
        "isCorrect": true,
        "quickFeedback": "Doğru! Genetik yapı aynı tutulup sadece beslenme değiştirildiğine göre çevresel koşulların dış görünüşe (fenotipe) etkisi incelenmektedir."
      },
      {
        "id": "q_hard_45_1",
        "label": "Çekirdek donörünün türü",
        "isCorrect": false,
        "quickFeedback": "İki klonun DNA'sı zaten aynıdır; değiştirilen tek faktör beslenme (çevre) olduğu için incelenen şey çevresel koşulların fenotipe etkisidir."
      },
      {
        "id": "q_hard_45_2",
        "label": "Kromozom sayısının sabitliği",
        "isCorrect": false,
        "quickFeedback": "İki klonun DNA'sı zaten aynıdır; değiştirilen tek faktör beslenme (çevre) olduğu için incelenen şey çevresel koşulların fenotipe etkisidir."
      },
      {
        "id": "q_hard_45_3",
        "label": "DNA'nın kimyasal yapısı",
        "isCorrect": false,
        "quickFeedback": "İki klonun DNA'sı zaten aynıdır; değiştirilen tek faktör beslenme (çevre) olduğu için incelenen şey çevresel koşulların fenotipe etkisidir."
      }
    ],
    "remediation": {
      "title": "Genotip Sabit, Çevre Değişken",
      "summary": "Bilimsel bir deneyde genotipi aynı olan iki klon farklı beslenme koşullarına konursa, aradaki farkların çevreden kaynaklandığı test edilmiş olur.",
      "schematicPoints": [
        "Fenotip = Genetik yapı + Çevre koşulları.",
        "Beslenme önemli bir çevresel faktördür."
      ],
      "analogy": "İki özdeş arabaya farklı yakıtlar koyup performans farkını ölçmek gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_46",
    "title": "Topluluk Sağlığı Riski",
    "subtitle": "Düşük Genetik Çeşitlilik",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama yoluyla elde edilen bireylerin genetik çeşitliliğinin sınırlı olması, bir hayvan topluluğu açısından hangi riski artırabilir?",
    "options": [
      {
        "id": "q_hard_46_0",
        "label": "Ortak hastalıklara karşı toplu duyarlılık riskini",
        "isCorrect": true,
        "quickFeedback": "Doğru! Tüm bireyler aynı genetik zayıflığı paylaşırsa tek bir salgın hastalık bütün sürüyü tehdit edebilir."
      },
      {
        "id": "q_hard_46_1",
        "label": "Her bireyin farklı tür olmasını",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik azaldığında sürünün farklı hastalıklara dayanıklı bireyler barındırma şansı düşer ve toplu hastalık riski artar."
      },
      {
        "id": "q_hard_46_2",
        "label": "Genetik çeşitliliğin sürekli artmasını",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik azaldığında sürünün farklı hastalıklara dayanıklı bireyler barındırma şansı düşer ve toplu hastalık riski artar."
      },
      {
        "id": "q_hard_46_3",
        "label": "Üreme hücrelerinin ortadan kalkmasını",
        "isCorrect": false,
        "quickFeedback": "Genetik çeşitlilik azaldığında sürünün farklı hastalıklara dayanıklı bireyler barındırma şansı düşer ve toplu hastalık riski artar."
      }
    ],
    "remediation": {
      "title": "Tektip Genetiğin Riski",
      "summary": "Doğal topluluklarda genetik çeşitlilik sayesinde bazı bireyler bir hastalığa dayanıklı çıkabilir. Klonlardan oluşan bir grupta ise ortak hassasiyet toplu kayıplara yol açabilir.",
      "schematicPoints": [
        "Çeşitlilik azaldıkça uyum gücü düşer.",
        "Tek bir mikrop tüm genetik kopyaları aynı anda etkileyebilir."
      ],
      "analogy": "Bütün kapılarda aynı kilidin kullanılması gibidir; bir anahtar hepsini birden açabilir.",
      "diagramType": "GENETIC_DIVERSITY_RISK"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_47",
    "title": "Terapötik Embriyonun Amacı",
    "subtitle": "Hücre & Tedavi",
    "difficulty": "HARD",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Terapötik klonlamada oluşturulan embriyonik yapının amacı aşağıdakilerden hangisidir?",
    "options": [
      {
        "id": "q_hard_47_0",
        "label": "Yeni bir bireyin doğmasını sağlamak",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anneye aktarmak ve yeni birey doğurtmak üreme amaçlı klonlamadır; terapötik amaç araştırma ve tedavi hücresidir."
      },
      {
        "id": "q_hard_47_1",
        "label": "Araştırma ve olası tedavi çalışmaları için hücre elde etmek",
        "isCorrect": true,
        "quickFeedback": "Doğru! Terapötik klonlamada amaç embriyoyu taşıyıcıya aktarmak değil, tedavi araştırmaları için kök hücre elde etmektir."
      },
      {
        "id": "q_hard_47_2",
        "label": "Taşıyıcı anneye mutlaka aktarılmak",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anneye aktarmak ve yeni birey doğurtmak üreme amaçlı klonlamadır; terapötik amaç araştırma ve tedavi hücresidir."
      },
      {
        "id": "q_hard_47_3",
        "label": "Genetik çeşitliliği artırmak",
        "isCorrect": false,
        "quickFeedback": "Taşıyıcı anneye aktarmak ve yeni birey doğurtmak üreme amaçlı klonlamadır; terapötik amaç araştırma ve tedavi hücresidir."
      }
    ],
    "remediation": {
      "title": "Terapötik Amaçlı Embriyo",
      "summary": "Terapötik klonlamada elde edilen erken embriyonik yapıdan hastayla uyumlu hücreler üretilerek hastalıkların araştırılması ve tedavisi hedeflenir.",
      "schematicPoints": [
        "Taşıyıcı anneye transfer edilmez.",
        "Doku ve hücre temelli tıp araştırmalarına kaynak sağlar."
      ],
      "analogy": "Arızalı organ dokusunu incelemek ve onarmak için laboratuvarda uyumlu hücre geliştirmek gibidir.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_48",
    "title": "Çekirdek DNA'sının Sınırları",
    "subtitle": "Kesin Sonuç Analizi",
    "difficulty": "HARD",
    "questionFormat": "CONCEPT_DEFINITION",
    "question": "Bir klonun çekirdek DNA'sının donörle aynı olması, aşağıdakilerden hangisini kesin olarak göstermez?",
    "options": [
      {
        "id": "q_hard_48_0",
        "label": "Çekirdek DNA'sının benzerliğini",
        "isCorrect": false,
        "quickFeedback": "Çekirdek DNA'sının aynı olması genetik benzerliği gösterir; ancak çevre ve deneyimlerden etkilenen tüm özellik ve davranışların aynı olacağını göstermez."
      },
      {
        "id": "q_hard_48_1",
        "label": "Kalıtsal bilginin çekirdekte bulunduğunu",
        "isCorrect": false,
        "quickFeedback": "Çekirdek DNA'sının aynı olması genetik benzerliği gösterir; ancak çevre ve deneyimlerden etkilenen tüm özellik ve davranışların aynı olacağını göstermez."
      },
      {
        "id": "q_hard_48_2",
        "label": "Bireylerin tüm özelliklerinin ve davranışlarının aynı olacağını",
        "isCorrect": true,
        "quickFeedback": "Çok doğru! Aynı çekirdek DNA'sı tüm özelliklerin ve davranışların birebir aynı olacağını garanti etmez."
      },
      {
        "id": "q_hard_48_3",
        "label": "Genetik benzerlik bulunduğunu",
        "isCorrect": false,
        "quickFeedback": "Çekirdek DNA'sının aynı olması genetik benzerliği gösterir; ancak çevre ve deneyimlerden etkilenen tüm özellik ve davranışların aynı olacağını göstermez."
      }
    ],
    "remediation": {
      "title": "DNA Her Şeyi Tek Başına Belirlemez",
      "summary": "Klonun çekirdek DNA'sı donörle aynı olsa da mitokondriyal DNA, büyüme ortamı, beslenme ve öğrenme farklılıkları özellik ve davranışları değiştirir.",
      "schematicPoints": [
        "Genetik benzerlik yüksek olsa bile doğruluk hiçbir zaman %100 değildir.",
        "Davranışlar çevre ve eğitimle de şekillenir."
      ],
      "analogy": "Aynı mimari plana sahip iki evin içindeki eşyaların ve yaşanmışlıkların farklı olması gibidir.",
      "diagramType": "GENETIC_INHERITANCE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_49",
    "title": "Çekirdek Sıfırlama Süreci",
    "subtitle": "Hücresel Dönüşüm",
    "difficulty": "HARD",
    "questionFormat": "PROCESS_SEQUENCE",
    "question": "Somatik hücre çekirdeği transferinde yetişkin bir vücut hücresinin çekirdeğinin embriyonik gelişimi başlatabilecek hâle gelmesi hangi süreci gerektirir?",
    "options": [
      {
        "id": "q_hard_49_0",
        "label": "Yeniden programlama",
        "isCorrect": true,
        "quickFeedback": "Harika! Özelleşmiş hücre çekirdeğinin tüm genleri yeniden kullanabilir hâle gelmesine yeniden programlama denir."
      },
      {
        "id": "q_hard_49_1",
        "label": "Fotosentez",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon metabolik olaylardır; vücut çekirdeğinin embriyonik başlangıca dönmesi için yeniden programlama gerekir."
      },
      {
        "id": "q_hard_49_2",
        "label": "Fermantasyon",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon metabolik olaylardır; vücut çekirdeğinin embriyonik başlangıca dönmesi için yeniden programlama gerekir."
      },
      {
        "id": "q_hard_49_3",
        "label": "Proteinlerin tamamen yok edilmesi",
        "isCorrect": false,
        "quickFeedback": "Fotosentez ve fermantasyon metabolik olaylardır; vücut çekirdeğinin embriyonik başlangıca dönmesi için yeniden programlama gerekir."
      }
    ],
    "remediation": {
      "title": "Yeniden Programlama",
      "summary": "Bir meme bezi veya deri hücresinin çekirdeği normalde sadece o dokunun genlerini çalıştırır. Yumurta sitoplazması bu çekirdeği sıfırlayarak yeniden programlar.",
      "schematicPoints": [
        "Embriyonun ilk gelişim genleri yeniden aktif hâle gelir.",
        "Başarılı klonlamanın en kritik biyolojik adımıdır."
      ],
      "analogy": "Sadece fotoğraf düzenlemeye ayarlı bir cihazı her işi yapabilecek başlangıç durumuna sıfırlamak gibidir.",
      "diagramType": "NUCLEAR_TRANSFER"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_hard_50",
    "title": "Tür Korumada Bütüncül Bakış",
    "subtitle": "Ekoloji & Uygulama",
    "difficulty": "HARD",
    "questionFormat": "SCENARIO_TROUBLESHOOT",
    "question": "Klonlama teknolojisinin nesli tükenmekte olan bir türü korumada kullanılabilmesi için aşağıdakilerden hangisi de dikkate alınmalıdır?",
    "options": [
      {
        "id": "q_hard_50_0",
        "label": "Yalnızca klon sayısının artırılması",
        "isCorrect": false,
        "quickFeedback": "Sadece laboratuvarda sayı artırmak yeterli değildir; türün devamı için genetik çeşitlilik, yaşam alanı ve üreme sağlığı şarttır."
      },
      {
        "id": "q_hard_50_1",
        "label": "Genetik çeşitlilik, yaşam alanı ve üreme sağlığı",
        "isCorrect": true,
        "quickFeedback": "Doğru! Bir türün doğada kalıcı olarak yaşayabilmesi için genetik çeşitlilik, doğal yaşam alanı ve üreme sağlığı birlikte korunmalıdır."
      },
      {
        "id": "q_hard_50_2",
        "label": "Sadece canlıların dış görünüşü",
        "isCorrect": false,
        "quickFeedback": "Sadece laboratuvarda sayı artırmak yeterli değildir; türün devamı için genetik çeşitlilik, yaşam alanı ve üreme sağlığı şarttır."
      },
      {
        "id": "q_hard_50_3",
        "label": "Yalnızca laboratuvar koşulları",
        "isCorrect": false,
        "quickFeedback": "Sadece laboratuvarda sayı artırmak yeterli değildir; türün devamı için genetik çeşitlilik, yaşam alanı ve üreme sağlığı şarttır."
      }
    ],
    "remediation": {
      "title": "Klonlama Tek Başına Yeterli Değildir",
      "summary": "Nesli tükenen bir türü korumak sadece kopya üretmekle olmaz; sağlıklı üreme popülasyonu, yeterli genetik çeşitlilik ve güvenli yaşam alanı gerekir.",
      "schematicPoints": [
        "Aynı bireyden çoğaltılan canlılar hastalıklara kırılgan kalabilir.",
        "Yaşam alanı korunmadan tür doğada tutunamaz."
      ],
      "analogy": "Balıkları korumak için sadece yavru üretmek yetmez, temiz bir deniz ve sağlıklı sürü çeşitliliği de gerekir.",
      "diagramType": "ETHICS_CONSERVATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_01",
    "title": "Çekirdek ve Mitokondri DNA'sı",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Klonlanan canlının çekirdek DNA'sı büyük ölçüde çekirdek donörüne benzer; mitokondriyal DNA farklı kaynaktan gelebilir.\"",
    "options": [
      {
        "id": "q_tf_01_true",
        "label": "Doğru",
        "isCorrect": true,
        "quickFeedback": "Doğru! Çekirdek DNA'sı verici vücut hücresinden, mitokondriyal DNA ise çoğunlukla yumurta hücresinden gelir."
      },
      {
        "id": "q_tf_01_false",
        "label": "Yanlış",
        "isCorrect": false,
        "quickFeedback": "Bu ifade doğrudur: Çekirdek DNA'sı donörden gelirken mitokondriler alıcı yumurta sitoplazmasından gelebilir."
      }
    ],
    "remediation": {
      "title": "İki Farklı DNA Kaynağı",
      "summary": "Klonlanan canlıda genetik bilginin ana kısmı çekirdek donöründen (B koyunu), enerji santrali mitokondrilerin DNA'sı ise çoğunlukla yumurta hücresinden (A koyunu) gelir.",
      "schematicPoints": [
        "Çekirdek DNA'sı → Çekirdek vericisinden.",
        "Mitokondriyal DNA → Yumurta sitoplazmasından."
      ],
      "analogy": "Aracın ana şoförü B koyunundan, yedek akü ise A koyununun yumurta hücresinden gelir.",
      "diagramType": "MITOCHONDRIAL_DNA"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_02",
    "title": "Yumurta Çekirdeğinin Durumu",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Somatik hücre çekirdeği transferinde yumurta hücresinin kendi çekirdeği korunur ve üzerine başka bir çekirdek eklenir.\"",
    "options": [
      {
        "id": "q_tf_02_true",
        "label": "Doğru",
        "isCorrect": false,
        "quickFeedback": "Bu ifade yanlıştır! Yumurtanın kendi çekirdeği çıkarılmazsa kromozom sayısı fazlalaşır ve embriyo gelişemez."
      },
      {
        "id": "q_tf_02_false",
        "label": "Yanlış",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit, ifade YANLIŞTIR! Yumurtanın kendi çekirdeği mutlaka çıkarılır."
      }
    ],
    "remediation": {
      "title": "Yumurtanın Kendi Çekirdeği Çıkarılır",
      "summary": "Klonlama işleminde alıcı yumurtanın kendi çekirdeği mikropipetle çıkarılır (enükleasyon); üzerine ikinci bir çekirdek eklenmez.",
      "schematicPoints": [
        "Kalıntı çekirdek kalırsa fazla kromozom (dengesiz DNA) oluşur.",
        "Önce boşaltılır, sonra somatik çekirdek konur."
      ],
      "analogy": "Bir sandalyeye aynı anda iki kişi oturamaz; önce önceki yolcu iner, sonra yenisi oturur.",
      "diagramType": "ENUCLEATION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_03",
    "title": "Çevre ve Fiziksel Özellikler",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Genetik olarak benzer canlıların çevresel koşullar nedeniyle farklı özellikler göstermesi mümkündür.\"",
    "options": [
      {
        "id": "q_tf_03_true",
        "label": "Doğru",
        "isCorrect": true,
        "quickFeedback": "Doğru! Beslenme, iklim ve gelişim koşulları dış görünüş ve özellikleri etkiler."
      },
      {
        "id": "q_tf_03_false",
        "label": "Yanlış",
        "isCorrect": false,
        "quickFeedback": "Bu ifade doğrudur! Genetik benzerlik her özelliğin birebir aynı olacağı anlamına gelmez."
      }
    ],
    "remediation": {
      "title": "Çevresel Etkenlerin Rolü",
      "summary": "Aynı DNA'ya sahip canlılar farklı çevrelerde büyüdüğünde boy, kilo, dayanıklılık veya davranış bakımından farklılık gösterebilir.",
      "schematicPoints": [
        "Dış özellikler hem genlerin hem çevrenin ortak ürünüdür.",
        "Bu nedenle canlılarda %100 aynı sonuç beklenmez."
      ],
      "analogy": "Aynı tohumun güneşli bahçede ve gölge balkonda farklı büyümesi gibidir.",
      "diagramType": "ENVIRONMENT_PHENOTYPE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_04",
    "title": "Dolly'nin Hücresi",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Dolly'nin klonlanmasında yetişkin bir koyunun meme bezi hücresinden alınan çekirdek kullanılmıştır.\"",
    "options": [
      {
        "id": "q_tf_04_true",
        "label": "Doğru",
        "isCorrect": true,
        "quickFeedback": "Doğru! Dolly'nin genetik kaynağı 6 yaşındaki bir koyunun meme bezi vücut hücresiydi."
      },
      {
        "id": "q_tf_04_false",
        "label": "Yanlış",
        "isCorrect": false,
        "quickFeedback": "Bu ifade doğrudur! Dolly yetişkin bir koyunun meme bezi hücresinden alınan çekirdekle klonlanmıştır."
      }
    ],
    "remediation": {
      "title": "Dolly Deneyinin Çekirdek Vericisi",
      "summary": "Bilim insanları yetişkin bir koyunun meme bezinden aldıkları somatik hücrenin çekirdeğini çekirdeksiz yumurtaya aktararak Dolly'yi elde ettiler.",
      "schematicPoints": [
        "Meme bezi hücresi tam (2n) kromozom taşır.",
        "Yetişkin vücut hücresinden klonlanan ilk memelidir."
      ],
      "analogy": "Önceden uzmanlaşmış bir işçiye sıfırdan yeni bir görev vermek gibiydi.",
      "diagramType": "DOLLY_MAMMARY"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_05",
    "title": "Embriyo ve Hücre Bölünmesi",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Embriyonun gelişebilmesi için hücre bölünmelerine ihtiyaç yoktur.\"",
    "options": [
      {
        "id": "q_tf_05_true",
        "label": "Doğru",
        "isCorrect": false,
        "quickFeedback": "Bu ifade yanlıştır! Tek hücreden dokuların ve organların oluşabilmesi için ardışık hücre bölünmeleri zorunludur."
      },
      {
        "id": "q_tf_05_false",
        "label": "Yanlış",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit, ifade YANLIŞTIR! Embriyo mitoz bölünmelerle çoğalarak büyür."
      }
    ],
    "remediation": {
      "title": "Bölünme Olmadan Gelişim Olmaz",
      "summary": "Çekirdek transferiyle oluşan tek hücre ancak defalarca bölünerek çok hücreli embriyoya ve canlı bir yavruya dönüşebilir.",
      "schematicPoints": [
        "1 hücre → 2 → 4 → 8 hücre şeklinde mitoz bölünmeler sürer.",
        "Bölünme durursa embriyo da durur."
      ],
      "analogy": "Tek bir tuğla çoğalmadan duvar örülemez.",
      "diagramType": "EMBRYO_DIVISION"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_06",
    "title": "Terapötik Klonlamanın Hedefi",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Terapötik klonlama, yeni bir birey doğurtmaktan çok hücre ve doku elde etmeyi hedefler.\"",
    "options": [
      {
        "id": "q_tf_06_true",
        "label": "Doğru",
        "isCorrect": true,
        "quickFeedback": "Doğru! Terapötik (tedavi amaçlı) klonlama yeni birey doğurtmayı değil, hücre ve doku elde etmeyi amaçlar."
      },
      {
        "id": "q_tf_06_false",
        "label": "Yanlış",
        "isCorrect": false,
        "quickFeedback": "Bu ifade doğrudur! Yeni bir birey doğurtmayı hedefleyen yöntem üreme amaçlı klonlamadır."
      }
    ],
    "remediation": {
      "title": "Terapötik Klonlama",
      "summary": "Terapötik klonlamada elde edilen embriyonik kök hücreler araştırma ve hastalık tedavisi çalışmalarında kullanılmak üzere geliştirilir.",
      "schematicPoints": [
        "Taşıyıcı anneye aktarılıp doğum yaptırılmaz.",
        "Hücre ve doku üretimine odaklanır."
      ],
      "analogy": "Yeni bir bina yapmak yerine hasarlı bir oda için uyumlu onarım malzemesi üretmek gibidir.",
      "diagramType": "THERAPEUTIC_VS_REPRODUCTIVE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_07",
    "title": "Mayoz ve Genetik Çeşitlilik",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Klonlama, mayoz bölünmedeki parça değişimi sayesinde genetik çeşitliliği artırır.\"",
    "options": [
      {
        "id": "q_tf_07_true",
        "label": "Doğru",
        "isCorrect": false,
        "quickFeedback": "Bu ifade yanlıştır! Mayozdaki parça değişimi eşeyli üreme içindir; klonlama genetik kopya üretir, çeşitliliği artırmaz."
      },
      {
        "id": "q_tf_07_false",
        "label": "Yanlış",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit, ifade YANLIŞTIR! Klonlama mayozla değil vücut hücresiyle yapılır ve çeşitliliği artırmaz."
      }
    ],
    "remediation": {
      "title": "Klonlamada Mayoz Yoktur",
      "summary": "Klonlamada üreme hücreleri ve döllenme kullanılmaz; vücut hücresinin 2n DNA'sı doğrudan aktarıldığı için mayoz parça değişimi gerçekleşmez.",
      "schematicPoints": [
        "Genetik çeşitliliği artıran olay eşeyli üremedir.",
        "Klonlama var olan genetik yapıyı kopyalar."
      ],
      "analogy": "Aynı anahtarın kopyasını çıkarmak farklı kilitler üretmez.",
      "diagramType": "GENETIC_DIVERSITY_RISK"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_08",
    "title": "Çekirdeksiz Yumurta Yapısı",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Çekirdeği çıkarılmış yumurta hücresi, gelişimi destekleyen hücresel yapılardan tamamen yoksundur.\"",
    "options": [
      {
        "id": "q_tf_08_true",
        "label": "Doğru",
        "isCorrect": false,
        "quickFeedback": "Bu ifade yanlıştır! Çekirdeği çıkarılan yumurtanın sitoplazmasında gelişimi başlatan proteinler, besinler ve mitokondriler hâlâ vardır."
      },
      {
        "id": "q_tf_08_false",
        "label": "Yanlış",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit, ifade YANLIŞTIR! Çekirdeği çıkarılsa da sitoplazmadaki gelişim faktörleri ve mitokondriler korunur."
      }
    ],
    "remediation": {
      "title": "Sitoplazma Destek Sağlar",
      "summary": "Yumurta hücresinden sadece kendi çekirdeği alınır; sitoplazmadaki tüm organeller ve moleküler araçlar embriyo gelişimini desteklemek için yerinde bırakılır.",
      "schematicPoints": [
        "Mitokondriler enerji üretmeye devam eder.",
        "Yeniden programlama molekülleri sitoplazmada bulunur."
      ],
      "analogy": "Piloti uçaktan inmiş olsa da uçağın motoru, yakıtı ve tüm sistemleri çalışır hâldedir.",
      "diagramType": "MITOCHONDRIAL_DNA"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_09",
    "title": "Taşıyıcı Annenin DNA Rolü",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Taşıyıcı anne embriyonun gelişmesini sağlar; embriyonun çekirdek DNA'sının temel kaynağı olmak zorunda değildir.\"",
    "options": [
      {
        "id": "q_tf_09_true",
        "label": "Doğru",
        "isCorrect": true,
        "quickFeedback": "Doğru! Taşıyıcı anne (C koyunu) sadece rahminde büyütür; çekirdek DNA'sı B koyunundan gelir."
      },
      {
        "id": "q_tf_09_false",
        "label": "Yanlış",
        "isCorrect": false,
        "quickFeedback": "Bu ifade doğrudur! Taşıyıcı anne farklı genetik yapıya sahip olabilir ve çekirdek DNA'sını vermek zorunda değildir."
      }
    ],
    "remediation": {
      "title": "Taşıyıcı Anne ve Çekirdek DNA'sı",
      "summary": "Taşıyıcı anne yalnızca embriyoyu rahminde taşır ve besler; yavrunun kalıtsal çekirdek bilgisi somatik hücre vericisinden gelir.",
      "schematicPoints": [
        "Taşıyıcı anne kendi ırkından farklı bir kuzu doğurabilir.",
        "Gebelik desteği verir, çekirdek DNA'sı aktarmaz."
      ],
      "analogy": "Başka bir fırından alınan hamuru kendi fırınında pişirmek gibidir; tarifi belirleyen hamurdur.",
      "diagramType": "SHEEP_C_SURROGATE"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  },
  {
    "id": "q_tf_10",
    "title": "Klonlar ve Kalıtsal Hastalıklar",
    "subtitle": "Doğru / Yanlış",
    "difficulty": "TRUE_FALSE",
    "questionFormat": "TRUE_FALSE",
    "question": "Doğru mu Yanlış mı?: \"Klonlama sonucunda elde edilen canlılar kalıtsal hastalıklara karşı tamamen korunmuş olur.\"",
    "options": [
      {
        "id": "q_tf_10_true",
        "label": "Doğru",
        "isCorrect": false,
        "quickFeedback": "Bu ifade yanlıştır! Klonlama mevcut DNA'yı kopyaladığı için donörün kalıtsal hastalık yatkınlıkları klonda da görülebilir."
      },
      {
        "id": "q_tf_10_false",
        "label": "Yanlış",
        "isCorrect": true,
        "quickFeedback": "Doğru tespit, ifade YANLIŞTIR! Verici DNA'daki kalıtsal riskler klona da geçebilir."
      }
    ],
    "remediation": {
      "title": "Klonlarda Kalıtsal Riskler",
      "summary": "Klonlama DNA'yı temizlemez; çekirdek vericisindeki kalıtsal özellikler ve genetik yatkınlıklar klona da aktarılır. Hiçbir klonlama %100 kusursuz koruma sağlamaz.",
      "schematicPoints": [
        "Donörde kalıtsal bir hastalık geni varsa klonda da bulunur.",
        "Ayrıca gelişim hataları da ortaya çıkabilir."
      ],
      "analogy": "Çizik bir plağın birebir kopyasını aldığınızda aynı ses bozukluğu kopyada da yer alır.",
      "diagramType": "DNA_NUCLEUS"
    },
    "masteryPointsFirstTry": 100,
    "masteryPointsAfterLearning": 65
  }
];

export const EASY_QUESTIONS = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'EASY');
export const MEDIUM_QUESTIONS = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'MEDIUM');
export const HARD_QUESTIONS = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'HARD');
export const TRUE_FALSE_QUESTIONS = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'TRUE_FALSE');
