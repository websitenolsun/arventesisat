import arvenLogo from "@/assets/arven-logo.webp";
import headerLogo from "@/assets/arven-header-logo.png";
import heroThermal from "@/assets/hero-thermal-camera.webp";
import serviceLeak from "@/assets/service-leak-detection.webp";
import serviceDrain from "@/assets/service-drain-cleaning.webp";
import serviceBathroom from "@/assets/service-bathroom-toilet.webp";
import serviceBoiler from "@/assets/service-boiler.webp";
import servicePipe from "@/assets/service-pipe-repair.webp";
import serviceThermalAcoustic from "@/assets/service-thermal-acoustic.png";
import workCascadeBoilers from "@/assets/work-cascade-boilers.webp";
import workLectusCascade from "@/assets/work-lectus-cascade.webp";
import workPprcManifold from "@/assets/work-pprc-manifold.webp";
import workPprcWall from "@/assets/work-pprc-wall.webp";
import workUnderfloorManifold from "@/assets/work-underfloor-manifold.webp";
import workUnderfloorCorridor from "@/assets/work-underfloor-corridor.webp";
import workUnderfloorRoom from "@/assets/work-underfloor-room.webp";
import workUnderfloorRed from "@/assets/work-underfloor-red.webp";
import workThermalLeakCheck from "@/assets/work-thermal-leak-check.jpg";
import workConcealedCistern from "@/assets/work-concealed-cistern.jpg";
import workRadiatorFlush from "@/assets/work-radiator-flush.jpg";
import workHydrophoreRoom from "@/assets/work-hydrophore-room.jpg";
import serviceRadiatorCleaning from "@/assets/service-radiator-cleaning.jpg";
import serviceUnderfloorHeating from "@/assets/service-underfloor-heating.jpg";
import serviceCascadeBoiler from "@/assets/service-cascade-boiler.jpg";
import serviceBathroomRenovation from "@/assets/service-bathroom-renovation.jpg";
import serviceNaturalGas from "@/assets/service-natural-gas.jpg";
import serviceMainlineHydrophore from "@/assets/service-mainline-hydrophore.jpg";

export const CONTACT = {
  phoneDisplay: "0542 438 61 05",
  phoneHref: "tel:+905424386105",
  whatsappHref:
    "https://wa.me/905424386105?text=Merhaba%2C%20tesisat%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  whatsappBase: "https://wa.me/905424386105",
  region: "İstanbul Geneli (39 İlçe)",
  hub: "İstanbul",
  hours: "Hafta içi & Hafta sonu 7/24",
};

/** Google İşletme Profili puanı — yorum sayısı değişince burayı güncelleyin. */
export const GOOGLE_REVIEWS = {
  rating: "5,0",
  count: 31,
};

/** Hizmet sayfalarının üstünde gösterilen kısa güven maddeleri. */
export const SERVICE_PROMISES = [
  "7/24 açığız, gece ve hafta sonu dahil",
  "Ortalama 30–45 dakikada kapınızdayız",
  "İşe başlamadan önce yazılı fiyat",
  "Faturalı ve garantili işçilik",
];

export const ASSETS = {
  logo: arvenLogo,
  headerLogo: headerLogo,
  hero: heroThermal,
};

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  image: string;
  summary: string;
  details: string;
  highlights: string[];
  steps: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "su-kacagi",
    slug: "su-kacagi-tespiti",
    title: "Su Kaçağı Tespiti ve Tamiri",
    shortTitle: "Su Kaçağı Tespiti",
    image: serviceLeak,
    summary:
      "Termal kamera ve akustik dinleme cihazlarıyla fayans veya duvar kırmadan noktasal kaçak tespiti yapıyoruz.",
    details:
      "Banyo, mutfak veya tavanlarda oluşan nem, rutubet ve su sızıntılarını gereksiz kırım yapmadan buluyoruz. Termal görüntüleme ve akustik dinleme ekipmanlarıyla kaçağın tam noktasını belirleyip yalnızca tek noktadan kalıcı onarım sağlıyoruz.",
    highlights: ["Termal kamera ile görüntüleme", "Akustik dinleme teknolojisi", "Aynı gün noktasal onarım", "Faturalı ve garantili işçilik"],
    steps: ["Termal kamera ve akustik dinleme ile noktasal tespit", "İşlem öncesi şeffaf yazılı fiyatlandırma", "Tek noktadan kırmadan onarım ve basınç testi"],
  },
  {
    id: "tikali-gider",
    slug: "tikali-gider-acma",
    title: "Tıkalı Gider ve Kanal Açma",
    shortTitle: "Tıkalı Gider Açma",
    image: serviceDrain,
    summary:
      "Mutfak, banyo, lavabo ve ana kanalizasyon tıkanıklıklarını robot cihazlarla kırmadan ve temiz şekilde açıyoruz.",
    details:
      "Lavabo, klozet, mutfak gideri ve bina ana kolon tıkanıklıklarında pimaş borulara zarar vermeden profesyonel spiral robot ve basınçlı su sistemleriyle müdahale ediyoruz. İşlem sonrası kameralı kontrolle hattın tamamen açıldığını doğruluyoruz.",
    highlights: ["Robotik kanal açma", "Kameralı boru içi kontrol", "Koku ve geri tepme önleme", "Temiz ve hızlı teslim"],
    steps: ["Tıkanıklık noktasının kamera ile incelenmesi", "Robot spiral cihazla boruya zarar vermeden açma", "Akış testi ve tekrar tıkanmaya karşı kontrol"],
  },
  {
    id: "petek-temizligi",
    slug: "petek-temizligi",
    title: "Makineli Petek Temizliği",
    shortTitle: "Petek Temizliği",
    image: serviceRadiatorCleaning,
    summary:
      "Peteklerin altı soğuk kalıyorsa özel yıkama makinesi ve koruyucu kimyasallarla sökmeden, evi kirletmeden temizliyoruz.",
    details:
      "Kalorifer ve kombi hatlarında zamanla biriken çamur, kireç ve tortu ısınma verimini ciddi şekilde düşürür. Çift yönlü yıkama makinesiyle tüm petekleri ve tesisat hattını temizleyerek homojen ısınma ve doğalgaz tasarrufu sağlıyoruz.",
    highlights: ["Petekleri sökmeden makineli yıkama", "Doğalgaz faturasında tasarruf", "Termal ısı dağılımı kontrolü", "Evi kirletmeden temiz işlem"],
    steps: ["Termal kamera ile petek ısı dağılımı kontrolü", "Makine ile hat ve petek içi tortu temizliği", "Koruyucu sıvı eklenmesi ve hava alma işlemi"],
  },
  {
    id: "kombi-tesisati",
    slug: "kombi-kalorifer-tesisati",
    title: "Kombi & Kalorifer Tesisatı",
    shortTitle: "Kombi & Kalorifer",
    image: serviceBoiler,
    summary:
      "Kombi montajı, radyatör hattı çekimi, termostatik vana ve kalorifer tesisatı yenileme işlemlerini garantili yapıyoruz.",
    details:
      "Yeni kombi kurulumu, mevcut kombinin yer değişimi, radyatör bağlantıları ve kollektör düzenlemelerini marka bağımsız uzmanlıkla uyguluyoruz. İhtiyacınıza uygun doğru kapasite ve temiz montajla verimli ısınma sağlıyoruz.",
    highlights: ["Kombi montajı ve yer değişimi", "Radyatör ve havlupan bağlantısı", "Termostatik vana uygulaması", "Basınç ve sızdırmazlık testi"],
    steps: ["Isı ihtiyacına göre sistem ve hat planlaması", "Kombi ve kalorifer hattının montajı", "Devreye alma, balans ayarı ve sızdırmazlık testi"],
  },
  {
    id: "yerden-isitma",
    slug: "yerden-isitma",
    title: "Yerden Isıtma Sistemleri",
    shortTitle: "Yerden Isıtma",
    image: serviceUnderfloorHeating,
    summary:
      "PEX boru döşeme, yalıtım straforu, kollektör montajı ve oda termostatlı yerden ısıtma sistemleri kuruyoruz.",
    details:
      "Yeni inşaat ve kapsamlı tadilatlarda oksijen bariyerli PEX borularla yüksek verimli yerden ısıtma tesisatı uyguluyoruz. Oda bazlı kollektör bağlantısı ve şap öncesi basınç testiyle uzun ömürlü konfor sunuyoruz.",
    highlights: ["Oksijen bariyerli PEX borulama", "Paslanmaz kollektör ve debi ayarı", "Şap öncesi 6 bar basınç testi", "Oda termostatı altyapısı"],
    steps: ["Isı kaybı ve oda bazlı hat projelendirmesi", "Yalıtım serimi, PEX döşeme ve kollektör montajı", "Şap öncesi basınç testi ve devreye alma"],
  },
  {
    id: "kaskad-kazan",
    slug: "kaskad-kazan-dairesi",
    title: "Kaskad & Kazan Dairesi Kurulumu",
    shortTitle: "Kaskad & Kazan Dairesi",
    image: serviceCascadeBoiler,
    summary:
      "Apartman, site, plaza ve ticari yapılar için çoklu kaskad kombi ve merkezi kazan dairesi sistemleri kuruyoruz.",
    details:
      "Yüksek ısıtma ihtiyacı olan binalarda eşanjörlü, sirkülasyon pompalı ve otomatik kontrollü kaskad kazan dairelerini mühendislik standartlarında kurup yeniliyoruz.",
    highlights: ["Çoklu kaskad kombi sistemleri", "Denge kabı ve pompa grubu montajı", "İzolasyonlu çelik/PPRC kollektör", "Merkezi sistem dönüşümü"],
    steps: ["Bina ısı yükü ve kazan dairesi keşfi", "Kaskad cihaz, kollektör ve pompa grubu montajı", "Otomasyon ayarı, test ve devreye alma"],
  },
  {
    id: "klozet-rezervuar",
    slug: "klozet-rezervuar-tamiri",
    title: "Klozet & Gömme Rezervuar Tamiri",
    shortTitle: "Klozet & Rezervuar",
    image: serviceBathroom,
    summary:
      "Gömme rezervuar iç takım arızası, su kaçıran sifon ve klozet montajlarında orijinal yedek parçayla çözüm sunuyoruz.",
    details:
      "Geberit, Vitra, Grohe, Kale ve tüm markaların gömme rezervuar iç takım, şamandıra, boşaltma grubu ve kumanda paneli tamirlerini kırmadan yapıyoruz. Yeni klozet ve asma klozet montajlarını sızdırmaz şekilde teslim ediyoruz.",
    highlights: ["Tüm marka gömme rezervuar tamiri", "Su kaçıran iç takım değişimi", "Asma ve yer tipi klozet montajı", "Orijinal yedek parça garantisi"],
    steps: ["Arızalı iç takım veya conta noktasının tespiti", "Kırmadan kumanda panelinden parça değişimi", "Dolum, boşaltma ve sızdırmazlık testi"],
  },
  {
    id: "termal-akustik-analiz",
    slug: "termal-kamera-akustik-analiz",
    title: "Termal Kamera & Akustik Dinleme Analizi",
    shortTitle: "Termal & Akustik Analiz",
    image: serviceThermalAcoustic,
    summary:
      "FLIR termal kamera, akustik dinleme ve nem ölçer ile duvar, zemin ve ısıtma hatlarını kırmadan detaylı analiz ediyoruz.",
    details:
      "Arven Tesisat'ın uzmanlık alanı olan tahripsiz teşhis sistemiyle sıcak-soğuk su hatları, yerden ısıtma devreleri ve gizli rutubet kaynaklarını milimetrik doğrulukla haritalıyoruz. Gereksiz kırım ve tadilat masrafını ortadan kaldırarak yalnızca sorunlu noktaya müdahale edilmesini sağlıyoruz.",
    highlights: ["FLIR yüksek çözünürlüklü termal tarama", "Hassas akustik dinleme ile noktasal tespit", "Isı kaybı ve gizli rutubet haritalama", "Kırmadan yazılı teşhis ve çözüm planı"],
    steps: ["Termal kamera ile sıcak-soğuk hat ve yüzey taraması", "Akustik dinleme ve nem ölçer ile nokta doğrulaması", "Detaylı teşhis paylaşımı ve kırmadan onarım planı"],
  },
  {
    id: "banyo-mutfak",
    slug: "banyo-mutfak-tesisati",
    title: "Banyo & Mutfak Tesisat Yenileme",
    shortTitle: "Banyo & Mutfak Yenileme",
    image: serviceBathroomRenovation,
    summary:
      "Tadilat süreçlerinde temiz su ve pis su altyapısını sıfırdan yenileyip fayansçıya basınç testli teslim ediyoruz.",
    details:
      "Banyo ve mutfak yenilemelerinde çürümüş galvaniz veya eski plastik boruları PPRC ve sessiz pimaş hatlarla değiştiriyoruz. Duş gideri, çamaşır/bulaşık makinesi çıkışları ve tüm vitrifiye altyapısını eksiksiz hazırlıyoruz.",
    highlights: ["Komple temiz ve pis su yenileme", "Gömme duş ve lineer süzgeç altyapısı", "Sessiz pimaş gider uygulaması", "Fayans öncesi basınç testi"],
    steps: ["Tadilat planına göre tesisat çıkışı işaretleme", "Temiz su ve pis su hatlarının sıfırdan döşenmesi", "Basınç testi ve temiz teslimat"],
  },
  {
    id: "tesisat-tamiri",
    slug: "acil-tesisat-tamiri",
    title: "Acil Boru & Su Hattı Tamiri",
    shortTitle: "Acil Boru Tamiri",
    image: servicePipe,
    summary:
      "Patlak boru, vana değişimi, su basıncı sorunları ve acil arızalarda hızlı müdahale ekibimizle yanınızdayız.",
    details:
      "Ani boru patlağı, ana vana arızası veya yüksek su basıncı gibi acil durumlarda telefonda ilk güvenli müdahaleyi tarif ediyor, ardından en yakın saha ekibimizi adresinize yönlendiriyoruz.",
    highlights: ["7/24 acil boru ve vana onarımı", "Basınç düşürücü montajı", "Ana kolon ve su hattı yenileme", "Garantili yedek parça"],
    steps: ["Telefonda acil vana kapatma yönlendirmesi", "En yakın saha ekibinin hızlı yönlendirilmesi", "Kalıcı parça değişimi ve basınç kontrolü"],
  },
  {
    id: "dogalgaz-tesisati",
    slug: "dogalgaz-tesisati",
    title: "Doğalgaz Tesisatı & Kaçak Kontrolü",
    shortTitle: "Doğalgaz Tesisatı",
    image: serviceNaturalGas,
    summary:
      "Ocak ve kombi doğalgaz hattı bağlantısı, vana yenileme, fleks değişimi ve dijital dedektörle gaz kaçağı kontrolü.",
    details:
      "Ev ve iş yerlerinde doğalgaz hattı tadilatı, ocak ve kombi bağlantıları ile sızdırmazlık kontrollerini güvenlik standartlarına uygun şekilde gerçekleştiriyoruz. Dijital gaz dedektörü ile tüm ek yerlerini test ediyoruz.",
    highlights: ["Dijital gaz kaçağı kontrolü", "Ocak ve kombi fleks bağlantısı", "Doğalgaz vana değişimi", "Güvenlik standartlarına tam uyum"],
    steps: ["Hat ve bağlantı noktalarının dedektörle kontrolü", "Standartlara uygun vana/fleks veya hat uygulaması", "Sızdırmazlık testi ve güvenli teslim"],
  },
  {
    id: "ana-hat-hidrofor",
    slug: "ana-hat-hidrofor",
    title: "Ana Hat & Hidrofor Sistemleri",
    shortTitle: "Ana Hat & Hidrofor",
    image: serviceMainlineHydrophore,
    summary:
      "Bina ana su kolonu yenileme, hidrofor kurulumu, genleşme tankı ve su deposu bağlantılarını projeli yapıyoruz.",
    details:
      "Apartman ve sitelerde su basıncı düşüklüğü veya eskiyen ana kolon boruları için komple PPRC ana hat yenileme ve sessiz hidrofor basınçlandırma sistemleri kuruyoruz.",
    highlights: ["Bina ana kolon hattı yenileme", "Hidrofor ve pompa grubu montajı", "Su deposu ve şamandıra sistemi", "Apartman ve site yönetimine faturalı"],
    steps: ["Bina su tüketimi ve basınç keşfi", "Ana kolon veya hidrofor grubunun montajı", "Basınç ayarı, test ve yönetime teslim"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Hızlı İletişim & Ön Bilgi",
    description:
      "7/24 telefon veya WhatsApp üzerinden sorunu dinliyor, acil durumlarda ilk güvenlik yönlendirmesini yapıyoruz.",
  },
  {
    step: "02",
    title: "Cihazla Noktasal Keşif",
    description:
      "Termal kamera, akustik dinleme ve kanal kamerası ile gereksiz kırım yapmadan arızanın yerini netleştiriyoruz.",
  },
  {
    step: "03",
    title: "İşlem Öncesi Yazılı Fiyat",
    description:
      "Yapılacak işi kalem kalem anlatıp başlamadan net fiyat veriyoruz. Onayınız olmadan hiçbir ek işlem yapılmaz.",
  },
  {
    step: "04",
    title: "Garantili & Faturalı Teslim",
    description:
      "Onarım sonrası basınç ve akış testlerini tamamlıyor, ortamı temiz bırakıp faturalı şekilde teslim ediyoruz.",
  },
];

export interface WorkProject {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "kaskad-kazan-dairesi",
    title: "Kaskad Kazan Dairesi Kurulumu",
    category: "Isıtma & Kaskad",
    image: workCascadeBoilers,
  },
  {
    id: "lectus-kaskad-hatti",
    title: "Çoklu Kaskad Kombi ve Pompa Hattı",
    category: "Isıtma & Kaskad",
    image: workLectusCascade,
  },
  {
    id: "yerden-isitma-kollektor",
    title: "Yerden Isıtma Kollektör Montajı",
    category: "Yerden Isıtma",
    image: workUnderfloorManifold,
  },
  {
    id: "kirmizi-pex-yerden-isitma",
    title: "PEX Yerden Isıtma Uygulaması",
    category: "Yerden Isıtma",
    image: workUnderfloorRed,
  },
  {
    id: "pprc-ana-dagitim",
    title: "PPRC Ana Kolon & Dağıtım Hattı",
    category: "Mekanik Tesisat",
    image: workPprcManifold,
  },
  {
    id: "pprc-duvar-tesisati",
    title: "Çoklu Hat PPRC Duvar Tesisatı",
    category: "Mekanik Tesisat",
    image: workPprcWall,
  },
  {
    id: "yerden-isitma-oda",
    title: "Oda Bazlı Yerden Isıtma Döşeme",
    category: "Yerden Isıtma",
    image: workUnderfloorRoom,
  },
  {
    id: "yerden-isitma-koridor",
    title: "Koridor Dağıtım & Hat Düzenleme",
    category: "Yerden Isıtma",
    image: workUnderfloorCorridor,
  },
  {
    id: "termal-kacak-tespiti",
    title: "Banyo Duvarı Termal Kamera Kaçak Tespiti",
    category: "Kaçak & Banyo",
    image: workThermalLeakCheck,
  },
  {
    id: "gomme-rezervuar-altyapi",
    title: "Gömme Rezervuar & Banyo Altyapı Montajı",
    category: "Kaçak & Banyo",
    image: workConcealedCistern,
  },
  {
    id: "makineli-petek-temizligi",
    title: "Makineli Petek ve Havlupan Temizliği",
    category: "Isıtma & Kaskad",
    image: workRadiatorFlush,
  },
  {
    id: "hidrofor-pompa-dairesi",
    title: "Bina Hidrofor & Basınçlandırma Odası",
    category: "Mekanik Tesisat",
    image: workHydrophoreRoom,
  },
];

export interface ReviewItem {
  id: string;
  initials: string;
  name: string;
  district: string;
  service: string;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "esra",
    initials: "EK",
    name: "Esra K.",
    district: "Kadıköy",
    service: "Su Kaçağı Tespiti",
    quote:
      "Banyo duvarında nem lekesi vardı. Termal kamerayla kırmadan tam yerini buldular, sadece tek nokta açıldı. Ne yapılacağını açıkça anlattılar.",
  },
  {
    id: "mehmet",
    initials: "MA",
    name: "Mehmet A.",
    district: "Beşiktaş",
    service: "Tıkalı Gider Açma",
    quote:
      "Hafta sonu tuvalet gideri geri tepti. Aradığımızda hızlıca yönlendirdiler, işi temiz bitirdiler, fiyatta da sürpriz olmadı.",
  },
  {
    id: "zeynep",
    initials: "ZD",
    name: "Zeynep D.",
    district: "Üsküdar",
    service: "Kombi Tesisatı",
    quote:
      "Yeni kombi taktırırken hem markayı hem modeli onlara danıştık. Bağımsız öneri yaptılar, fazlasını satmaya çalışmadılar. Kurulum gerçekten temizdi.",
  },
  {
    id: "ahmet",
    initials: "AY",
    name: "Ahmet Y.",
    district: "Şişli",
    service: "Petek Temizliği",
    quote:
      "Peteklerin üstü sıcak altı soğuktu. Makineli temizlik sonrası tüm petek homojen ısındı, doğalgaz faturası da düştü.",
  },
  {
    id: "selin",
    initials: "SÖ",
    name: "Selin Ö.",
    district: "Ataşehir",
    service: "Acil Servis",
    quote:
      "Boru patladığında telefonda önce ana suyu nasıl kapatacağımı tarif ettiler. Sonra ekibi yönlendirip sorunu hızla toparladılar.",
  },
  {
    id: "burak",
    initials: "BT",
    name: "Burak T.",
    district: "Bakırköy",
    service: "Banyo Yenileme",
    quote:
      "Banyo tadilatında tesisat tarafını onlar yaptı. Hatları planladılar, basınç testi yaptılar, fayansçıya tertemiz teslim ettiler.",
  },
];

export const PRIORITY_AREAS = [
  {
    name: "Kağıthane",
    badge: "Aynı Gün Servis",
    description:
      "Çağlayan, Gültepe, Seyrantepe ve çevre mahallelerde su kaçağı tespiti, gider açma ve petek temizliği için aynı gün servis.",
  },
  {
    name: "Maslak",
    badge: "Rezidans & Plaza",
    description:
      "Rezidans, plaza ve yönetimli yapılarda ekip girişi, otopark ve çalışma saati kurallarına uygun planlı müdahale.",
  },
  {
    name: "Levent",
    badge: "Konut & İş Yeri",
    description:
      "Plaza, apartman ve yoğun kullanılan iş yerlerinde arızanın kullanım etkisine göre doğru cihaz ve ekipmanla yönlendirme.",
  },
  {
    name: "Beşiktaş",
    badge: "Eski & Yeni Bina",
    description:
      "Eski bina, restoran, apartman ve konut hatlarında kırmadan tespit, ana hat yenileme ve robotik gider açma.",
  },
];

export const EUROPEAN_DISTRICTS = [
  "Arnavutköy", "Avcılar", "Bağcılar", "Bahçelievler", "Bakırköy", "Başakşehir",
  "Bayrampaşa", "Beşiktaş", "Beylikdüzü", "Beyoğlu", "Büyükçekmece", "Çatalca",
  "Esenler", "Esenyurt", "Eyüpsultan", "Fatih", "Gaziosmanpaşa", "Güngören",
  "Kağıthane", "Küçükçekmece", "Sarıyer", "Silivri", "Sultangazi", "Şişli", "Zeytinburnu",
];

export const ANATOLIAN_DISTRICTS = [
  "Adalar", "Ataşehir", "Beykoz", "Çekmeköy", "Kadıköy", "Kartal", "Maltepe",
  "Pendik", "Sancaktepe", "Sultanbeyli", "Şile", "Tuzla", "Ümraniye", "Üsküdar",
];

export const FAQS = [
  {
    q: "Su kaçağı tespitinde önce kırmadan yöntem deneniyor mu?",
    a: "Evet. Termal kamera, akustik dinleme cihazı ve nem ölçer ile duvar veya fayans kırmadan kaçağın noktasal yerini tespit ediyoruz. Onarım için yalnızca arızalı tek nokta açılır.",
  },
  {
    q: "İşe başlamadan önce fiyat bilgisi veriliyor mu?",
    a: "Kesinlikle. Keşif ve tespit sonrası yapılacak işlem kalem kalem anlatılır ve işe başlamadan önce net fiyat paylaşılır. Onayınız olmadan ek işlem yapılmaz.",
  },
  {
    q: "Faturalı çalışma ve sigorta raporu mümkün mü?",
    a: "Evet. Tüm işlemlerimiz faturalıdır. Konut sigortası kapsamında su kaçağı tespiti ve onarımı için gereken teknik rapor ve fatura belgelerini düzenliyoruz.",
  },
  {
    q: "İstanbul'un hangi bölgelerine ne kadar sürede geliyorsunuz?",
    a: "Mobil saha ekiplerimizle Kağıthane, Maslak, Levent, Beşiktaş, Şişli ve Sarıyer hattına çok hızlı ulaşıyoruz; İstanbul'un 39 ilçesinin tamamına aynı gün servis planlıyoruz.",
  },
];