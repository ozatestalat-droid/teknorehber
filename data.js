const PARTS=[
 {
  "name": "İşlemci (CPU)",
  "def": "Programların komutlarını yürüten, hesaplama ve karar işlemlerini yapan ana birimdir. Çekirdek sayısı aynı anda yürütebildiği iş miktarını etkiler.",
  "example": "Intel Core i5 veya AMD Ryzen 5. Büyük bir Excel dosyasında formüller hesaplanırken yükü işlemci taşır.",
  "questions": [
   [
    "Video dönüştürürken işlem çok uzun sürüyor. Önce hangi bileşene bakılır?",
    [
     "İşlemci",
     "Kasa",
     "Klavye"
    ],
    0,
    "Dönüştürme yoğun hesaplama ister."
   ],
   [
    "'8 çekirdekli' ifadesi neyi anlatır?",
    [
     "8 GB depolama",
     "İçinde 8 işlem birimi olduğunu",
     "8 ekran bağlanabileceğini"
    ],
    1,
    "Her çekirdek ayrı iş yürütebilir."
   ]
  ]
 },
 {
  "name": "Bellek (RAM)",
  "def": "Çalışan programların verilerini geçici olarak tutan hızlı bellektir. Bilgisayar kapanınca içeriği silinir.",
  "example": "16 GB DDR5. Tarayıcıda onlarca sekme açıkken her sekme RAM kullanır.",
  "questions": [
   [
    "Çok sekme açınca bilgisayar ağırlaşıyor. En olası çözüm hangisi?",
    [
     "RAM artırmak",
     "Fareyi değiştirmek",
     "Kasayı büyütmek"
    ],
    0,
    "RAM dolunca sistem yavaş olan diske başvurur."
   ],
   [
    "Elektrik kesildi, kaydedilmemiş yazı kayboldu. Neden?",
    [
     "Yazı RAM'deydi",
     "SSD bozuldu",
     "Ekran kapandı"
    ],
    0,
    "RAM geçici bellektir."
   ]
  ]
 },
 {
  "name": "Depolama (SSD / HDD)",
  "def": "İşletim sistemi ve dosyaların kalıcı olarak saklandığı yerdir. SSD'de hareketli parça yoktur ve HDD'den çok daha hızlıdır.",
  "example": "1 TB NVMe SSD. Fotoğraflarınız ve programlarınız burada durur.",
  "questions": [
   [
    "Eski bilgisayarın açılışı çok yavaş. En etkili yükseltme hangisi olabilir?",
    [
     "HDD yerine SSD takmak",
     "Yeni klavye",
     "İkinci monitör"
    ],
    0,
    "Açılış disk hızına çok bağlıdır."
   ],
   [
    "Büyük bir arşivi ucuza saklamak için hangisi uygundur?",
    [
     "HDD",
     "RAM",
     "İşlemci önbelleği"
    ],
    0,
    "HDD'nin GB başına maliyeti genellikle daha düşüktür."
   ]
  ]
 },
 {
  "name": "Ekran Kartı (GPU)",
  "def": "Görüntüyü üreten birimdir. Binlerce küçük işlemi aynı anda yapabildiği için oyun, 3D çizim ve yapay zekâda kullanılır.",
  "example": "NVIDIA GeForce veya AMD Radeon. 3D bir modeli döndürürken akıcılığı büyük ölçüde GPU sağlar.",
  "questions": [
   [
    "Hangi iş güçlü bir ekran kartından en çok yararlanır?",
    [
     "3D modelleme",
     "Metin yazmak",
     "E-posta okumak"
    ],
    0,
    "3D görüntüleme yoğun paralel işlem ister."
   ],
   [
    "İşlemciye gömülü ekran kartı ne demektir?",
    [
     "Ayrı kart olmadan görüntü verebilir",
     "Ekran gerekmez",
     "İnternetsiz çalışamaz"
    ],
    0,
    "Günlük işler için çoğu zaman yeterlidir."
   ]
  ]
 },
 {
  "name": "Anakart",
  "def": "Tüm bileşenlerin takıldığı ve birbiriyle haberleştiği ana devre kartıdır.",
  "example": "ATX veya Micro-ATX anakart. İşlemci, RAM, SSD ve ekran kartı bunun üzerindeki yuvalara takılır.",
  "questions": [
   [
    "Yeni işlemci alırken anakartta ne kontrol edilir?",
    [
     "Soket ve yonga seti uyumu",
     "Kasanın rengi",
     "Monitör boyutu"
    ],
    0,
    "Uyumsuz sokete işlemci takılamaz."
   ],
   [
    "DDR5 RAM, yalnızca DDR4 destekleyen anakarta takılır mı?",
    [
     "Evet",
     "Hayır",
     "BIOS ile olur"
    ],
    1,
    "Yuva yapıları farklıdır."
   ]
  ]
 },
 {
  "name": "Güç Kaynağı (PSU)",
  "def": "Prizdeki elektriği bileşenlerin kullandığı düşük voltajlara çevirir.",
  "example": "650 W güç kaynağı. Güçlü ekran kartı takılan sistemde yeterli watt gerekir.",
  "questions": [
   [
    "Oyun sırasında bilgisayar aniden kapanıyor. Olası nedenlerden biri hangisi?",
    [
     "Yetersiz veya arızalı güç kaynağı",
     "Dolu geri dönüşüm kutusu",
     "Eski fare altlığı"
    ],
    0,
    "Yük artınca güç yetmeyebilir; aşırı ısınma da kontrol edilmelidir."
   ]
  ]
 },
 {
  "name": "Soğutma",
  "def": "Bileşenlerin ürettiği ısıyı uzaklaştırır. Aşırı ısınan işlemci kendini yavaşlatır.",
  "example": "Kule tipi hava soğutucu, sıvı soğutma ve kasa fanları.",
  "questions": [
   [
    "Dizüstü ısınıp yavaşlıyor. İlk ne yapılmalı?",
    [
     "Havalandırma deliklerini ve tozu kontrol etmek",
     "Buzdolabına koymak",
     "RAM çıkarmak"
    ],
    0,
    "Toz hava akışını engeller. Ani soğutma yoğuşma yapıp zarar verebilir."
   ]
  ]
 },
 {
  "name": "Ağ Kartı",
  "def": "Bilgisayarın kablolu veya kablosuz ağa bağlanmasını sağlar.",
  "example": "Wi-Fi 6 adaptörü veya anakart üzerindeki Ethernet girişi.",
  "questions": [
   [
    "Kablosuz bağlantı sık kopuyor. Modeme kablo ile bağlanınca sorun bitiyor. Sorun nerede olabilir?",
    [
     "Kablosuz bağlantıda",
     "İşlemcide",
     "SSD'de"
    ],
    0,
    "Sinyal, adaptör veya sürücü incelenmelidir."
   ]
  ]
 }
];
