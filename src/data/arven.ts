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

export const CONTACT = {
  phoneDisplay: "0532 000 00 00",
  phoneHref: "tel:+905320000000",
  whatsappHref:
    "https://wa.me/905320000000?text=Merhaba%2C%20Arven%20Tesisat%20hizmetleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  region: "İstanbul Avrupa Yakası",
};

export const ASSETS = {
  logo: arvenLogo.url,
  hero: heroThermal.url,
};

export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "su-kacagi",
    title: "Su Kaçağı Tespiti",
    image: serviceLeak.url,
    summary:
      "Termal kamera ve akustik dinleme cihazlarıyla fayans veya duvar kırmadan noktasal kaçak tespiti yapıyoruz.",
    highlights: ["Termal kamera ile görüntüleme", "Akustik dinleme teknolojisi", "Aynı gün noktasal onarım"],
  },
  {
    id: "tikali-gider",
    title: "Tıkalı Gider Açma",
    image: serviceDrain.url,
    summary:
      "Mutfak, banyo, lavabo ve ana kanalizasyon tıkanıklıklarını robot cihazlarla kırmadan ve temiz şekilde açıyoruz.",
    highlights: ["Robotik kanal açma", "Kameralı boru içi kontrol", "Koku ve geri tepme önleme"],
  },
  {
    id: "tuvalet-banyo",
    title: "Tuvalet & Banyo Tesisatı",
    image: serviceBathroom.url,
    summary:
      "Gömme rezervuar, klozet, batarya ve banyo gider tesisatlarında garantili montaj ve yenileme hizmeti sunuyoruz.",
    highlights: ["Gömme rezervuar tamiri", "Vitrifiye ve batarya montajı", "Temiz ve pis su yenileme"],
  },
  {
    id: "kombi-tesisati",
    title: "Kombi Tesisatı",
    image: serviceBoiler.url,
    summary:
      "Kombi montajı, kaskad kazan dairesi kurulumu, yerden ısıtma ve petek tesisatı uygulamalarını mühendislik standardında yapıyoruz.",
    highlights: ["Kaskad sistem kurulumu", "Yerden ısıtma ve kollektör", "Kombi ve radyatör bağlantısı"],
  },
  {
    id: "tesisat-tamiri",
    title: "Tesisat Tamiri",
    image: servicePipe.url,
    summary:
      "Patlak boru, vana değişimi, su basıncı sorunları ve acil arızalarda hızlı müdahale ekibimizle yanınızdayız.",
    highlights: ["Acil boru ve vana onarımı", "Basınç düşürücü montajı", "Garantili yedek parça"],
  },
  {
    id: "tesisat-bakimi",
    title: "Tesisat Bakımı",
    image: serviceMaintenance.url,
    summary:
      "Periyodik termal kontrol, tesisat temizliği ve sistem verimlilik bakımlarıyla arızaları oluşmadan önlüyoruz.",
    highlights: ["Termal sistem kontrolü", "Petek ve hat temizliği", "Yıllık periyodik bakım"],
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
];