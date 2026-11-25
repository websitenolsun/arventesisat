import arvenLogo from "@/assets/arven-logo.png.asset.json";
import heroThermal from "@/assets/hero-thermal-camera.png.asset.json";
import serviceLeak from "@/assets/service-leak-detection.webp.asset.json";
import serviceDrain from "@/assets/service-drain-cleaning.webp.asset.json";
import serviceBathroom from "@/assets/service-bathroom-toilet.webp.asset.json";
import serviceBoiler from "@/assets/service-boiler.webp.asset.json";
import servicePipe from "@/assets/service-pipe-repair.webp.asset.json";
import serviceMaintenance from "@/assets/service-maintenance.webp.asset.json";
import workCascadeBoilers from "@/assets/work-cascade-boilers.webp.asset.json";
import workLectusCascade from "@/assets/work-lectus-cascade.webp.asset.json";
import workPprcManifold from "@/assets/work-pprc-manifold.webp.asset.json";
import workPprcWall from "@/assets/work-pprc-wall.webp.asset.json";
import workUnderfloorManifold from "@/assets/work-underfloor-manifold.webp.asset.json";
import workUnderfloorCorridor from "@/assets/work-underfloor-corridor.webp.asset.json";
import workUnderfloorRoom from "@/assets/work-underfloor-room.webp.asset.json";
import workUnderfloorRed from "@/assets/work-underfloor-red.webp.asset.json";
import workThermalLeakCheck from "@/assets/work-thermal-leak-check.jpg";
import workConcealedCistern from "@/assets/work-concealed-cistern.jpg";
import workRadiatorFlush from "@/assets/work-radiator-flush.jpg";
import workHydrophoreRoom from "@/assets/work-hydrophore-room.jpg";

export const CONTACT = {
  phoneDisplay: "0542 438 61 05",
  phoneHref: "tel:+905424386105",
  whatsappHref:
    "https://wa.me/905424386105?text=Merhaba%2C%20tesisat%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  whatsappBase: "https://wa.me/905424386105",
  region: "İstanbul Geneli (39 İlçe)",
  hub: "Kağıthane, İstanbul",
  hours: "Hafta içi & Hafta sonu 7/24",
};

export const ASSETS = {
  logo: arvenLogo.url,
  hero: heroThermal.url,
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
    image: serviceLeak.url,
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
    image: serviceDrain.url,
    summary:
      "Mutfak, banyo, lavabo ve ana kanalizasyon tıkanıklıklarını robot cihazlarla kırmadan ve temiz şekilde açıyoruz.",
    details:
      "Lavabo, klozet, mutfak gideri ve bina ana kolon tıkanıklıklarında pimaş borulara zarar vermeden profesyonel spiral robot ve basınçlı su sistemleriyle müdahale ediyoruz. İşlem sonrası kameralı kontrolle hattın tamamen açıldığını doğruluyoruz.",
    highlights: ["Robotik kanal açma", "Kameralı boru içi kontrol", "Koku ve geri tepme önleme", "Temiz ve hızlı teslim"],
    steps: ["Tıkanıklık noktasının kamera ile incelenmesi", "Robot spiral cihazla boruya zarar vermeden açma", "Akış testi ve tekrar tıkanmaya karşı kontrol"],
  },
  {
    id: "tuvalet-banyo",
    slug: "banyo-mutfak-tesisati",
    title: "Banyo & Mutfak Tesisat Yenileme",
    shortTitle: "Tuvalet & Banyo Tesisatı",
    image: serviceBathroom.url,
    summary:
      "Gömme rezervuar, klozet, batarya ve banyo gider tesisatlarında garantili montaj ve yenileme hizmeti sunuyoruz.",
    details:
      "Banyo ve mutfak tadilatlarında temiz su ve pis su altyapısını sıfırdan modern standartlarda kuruyoruz. Gömme rezervuar tamiri, batarya değişimi ve vitrifiye montajlarını basınç testinden geçirerek fayansçıya hazır teslim ediyoruz.",
    highlights: ["Gömme rezervuar tamiri", "Vitrifiye ve batarya montajı", "Komple temiz ve pis su yenileme", "Basınç testi ile teslim"],
    steps: ["Mevcut tesisat keşfi ve hat planlaması", "PPRC ve pis su hatlarının standartlara uygun montajı", "Basınç testi ve temiz teslimat"],
  },
  {
    id: "kombi-tesisati",
    slug: "kombi-kalorifer-tesisati",
    title: "Kombi, Kaskad & Yerden Isıtma",
    shortTitle: "Kombi Tesisatı",
    image: serviceBoiler.url,
    summary:
      "Kombi montajı, kaskad kazan dairesi kurulumu, yerden ısıtma ve petek tesisatı uygulamalarını mühendislik standardında yapıyoruz.",
    details:
      "Konut, rezidans ve ticari yapılarda kombi bağlantısı, çoklu kaskad kazan dairesi, PEX yerden ısıtma ve kollektör sistemlerini projelendirip uyguluyoruz. Bağımsız marka/model önerisiyle ihtiyacınıza en uygun çözümü sunuyoruz.",
    highlights: ["Kaskad kazan dairesi kurulumu", "Yerden ısıtma ve kollektör", "Kombi ve radyatör bağlantısı", "Doğalgaz hattı uyumlu çalışma"],
    steps: ["Isı ihtiyacına göre sistem ve ekipman planı", "Kombi, kaskad veya yerden ısıtma montajı", "Devreye alma, balans ayarı ve sızdırmazlık testi"],
  },
  {
    id: "tesisat-tamiri",
    slug: "acil-tesisat-tamiri",
    title: "Acil Tesisat Tamiri & Su Hatları",
    shortTitle: "Tesisat Tamiri",
    image: servicePipe.url,
    summary:
      "Patlak boru, vana değişimi, su basıncı sorunları ve acil arızalarda hızlı müdahale ekibimizle yanınızdayız.",
    details:
      "Ani boru patlağı, ana vana arızası veya yüksek su basıncı gibi acil durumlarda telefonda ilk güvenli müdahaleyi tarif ediyor, ardından en yakın saha ekibimizi adresinize yönlendiriyoruz.",
    highlights: ["7/24 acil boru ve vana onarımı", "Basınç düşürücü montajı", "Ana kolon ve su hattı yenileme", "Garantili yedek parça"],
    steps: ["Telefonda acil vana kapatma yönlendirmesi", "En yakın saha ekibinin hızlı yönlendirilmesi", "Kalıcı parça değişimi ve basınç kontrolü"],
  },
  {
    id: "tesisat-bakimi",
    slug: "petek-temizligi-bakim",
    title: "Petek Temizliği & Tesisat Bakımı",
    shortTitle: "Petek Temizliği & Bakım",
    image: serviceMaintenance.url,
    summary:
      "Periyodik termal kontrol, tesisat temizliği ve sistem verimlilik bakımlarıyla arızaları oluşmadan önlüyoruz.",
    details:
      "Peteklerin üstü sıcak altı soğuk kalıyorsa hattın içinde biriken çamur ve tortu verimi düşürüyor demektir. Özel yıkama makinesi ve koruyucu kimyasallarla petekleri sökmeden temizleyip homojen ısınma sağlıyoruz.",
    highlights: ["Makineli ve ilaçlı petek temizliği", "Doğalgaz faturasında tasarruf", "Termal sistem verimlilik kontrolü", "Evi kirletmeden temiz işlem"],
    steps: ["Termal kamera ile petek ısı dağılımı kontrolü", "Makine ile hat ve petek içi tortu temizliği", "Koruyucu sıvı eklenmesi ve hava alma işlemi"],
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
    image: workCascadeBoilers.url,
  },
  {
    id: "lectus-kaskad-hatti",
    title: "Çoklu Kaskad Kombi ve Pompa Hattı",
    category: "Isıtma & Kaskad",
    image: workLectusCascade.url,
  },
  {
    id: "yerden-isitma-kollektor",
    title: "Yerden Isıtma Kollektör Montajı",
    category: "Yerden Isıtma",
    image: workUnderfloorManifold.url,
  },
  {
    id: "kirmizi-pex-yerden-isitma",
    title: "PEX Yerden Isıtma Uygulaması",
    category: "Yerden Isıtma",
    image: workUnderfloorRed.url,
  },
  {
    id: "pprc-ana-dagitim",
    title: "PPRC Ana Kolon & Dağıtım Hattı",
    category: "Mekanik Tesisat",
    image: workPprcManifold.url,
  },
  {
    id: "pprc-duvar-tesisati",
    title: "Çoklu Hat PPRC Duvar Tesisatı",
    category: "Mekanik Tesisat",
    image: workPprcWall.url,
  },
  {
    id: "yerden-isitma-oda",
    title: "Oda Bazlı Yerden Isıtma Döşeme",
    category: "Yerden Isıtma",
    image: workUnderfloorRoom.url,
  },
  {
    id: "yerden-isitma-koridor",
    title: "Koridor Dağıtım & Hat Düzenleme",
    category: "Yerden Isıtma",
    image: workUnderfloorCorridor.url,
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
    badge: "Merkez Çıkış",
    description:
      "Çağlayan, Gültepe, Seyrantepe ve Merkez hattında su kaçağı, gider açma ve petek temizliği için en hızlı aynı gün servis.",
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
    a: "Kağıthane çıkışlı ekiplerimizle Kağıthane, Maslak, Levent, Beşiktaş, Şişli ve Sarıyer hattına çok hızlı ulaşıyoruz; İstanbul'un 39 ilçesinin tamamına aynı gün servis planlıyoruz.",
  },
];