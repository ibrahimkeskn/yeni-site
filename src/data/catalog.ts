export interface ProductItem {
  id: string;
  title: string;
  brand: string;
  image: string;
  whatsappUrl: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  coverImageWebp?: string;
  coverImageAlt: string;
  brands: string[];
  products: ProductItem[];
}

export interface BrandDetail {
  name: string;
  category: string;
  summary: string;
}

export const SITE_INFO = {
  name: "Keskinler Yapı Malzemeleri",
  shortName: "Keskinler Yapı",
  locationBadge: "Erenler / Sakarya · Pazar Açık",
  address: "Sakarya / Erenler, Çaybaşı Yeniköy Mahallesi, Fatih Sultan Mehmet Caddesi No:117",
  shortAddress: "Çaybaşı Yeniköy Mah. Fatih Sultan Mehmet Cad. No:117, Erenler / Sakarya",
  weekdayHours: "07:00 - 19:30",
  weekendHours: "07:00 - 19:00",
  phone1Display: "0544 530 54 53",
  phone1Raw: "05445305453",
  phone1Href: "tel:+905445305453",
  phone2Display: "0534 436 05 53",
  phone2Raw: "05344360553",
  phone2Href: "tel:+905344360553",
  whatsappBase: "https://wa.me/905445305453",
  whatsappDefaultMsg: "https://wa.me/905445305453?text=" + encodeURIComponent("Merhaba, ürünler ve fiyatlar hakkında bilgi alabilir miyim?"),
  email: "bilgi@keskinleryapimalzemeleri.com",
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Sakarya+Erenler+%C3%87ayba%C5%9F%C4%B1+Yenik%C3%B6y+Mahallesi+Fatih+Sultan+Mehmet+Caddesi+No+117",
  mapsEmbedUrl: "https://maps.google.com/maps?q=Sakarya%20Erenler%20%C3%87ayba%C5%9F%C4%B1%20Yenik%C3%B6y%20Mahallesi%20Fatih%20Sultan%20Mehmet%20Caddesi%20No%3A117&t=&z=16&ie=UTF8&iwloc=&output=embed",
  logoUrl: "/images/keskinler-logo.png",
  logoAlt: "Keskinler Yapı Malzemeleri Sakarya Erenler logosu",
  heroImageUrl: "/images/hero-tools.png",
  heroImageWebp: "/images/hero-tools.webp",
  heroImageAlt: "Keskinler Yapı Malzemeleri Sakarya Erenler mağazasında akülü matkap, vidalama ve avuç taşlama makineleri",
  whyUsImageUrl: "/images/neden-biz.png",
  whyUsImageWebp: "/images/neden-biz.webp",
  whyUsImageAlt: "Erenler nalbur Keskinler Yapı Malzemeleri el aletleri, matkap ve iş güvenliği ekipmanları",
} as const;

export const CATEGORIES: ProductCategory[] = [
  {
    "id": "el-aletleri",
    "title": "El Aletleri",
    "coverImage": "/images/el-aletleri-kapak-hd.jpg",
    "coverImageWebp": "/images/cover-el-aletleri.webp",
    "coverImageAlt": "İzeltaş, Knipex, MGA ve Meşem el aletleri çeşitleri - Keskinler Yapı Malzemeleri Erenler",
    "brands": [
      "İzeltaş",
      "MGA",
      "Knipex",
      "Yakar",
      "Meşem",
      "ThreeStar"
    ],
    "products": [
      {
        "id": "el-aletleri-1",
        "image": "/images/el-01-kombine-anahtar-hd.jpg",
        "title": "İzeltaş Kombine Anahtar 8mm-30mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kombine%20Anahtar%208mm-30mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-2",
        "image": "/images/el-02-iki-agiz-anahtar-hd.jpg",
        "title": "İzeltaş İki Ağız Anahtar 10-11 / 32-30mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20%C4%B0ki%20A%C4%9F%C4%B1z%20Anahtar%2010-11%20%2F%2032-30mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-3",
        "image": "/images/el-03-duz-tornavida-hd.jpg",
        "title": "İzeltaş Ergonomik Düz Uçlu Tornavida 6x100",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Ergonomik%20D%C3%BCz%20U%C3%A7lu%20Tornavida%206x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-4",
        "image": "/images/el-03-duz-tornavida-hd.jpg",
        "title": "İzeltaş Ergonomik Düz Uçlu Tornavida 6x125",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Ergonomik%20D%C3%BCz%20U%C3%A7lu%20Tornavida%206x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-5",
        "image": "/images/el-05-kurbagacik-10.png",
        "title": "İzeltaş Kurbağacık 10'",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kurba%C4%9Fac%C4%B1k%2010%27%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-6",
        "image": "/images/el-06-yildiz-tornavida-6x150.png",
        "title": "İzeltaş Yıldız Uç Tornavida 6x150",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20Tornavida%206x150%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-7",
        "image": "/images/el-07-yildiz-tornavida-6x100.png",
        "title": "İzeltaş Yıldız Uç Tornavida 6x100",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20Tornavida%206x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-8",
        "image": "/images/el-08-izeltas-kerpeten.png",
        "title": "İzeltaş Betoncu Kerpeteni",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Betoncu%20Kerpeteni%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-9",
        "image": "/images/el-09-kombine-pense-hd.jpg",
        "title": "İzeltaş Kombine Pense 180mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kombine%20Pense%20180mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-10",
        "image": "/images/el-10-kargaburun-hd.jpg",
        "title": "İzeltaş Kargaburun",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kargaburun%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-11",
        "image": "/images/el-11-yan-keski-hd.jpg",
        "title": "İzeltaş Yan Keski 160mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Yan%20Keski%20160mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-12",
        "image": "/images/el-12-kurbagacik-8.png",
        "title": "İzeltaş Kurbağacık 8'",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kurba%C4%9Fac%C4%B1k%208%27%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-13",
        "image": "/images/el-13-kontrol-kalemi-duz.png",
        "title": "İzeltaş Kontrol Kalemi Düz Uç",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kontrol%20Kalemi%20D%C3%BCz%20U%C3%A7%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-14",
        "image": "/images/el-14-kontrol-kalemi-yildiz.png",
        "title": "İzeltaş Kontrol Kalem Yıldız Uç",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kontrol%20Kalem%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-15",
        "image": "/images/el-15-knipex-kerpeten.png",
        "title": "Knipex Betoncu Kerpeten",
        "brand": "Knipex",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Knipex%20Betoncu%20Kerpeten%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-16",
        "image": "/images/el-16-yakar-kerpeten.png",
        "title": "Yakar Betoncu Kerpeten",
        "brand": "Yakar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Yakar%20Betoncu%20Kerpeten%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-17",
        "image": "/images/el-17-mga-lokmali-tornavida-hd.jpg",
        "title": "MGA Lokmalı Tornavida 7mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%207mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-18",
        "image": "/images/el-17-mga-lokmali-tornavida-hd.jpg",
        "title": "MGA Lokmalı Tornavida 9mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%209mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-19",
        "image": "/images/el-17-mga-lokmali-tornavida-hd.jpg",
        "title": "MGA Lokmalı Tornavida 11mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%2011mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-20",
        "image": "/images/el-17-mga-lokmali-tornavida-hd.jpg",
        "title": "MGA Lokmalı Tornavida 12mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%2012mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-21",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Düz Tornavida 5x100",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%205x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-22",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Düz Tornavida 3x80",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%203x80%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-23",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Düz Tornavida 4x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%204x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-24",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Yıldız Tornavida 3x80",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%203x80%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-25",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Yıldız Tornavida 3x100",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%203x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-26",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Yıldız Tornavida 4x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%204x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-27",
        "image": "/images/el-18-threestar-tornavida-hd.jpg",
        "title": "ThreeStar Yıldız Tornavida 5x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%205x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-28",
        "image": "/images/img-2026-12-19-105345.png",
        "title": "Meşem Boru Kesme Makası",
        "brand": "Meşem",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Me%C5%9Fem%20Boru%20Kesme%20Makas%C4%B1%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Ustalar ve ev kullanıcıları için kombine ve iki ağız anahtar, tornavida, pense, kargaburun, yan keski, kurbağacık, betoncu kerpeteni ve boru kesme makası çeşitleri."
  },
  {
    "id": "elektrikli-el-aletleri",
    "title": "Elektrikli El Aletleri",
    "coverImage": "/images/img-2026-12-18-121041.png",
    "coverImageWebp": "/images/cover-elektrikli-el-aletleri.webp",
    "coverImageAlt": "Bosch ve SGS darbeli matkap, kırıcı delici ve avuç taşlama makineleri - Sakarya Erenler",
    "brands": [
      "Bosch",
      "SGS"
    ],
    "products": [
      {
        "id": "elektrikli-el-aletleri-1",
        "image": "/images/bosch-gsb-13-re.png",
        "title": "Bosch GSB 13 RE Darbeli Matkap",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GSB%2013%20RE%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-2",
        "image": "/images/img-2026-12-19-154138.png",
        "title": "Bosch GSB 16 RE Darbeli Matkap",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GSB%2016%20RE%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-3",
        "image": "/images/img-2026-12-19-154223.png",
        "title": "Bosch GWS 24-230 Büyük Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%2024-230%20B%C3%BCy%C3%BCk%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-4",
        "image": "/images/img-2026-12-19-154255.png",
        "title": "Bosch GWS 9-115 Avuç Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%209-115%20Avu%C3%A7%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-5",
        "image": "/images/img-2026-12-19-154322.png",
        "title": "Bosch GWS 750 Avuç Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%20750%20Avu%C3%A7%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-6",
        "image": "/images/img-2026-12-19-154357.png",
        "title": "SGS Plus Darbeli Matkap",
        "brand": "SGS",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20SGS%20Plus%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-7",
        "image": "/images/img-2026-12-19-160016.png",
        "title": "Bosch GBH 2-26 DRE Kırıcı Delici",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GBH%202-26%20DRE%20K%C4%B1r%C4%B1c%C4%B1%20Delici%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "İnşaat, tadilat ve montaj işlerinde dayanıklı Bosch ve SGS darbeli matkap, kırıcı delici, avuç taşlama ve büyük taşlama makineleri."
  },
  {
    "id": "elektrik-malzemeleri",
    "title": "Elektrik Malzemeleri",
    "coverImage": "/images/img-2026-12-18-122525.png",
    "coverImageWebp": "/images/cover-elektrik-malzemeleri.webp",
    "coverImageAlt": "Viko priz ve sigorta, Cata LED ampul ve Far topraklı fiş çeşitleri - Keskinler Yapı Malzemeleri",
    "brands": [
      "Viko",
      "Far",
      "Cata"
    ],
    "products": [
      {
        "id": "elektrik-malzemeleri-1",
        "image": "/images/img-2026-12-18-121543.png",
        "title": "Viko Topraklı Priz",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Toprakl%C4%B1%20Priz%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-2",
        "image": "/images/img-2026-12-18-121645.png",
        "title": "Viko IP54 Nemliyer Topraklı Priz",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20IP54%20Nemliyer%20Toprakl%C4%B1%20Priz%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-3",
        "image": "/images/img-2026-12-18-121723.png",
        "title": "Topraklı Erkek Fiş",
        "brand": "Far",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Toprakl%C4%B1%20Erkek%20Fi%C5%9F%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-4",
        "image": "/images/img-2026-12-18-121826.png",
        "title": "Viko Topraklı Dişi Fiş",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Toprakl%C4%B1%20Di%C5%9Fi%20Fi%C5%9F%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-5",
        "image": "/images/img-2026-12-18-121944.png",
        "title": "Cata CT-4242 45W LED Ampul (Beyaz)",
        "brand": "Cata",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Cata%20CT-4242%2045W%20LED%20Ampul%20(Beyaz)%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-6",
        "image": "/images/img-2026-12-18-122038.png",
        "title": "Viko Otomatik Sigorta",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Otomatik%20Sigorta%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-7",
        "image": "/images/img-2026-12-18-122113.png",
        "title": "Viko Tekli Sıva Üstü Sigorta Kutusu",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Tekli%20S%C4%B1va%20%C3%9Cst%C3%BC%20Sigorta%20Kutusu%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Ev, iş yeri ve şantiye tesisatları için Viko topraklı ve IP54 nemliyer priz, otomatik sigorta, sigorta kutusu, Cata LED ampul ve topraklı fiş çeşitleri."
  },
  {
    "id": "yapistirici-kimyasallar",
    "title": "Yapıştırıcı & Kimyasallar",
    "coverImage": "/images/img-2026-12-19-142941.png",
    "coverImageWebp": "/images/cover-yapistirici-kimyasallar.webp",
    "coverImageAlt": "Dayson, Soudal, Bostik, Akfix, Daystar, Tomax ve NP1 mastik, silikon ve kimyasal dübel ürünleri",
    "brands": [
      "Dayson",
      "Daystar",
      "Soudal",
      "Tomax",
      "Bostik",
      "Akfix",
      "NP1"
    ],
    "products": [
      {
        "id": "yapistirici-kimyasallar-1",
        "image": "/images/img-2026-12-19-142513.png",
        "title": "Dayson Extra Profesyonel PU Sealant",
        "brand": "Dayson",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Dayson%20Extra%20Profesyonel%20PU%20Sealant%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-2",
        "image": "/images/img-2026-12-19-142558.png",
        "title": "Soudal Silicone U Sanitary Silikon",
        "brand": "Soudal",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Soudal%20Silicone%20U%20Sanitary%20Silikon%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-3",
        "image": "/images/img-2026-12-19-142633.png",
        "title": "Soudal Acryrub Boyanabilir Akrilik Mastik",
        "brand": "Soudal",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Soudal%20Acryrub%20Boyanabilir%20Akrilik%20Mastik%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-4",
        "image": "/images/img-2026-12-19-142702.png",
        "title": "NP1 Elastic MS İnşaat Mastiği",
        "brand": "NP1",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20NP1%20Elastic%20MS%20%C4%B0n%C5%9Faat%20Masti%C4%9Fi%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-5",
        "image": "/images/img-2026-12-19-151643.png",
        "title": "Bostik Çekobond 007 High Tack Yapıştırıcı",
        "brand": "Bostik",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bostik%20%C3%87ekobond%20007%20High%20Tack%20Yap%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-6",
        "image": "/images/img-2026-12-19-151919.png",
        "title": "Daystar Genel Amaçlı Köpük 600 gr",
        "brand": "Daystar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Daystar%20Genel%20Ama%C3%A7l%C4%B1%20K%C3%B6p%C3%BCk%20600%20gr%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-7",
        "image": "/images/img-2026-12-19-151954.png",
        "title": "Akfix 705 Hızlı Yapıştırıcı (MDF Kit)",
        "brand": "Akfix",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Akfix%20705%20H%C4%B1zl%C4%B1%20Yap%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1%20(MDF%20Kit)%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-8",
        "image": "/images/img-2026-12-19-153756.png",
        "title": "Tomax TMX-1311 Kimyasal Dübel",
        "brand": "Tomax",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Tomax%20TMX-1311%20Kimyasal%20D%C3%BCbel%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Yalıtım, derz dolgu ve montaj için mastik, sanitary silikon, poliüretan köpük, high tack ve MDF hızlı yapıştırıcı ile kimyasal dübel çeşitleri."
  }
];

export const BRAND_DETAILS: BrandDetail[] = [
  {
    name: "İzeltaş",
    category: "El Aletleri",
    summary: "Kombine ve iki ağız anahtarlar, ergonomik tornavidalar, penseler, kurbağacık, kontrol kalemi ve kerpetenler."
  },
  {
    name: "Knipex",
    category: "El Aletleri",
    summary: "Hassas işçilik ve uzun ömürlü kullanım sunan Alman üretimi betoncu kerpeteni."
  },
  {
    name: "MGA",
    category: "El Aletleri",
    summary: "Somun ve cıvata sıkma işlerine yönelik 7 mm – 12 mm arası lokmalı tornavida seçenekleri."
  },
  {
    name: "Yakar",
    category: "El Aletleri",
    summary: "Şantiye ve demir bağlama işlerinde tercih edilen dayanıklı betoncu kerpeteni."
  },
  {
    name: "Meşem",
    category: "El Aletleri",
    summary: "Tesisat ve montaj uygulamalarında pratik kesim sağlayan boru kesme makası."
  },
  {
    name: "ThreeStar",
    category: "El Aletleri",
    summary: "Farklı ölçü seçenekleriyle günlük bakım ve tamirat için düz ve yıldız tornavidalar."
  },
  {
    name: "Bosch",
    category: "Elektrikli El Aletleri",
    summary: "GSB darbeli matkap, GBH kırıcı delici ve GWS avuç taşlama ile büyük taşlama makineleri."
  },
  {
    name: "SGS",
    category: "Elektrikli El Aletleri",
    summary: "Atölye ve tadilat işleri için uygun fiyatlı SGS Plus darbeli matkap çözümü."
  },
  {
    name: "Viko",
    category: "Elektrik Malzemeleri",
    summary: "Topraklı ve IP54 nemliyer prizler, dişi fiş, otomatik sigorta ve sıva üstü sigorta kutuları."
  },
  {
    name: "Far",
    category: "Elektrik Malzemeleri",
    summary: "Güvenli elektrik bağlantısı için dayanıklı topraklı erkek fiş."
  },
  {
    name: "Cata",
    category: "Elektrik Malzemeleri",
    summary: "İç mekan ve geniş alan aydınlatmaları için yüksek güçlü 45W beyaz LED ampul."
  },
  {
    name: "Dayson",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Yüksek yapışma ve esneklik sağlayan ekstra profesyonel poliüretan sızdırmazlık mastiği."
  },
  {
    name: "Soudal",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Islak hacimler için sanitary silikon ve boyanabilir Acryrub akrilik mastik."
  },
  {
    name: "NP1",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "İç ve dış cephe derzlerinde esnek dolgu sağlayan Elastic MS inşaat mastiği."
  },
  {
    name: "Bostik",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Ağır ve hızlı montaj uygulamaları için Çekobond 007 High Tack yapıştırıcı."
  },
  {
    name: "Daystar",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Kapı, pencere ve boşluk yalıtımında kullanılan 600 gr genel amaçlı poliüretan köpük."
  },
  {
    name: "Akfix",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Ahşap, MDF ve hızlı tamirat işleri için 705 hızlı yapıştırıcı (MDF kit)."
  },
  {
    name: "Tomax",
    category: "Yapıştırıcı & Kimyasallar",
    summary: "Beton ve tuğla yüzeylerde yüksek taşıma gücü sağlayan TMX-1311 kimyasal dübel."
  }
];

export function getProductImageAlt(product: ProductItem, categoryTitle: string): string {
  return `${product.title} - ${product.brand} ${categoryTitle} | Keskinler Yapı Malzemeleri`;
}

export function normalizeTurkish(str: string): string {
  return (str || "")
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .replace(/Ş/g, "s")
    .replace(/ş/g, "s")
    .replace(/Ğ/g, "g")
    .replace(/ğ/g, "g")
    .replace(/Ü/g, "u")
    .replace(/ü/g, "u")
    .replace(/Ö/g, "o")
    .replace(/ö/g, "o")
    .replace(/Ç/g, "c")
    .replace(/ç/g, "c")
    .toLowerCase()
    .trim();
}

