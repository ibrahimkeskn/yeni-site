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
  brands: string[];
  products: ProductItem[];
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
  logoUrl: "/images/whatsapp-image-2026-12-16-at-16-57-50-353ed5.jpg",
  heroImageUrl: "/images/ekran-g-r-nt-s-2026-12-19-110903-7f1ea6.jpg",
  whyUsImageUrl: "/images/why_us_tools.jpg",
} as const;

export const CATEGORIES: ProductCategory[] = [
  {
    "id": "el-aletleri",
    "title": "El Aletleri",
    "coverImage": "/images/ekran-g-r-nt-s-2026-12-18-115944-7f63fc.jpg",
    "brands": [
      "İzeltaş",
      "MGA",
      "Knipex",
      "Yakar",
      "Mesem",
      "ThreeStar"
    ],
    "products": [
      {
        "id": "el-aletleri-1",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-094556-bb3837.jpg",
        "title": "İzeltaş Kombine Anahtar 8mm-30mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kombine%20Anahtar%208mm-30mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-2",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-092923-25cdfc.jpg",
        "title": "İzeltaş İki Ağız Anahtar 10-11 / 32-30mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20%C4%B0ki%20A%C4%9F%C4%B1z%20Anahtar%2010-11%20%2F%2032-30mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-3",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-095021-e2dd5f.jpg",
        "title": "İzeltaş Ergonomik Düz Uçlu Tornavida 6x100",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Ergonomik%20D%C3%BCz%20U%C3%A7lu%20Tornavida%206x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-4",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-095504-95533a.jpg",
        "title": "İzeltaş Ergonomik Düz Uçlu Tornavida 6x125",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Ergonomik%20D%C3%BCz%20U%C3%A7lu%20Tornavida%206x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-5",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-095620-c51ebc.jpg",
        "title": "İzeltaş Kurbağacık 10'",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kurba%C4%9Fac%C4%B1k%2010%27%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-6",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-095834-d398bd.jpg",
        "title": "İzeltaş Yıldız Uç Tornavida 6x150",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20Tornavida%206x150%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-7",
        "image": "/images/image-d398bd.jpg",
        "title": "İzeltaş Yıldız Uç Tornavida 6x100",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20Tornavida%206x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-8",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-100007-9933ea.jpg",
        "title": "İzeltaş Betoncu Kerpeteni",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Betoncu%20Kerpeteni%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-9",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-100348-febf3a.jpg",
        "title": "İzeltaş Kombine Pense 180mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kombine%20Pense%20180mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-10",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-100845-fd8a7d.jpg",
        "title": "İzeltaş Kargaburun",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kargaburun%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-11",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-101003-6b08f4.jpg",
        "title": "İzeltaş Yan Keski 160mm",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Yan%20Keski%20160mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-12",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-101111-73f031.jpg",
        "title": "İzeltaş Kurbağacık 8'",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kurba%C4%9Fac%C4%B1k%208%27%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-13",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-101154-4c8667.jpg",
        "title": "İzeltaş Kontrol Kalemi Düz Uç",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kontrol%20Kalemi%20D%C3%BCz%20U%C3%A7%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-14",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-101234-892b85.jpg",
        "title": "İzeltaş Kontrol Kalem Yıldız Uç",
        "brand": "İzeltaş",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20%C4%B0zelta%C5%9F%20Kontrol%20Kalem%20Y%C4%B1ld%C4%B1z%20U%C3%A7%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-15",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102324-78a076.jpg",
        "title": "Knipex Betoncu Kerpeten",
        "brand": "Knipex",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Knipex%20Betoncu%20Kerpeten%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-16",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102436-3fbb99.jpg",
        "title": "Yakar Betoncu Kerpeten",
        "brand": "Yakar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Yakar%20Betoncu%20Kerpeten%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-17",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102824-296f91.jpg",
        "title": "MGA Lokmalı Tornavida 7mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%207mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-18",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102824-296f91.jpg",
        "title": "MGA Lokmalı Tornavida 9mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%209mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-19",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102824-296f91.jpg",
        "title": "MGA Lokmalı Tornavida 11mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%2011mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-20",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-102824-296f91.jpg",
        "title": "MGA Lokmalı Tornavida 12mm",
        "brand": "MGA",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20MGA%20Lokmal%C4%B1%20Tornavida%2012mm%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-21",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Düz Tornavida 5x100",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%205x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-22",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Düz Tornavida 3x80",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%203x80%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-23",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Düz Tornavida 4x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20D%C3%BCz%20Tornavida%204x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-24",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Yıldız Tornavida 3x80",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%203x80%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-25",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Yıldız Tornavida 3x100",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%203x100%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-26",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Yıldız Tornavida 4x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%204x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-27",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg",
        "title": "ThreeStar Yıldız Tornavida 5x125",
        "brand": "ThreeStar",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20ThreeStar%20Y%C4%B1ld%C4%B1z%20Tornavida%205x125%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "el-aletleri-28",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-105345-021d17.jpg",
        "title": "Meşem Boru Kesme Makası",
        "brand": "Meşem",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Me%C5%9Fem%20Boru%20Kesme%20Makas%C4%B1%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "İzeltaş, Knipex, MGA, Yakar, Meşem ve ThreeStar profesyonel el aletleri."
  },
  {
    "id": "elektrikli-el-aletleri",
    "title": "Elektrikli El Aletleri",
    "coverImage": "/images/ekran-g-r-nt-s-2026-12-18-121041-1d80d6.jpg",
    "brands": [
      "Bosch",
      "SGS"
    ],
    "products": [
      {
        "id": "elektrikli-el-aletleri-1",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154104-706b4a.jpg",
        "title": "Bosch GSB 13 RE Darbeli Matkap",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GSB%2013%20RE%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-2",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154138-62e238.jpg",
        "title": "Bosch GSB 16 RE Darbeli Matkap",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GSB%2016%20RE%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-3",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154223-ed2409.jpg",
        "title": "Bosch GWS 24-230 Büyük Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%2024-230%20B%C3%BCy%C3%BCk%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-4",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154255-de2057.jpg",
        "title": "Bosch GWS 9-115 Avuç Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%209-115%20Avu%C3%A7%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-5",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154322-b26530.jpg",
        "title": "Bosch GWS 750 Avuç Taşlama",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GWS%20750%20Avu%C3%A7%20Ta%C5%9Flama%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-6",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-154357-0324b0.jpg",
        "title": "SGS Plus Darbeli Matkap",
        "brand": "SGS",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20SGS%20Plus%20Darbeli%20Matkap%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrikli-el-aletleri-7",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-160016-b12e45.jpg",
        "title": "Bosch GBH 2-26 DRE Kırıcı Delici",
        "brand": "Bosch",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bosch%20GBH%202-26%20DRE%20K%C4%B1r%C4%B1c%C4%B1%20Delici%20hakk%C4%B1nda%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Bosch ve SGS darbeli matkap, kırıcı delici ve avuç taşlama makineleri."
  },
  {
    "id": "elektrik-malzemeleri",
    "title": "Elektrik Malzemeleri",
    "coverImage": "/images/ekran-g-r-nt-s-2026-12-18-122525-19f577.jpg",
    "brands": [
      "Viko",
      "Far",
      "Cata"
    ],
    "products": [
      {
        "id": "elektrik-malzemeleri-1",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-121543-082eb5.jpg",
        "title": "Viko Carmen Topraklı Priz",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Carmen%20Toprakl%C4%B1%20Priz%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-2",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-121645-ec585c.jpg",
        "title": "Viko Carmen Komütatör Anahtar",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Carmen%20Kom%C3%BCtat%C3%B6r%20Anahtar%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-3",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-121723-8af050.jpg",
        "title": "Viko Tekli Sigorta Kutusu",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Tekli%20Sigorta%20Kutusu%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-4",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-121826-ed191d.jpg",
        "title": "Viko Otomat 25A C25",
        "brand": "Viko",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Viko%20Otomat%2025A%20C25%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-5",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-121944-6bfa2c.jpg",
        "title": "Cata 9W Led Ampul",
        "brand": "Cata",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Cata%209W%20Led%20Ampul%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-6",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-122038-01c971.jpg",
        "title": "Far Erkek Fiş",
        "brand": "Far",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Far%20Erkek%20Fi%C5%9F%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "elektrik-malzemeleri-7",
        "image": "/images/ekran-g-r-nt-s-2026-12-18-122113-6977a3.jpg",
        "title": "Far Trifaze Erkek Fiş 32A",
        "brand": "Far",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Far%20Trifaze%20Erkek%20Fi%C5%9F%2032A%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Viko anahtar ve prizler, Cata LED aydınlatma ve Far sanayi tipi fişler."
  },
  {
    "id": "yapistirici-kimyasallar",
    "title": "Yapıştırıcı & Kimyasallar",
    "coverImage": "/images/ekran-g-r-nt-s-2026-12-19-142941-d24391.jpg",
    "brands": [
      "Dayson",
      "Soudal",
      "Tomax",
      "Bostik",
      "Akfix",
      "NP1"
    ],
    "products": [
      {
        "id": "yapistirici-kimyasallar-1",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-142513-430f13.jpg",
        "title": "Dayson Extra PU Sealant",
        "brand": "Dayson",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Dayson%20Extra%20PU%20Sealant%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-2",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-142558-b5746d.jpg",
        "title": "Soudal Silicone U Sanitary",
        "brand": "Soudal",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Soudal%20Silicone%20U%20Sanitary%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-3",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-142633-0317c9.jpg",
        "title": "Soudal Acryrub Akrilik Mastik",
        "brand": "Soudal",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Soudal%20Acryrub%20Akrilik%20Mastik%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-4",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-142702-c360f1.jpg",
        "title": "NP1 Elastic Poliüretan Mastik",
        "brand": "NP1",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20NP1%20Elastic%20Poli%C3%BCretan%20Mastik%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-5",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-151643-8db721.jpg",
        "title": "Bostik Çekobond 007 High Tack",
        "brand": "Bostik",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Bostik%20%C3%87ekobond%20007%20High%20Tack%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-6",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-151919-965210.jpg",
        "title": "Daystar Genel Amaçlı Köpük",
        "brand": "Dayson",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Daystar%20Genel%20Ama%C3%A7l%C4%B1%20K%C3%B6p%C3%BCk%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-7",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-151954-4151ee.jpg",
        "title": "Akfix 705 Hızlı Yapıştırıcı",
        "brand": "Akfix",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Akfix%20705%20H%C4%B1zl%C4%B1%20Yap%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      },
      {
        "id": "yapistirici-kimyasallar-8",
        "image": "/images/ekran-g-r-nt-s-2026-12-19-153756-e6426f.jpg",
        "title": "Tomax TMX-1311 Kimyasal Dübel",
        "brand": "Tomax",
        "whatsappUrl": "https://wa.me/905445305453?text=Merhaba%2C%20Tomax%20TMX-1311%20Kimyasal%20D%C3%BCbel%20i%C3%A7in%20fiyat%20alabilir%20miyim%3F"
      }
    ],
    "description": "Dayson, Soudal, Bostik, Akfix, Tomax ve NP1 mastik, silikon ve kimyasal dübel."
  }
];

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

export const PREVIEW_IMAGE_FALLBACKS: Record<string, string> = {
  "/images/whatsapp-image-2026-12-16-at-16-57-50-353ed5.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDornxrCRa5C96mhvCU566QpqYuT-eh1fUSQP_nDeVRqOhwe0F_aNmZibs-zua1K01hQ0MlrENc4Wf9zf2NoSdlI5BW2tMnydj2TruB-oLp1ZEEDWGtrSMFGlAIu4fFCwKgAxKHm5haP5CDNEUzX7xQjjXAylmEdlTy7j4mpe6kh9ezdk4EGs-t74lj3rNKVavEYqwPYG9ga34TK_r-AuI-EAsGcvch7o2rbpA-HTksvOtixA0Zs56ELtB0n_TiyjIRib3vrEHgLvfzQumf3SET_q7csWGH7D0",
  "/images/ekran-g-r-nt-s-2026-12-19-110903-7f1ea6.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDaJ4RLYyy9gsdix5L1eTciJqPNDkqhEbQ4cNHdlbNeO8LhBTSdYt0UBffv0miMnrdUeMUPYs7CcDrf7AfbC6fNnj8j4TVuWbdY2tnRGdnYMJN0bij5JcPn7mMgSoBAmV3HOJ1QeFXXAHreRDhu1oY90h33sX5d3QPitmZxiL0UDdyxFZsGiQdsm3OrAb38RYpFzWyNWeHHllOZs3EnckkytEeggigr_Btwc3zk3bnOR35JWQNTezysoFYoOimV-qdHR-S-neDufdIFw8QO6BZP5edy",
  "/images/ekran-g-r-nt-s-2026-12-18-115944-7f63fc.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDpC4ZznX4v5Gae5ujdoBCHGIF7BxSfBcie6GOkBQOejSUrcYPxOCcuvU7hcF2Cll_TQLDJnM0y_i8yZf8414vokqq2v5YBrbB_qMnaJEXg_OzUdujrzL9A2PpvLP26GuawWgGnsg6m76MQBw5a90gzL4nsadSzAS8I7e4tbM2M4E1hgZpNYWx92uoupWNm0M2Q7B2lJBFywIyOz9TDYl5tr0eEC_Rhaz4LXtt6O9mxoqKgpZvk7PiDq6Ix8bHnt-64CWVURPlxN1bo6H-HhmXCsFY",
  "/images/ekran-g-r-nt-s-2026-12-18-121041-1d80d6.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBAufBs5-OneQmSREH9ZEMxYhYBq8qT1SBdtrmYFS_yqYYZlQkGnCH5gYc8aHI1wzRgQz6qrUuoVnVtaCcV0pxnXRFgAHH_W9ovt6HKxlxKJHeetYi8KL9QjO7Bxrf9Nfz0SEPGfXzYzWdxjCVmOVZnRdOSjHUuQ0g1nkRzYGj-ZNOGXzsoVPUcBu9X6sPN9N9Xw344noWZmlLKYzh8V9D96aJftLijgh-rUHdFRyWkDXuEn2-3jgsk2nih-oWRnjPVxR14Wpe5KUNBoIHQ9_7WA34M",
  "/images/ekran-g-r-nt-s-2026-12-18-122525-19f577.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDHqIKcC1R1Lz_5eZHEF59DgU-aqNXdMTq4tOH6SgnoiZghJYkfIrQaggXM3q88B8BGgrpiEDI4tF0RW-nPvdMhWLylp3E9AEcoD_dbWBimhdOrclfn8U4JfBBV5b05tPICGvTGhtDcGAk7iMtJHS1bcWTB6Rv8eNvNtyHd42VaJGnXxaTaXhlzOTozA1JEqmFbSr9Dmx0Yntej8TjZXXcC4RZxUeG4fEuXCZemgbxhDunlBufc4CDeNGK9jwYkKZJZ0qol7eHXSTGgPGbOpsYd380",
  "/images/ekran-g-r-nt-s-2026-12-19-142941-d24391.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBXJ03C6sUOPdFAi2w3-ehF-Ty1LxznFRP96Ab3rHPV8Dy-_Das4ypGvv-wLaEM1EgUxTU-fs-oYoQ2IRe4LacChhWKAX33_ZuWMIvN24z_zYaSwhFaf4Hsq_j4sFQ5i6CMf1O5wZuPflzft4f3m_cmCd35sC9uSaqDas8WN-ot8EJgwUyxCSwm5QBDojztpYUggdkk8ptsiIRPo1d5XFjDi7PNcsq6_CMpCaSJqvUnqhvaH70wRX9gU9tdtXaxvzxIoQspeKIWOSueMdl9-69vLv4",
  "/images/why_us_tools.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCj4yMif7mxRoTZZOTlDcX3GzMgr_08KrOH7zhINBUP9FWhrBlsM5rs4lGGeDDqNLywR3Gdesow2fttXKxZPpnvK4AVQDGJbcpmrU9B3sLOuuIpDUdUoy77LFT-SpnFKgUy48Xzm4taMQF1fnzU7tSJC-Vb8uJIMwV-puw68qoy3DSghZa5m-Xp0c_00NDoZ86fGN-mYgVNJxe4Nz6jxpsMeOLZ7DUU1Uyb5Om9ayg4Y5IkS8fXJg",
  "/images/ekran-g-r-nt-s-2026-12-18-094556-bb3837.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrACNKD_mV2FThGEaDbcsYiGwdjFWzWAyl8TnT3oLQkQjQ2OCN_WvK4OtUrQWwPxEByfzYaH18JrLnCSuYqizYG4Kj3ID8zokYNIPVcwSIpJMrPAQ0Ap42bIEpgPfW0kYFLuceQq9-JqBCGbv3ixIFax0bX9ne7J_RjszHqVHqVga7ZtnNRqCdDA638oNohoro98sUAOkJFiQVl1EryI_3xmVeaSFh_SQIEkf-i4PZxVmAWwJ8cWcrtz-ImDZDR0FV3KMA6k96YryI1f7j4Ourp3ZZ4c",
  "/images/ekran-g-r-nt-s-2026-12-18-092923-25cdfc.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBqNsM3yB1psN_jKs5k70Gzb4rA20o8-Da-UOs5gZ-isU4y8tyc2i07vnlNJ9CRWXkEX4eD2axBZCD0JSv7Q6-3MMBilRWtK0HjuQgRltJGoequlCRy1suuDKmge3xOVUT0TuOEd3iRKaS1B0VNUqtRspI8azjHo5pKwD45qQmYuoYC9mlnQf4fC00XsckQKd4S_pdeOPF1jzQi7rKEDfCwN5yZeEnayHgnbJc4PbCoTWqASVdWyhWqr8jS0_2twXGoOG6f1nbXKsb1AQsH4q5U97MW",
  "/images/ekran-g-r-nt-s-2026-12-18-095021-e2dd5f.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrB3cymB4xCEjyRGlDDI2hlTn1ZzcNIXkkPgTAM6Ax0E1l62fWm8mwcx4VoMrDnEIIDGz5OVovjdArzrwTxI3iuF3cYQTw2h_5Rwt98oQ5SAKtoNg9AkF66SB6Tlstkx4V2aLziOq0sgOOB9b9gAwOA8MIByxFpK27ltdqz4TbOr3uhpNUtNII9aK8nPf_262o8L5RJmGBbU__GI1j1bcj7Rw0VueWs1ZFIX4TAjO0x-2B7p_8NMC3l7fCduBj69pPavQXOpHiENAPN9QyzUKvnjB4Q",
  "/images/ekran-g-r-nt-s-2026-12-18-095504-95533a.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBRQrMGLWBhG5fMbaVw4iOIexUsztC_dZLU-KWmz87MaNxAsus_8lLYzQpRqzyzwqXAUbA3P2cQsyiewahs6D7Z_w2f6l-8fLID3OkcVSJI7Jwpy80WRP3WJSz821BhkPzEH-YwHcJMu6W8OFE1sx3t2Y58Pe6VUTokZ_76NJHwTgvsR6cDO0RgbBd1UiI97U_n88ymM7W5zUFs5Mie82SaIrSJ9HONBfWtO7aZmK39iq-Qc8rFo2vLpoEeW9Ijr83kzeCEjblocUJluOq2XPk74_Da",
  "/images/ekran-g-r-nt-s-2026-12-18-095620-c51ebc.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrD-i55893bGQawInrqor4qe35WPaml408kTQDlOEBlqULkFOPOPn5RpY0nfkqlseXXmoD3SWx59vCGs_0e4Fm6p6JCm9QqkhNv8BB4Y07P2vqHXZSzO0nPPGNhf6z0pBNZcJI7m5q0ZBMQwk_BR-929sxsU5n_30IH7NjLfEURfNsyQTo9l3pzDk0_e_byg5xVh6P6qM1vGQ_o_xo764Lm-En4iHSFncyWXQnjVp4e89fgW5yEDTgiXQA-BLbxtrpHAUTvsRSC332PW_4cBxMW2rcXV",
  "/images/ekran-g-r-nt-s-2026-12-18-095834-d398bd.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBvw_TcA0jd498e2PYXuUPy7Yzd68GWw6xBXamiHwU6xq5JiQfsz69i3RjKF6tOpNajjLWoC0g_faEd8O1U37KoAmM0lAeyiOXUlQhYeSVUQeIq3i_SKLyN3BgSY5RrSpFgXDKhNXTsaNMQ1tZFePZFefOgMlOXTL8yvSHzR5CHym1CB0Kt7ZbJXG8LoOXxmOcFB1nXSUdzOs_8mDghYNbR0sXcp2b08R_yrYcJM_vwyiVGP7IDXBf2F0oVeCSsT7siispiBqr5A1uJCCj7XOef7Agp",
  "/images/image-d398bd.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrAacYUAqcG5Qzsh0B3j5w2QNaJ_fMXKhIKzmvKlhjmsEFwyAdBL76xGH_4em_d8VvbIVsoDBvNeYJ6wJhdzP9SpRM2zDIA9E_l0liBwxA85_bAcHgXGB9QcaqF59Uw_b2t09GnfVIY1mJMCqX-EtrOlAf8z4ggp5UgiiMCuwIygR8dWaTFMhtFMSc7hT1YSW-CKe0R_Nyvwu56e7z9MTZIwm9aOpzqC8RwYmZWagvcq0dz8RWZ7IA",
  "/images/ekran-g-r-nt-s-2026-12-18-100007-9933ea.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDC1EEaaVhkI2Wv1QvqMEyDzDi4XB3OzEi4vKGxV_Z6mPnQeNeaq5jUQF7hr79OsI3W3ZfQB6gZR3xqUee0SBEYl4Ivy_vRxyIoKs0iL4VcO1zmq__QeJfZ0rdGYaRfwm0tshwIZnAGIgC0ksBebuRmx6odbQGEmbQ6mzsM1JJ1Pr7U-nWtvDMoKQTEy_5jXkUXi8lQSx4KXLQjFPqZGMS2A7UoEfEL2udAHBy3feraHpsXgzuMBD6ZrIcT0Zcepa4vkDdrfWqJZ3i3cPRfwd9-75bd",
  "/images/ekran-g-r-nt-s-2026-12-18-100348-febf3a.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBBDZfHTE536c368KoJMBHWLGY6ufuj6igieUytDnqlT0ytvMx2eR2H_Khf3oBAgOzF_tK9FObVKDSpTyZCEEA9zr8zf2zCF_s352SK0UtrJ6rRZ_82_4z-bXa1P8p0OGDZG7Cns-XgMY7bVpNCSufNP_2RlaNrevtT12Q3rmwUgwT7I9EuXLRXPIg6V7Qifa4OObJJX5v6Cyel2JIHGi3CfxJrc2YBRtpbZF5HrO2_yWIQqxJMB9uFLzzIGVWKrGADVCDUzZ5LzPdsnCOVtyXra2KI",
  "/images/ekran-g-r-nt-s-2026-12-18-100845-fd8a7d.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrAO8sJPuuoJNh44Q44-9Gh2OaNKLPP52JcKfVZ9kVo_3gqaFsyUaHq-aG0arGtgqzdt141jhSjGasAi42jVbbxEqk-5-vp50SHKpbx78lm_aoQ_pN-IVk9toWNTK4kpKjRoZmMiBf7nUb3T6W0qJo1zrKvRd_bPN8KBMgwlpYWZ8P9BwHccaR5uu-Mcf09p734K2agzKI-RmlXOqOsznKWvyRB58EGdkaB2WM99crY5TaaUHPekGOcXpxS87ECovRLmCmzpgpv4TLxeqKceCLc9e4c",
  "/images/ekran-g-r-nt-s-2026-12-18-101003-6b08f4.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCwu7Fj1L5xDk73yjvUq1X0DZ-iztkCaQpLG_Tio9Yrhr-vpGgZufSXfvFxdAl6xljWNTAw2K_LbTEj9Su-PuB4Cwaa_XDp6ZaVcq-BT22lHusxmeTZ3CAJNtRpufcGVAnUhXdLRCO2s1GSqV8dqMLd17ODxa4UnfwD0gwDT5rSJy-pi4D5nPxA3WIQHAema167vPa0n_TAdNOc1JxSWiGnTGDgko2Sqen-btPljubUrcy7MDTkGXxCxa3VSf1ra_5gXqRcYY8D9CjCTzBuJZQOP9BE",
  "/images/ekran-g-r-nt-s-2026-12-18-101111-73f031.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrC5z2uWxTxUFlXGJOk43IpxKmLnm8NIp50sRHRVv2RAylcgankxCOF80XbGT9scQTSV3_dnNSfyU6szDWQuxWXnYZK9LPutVG7QgwtZB6aBYZ20rfOrssTcK2A8eeA7mM08i1YzkXYGGPhpEvgl6v4Pkjmhbkk1xmBxndlN_4GDuNqnagAwCuXuvMcB_qU8-9XEDG6LPxUhDkmL7oTMZpo1mb-eo63iBpXWNWLezq7Dvi57MUJXBiGI1G4EZ-w4d04gvFAa3-sOB5WH_Q3UTtPoNSE",
  "/images/ekran-g-r-nt-s-2026-12-18-101154-4c8667.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCzZ9ebfIOxrYANMvKqrCxW73B2aTbssaUOjOv7dtQfgQItllARcnWGtnnFlRchs6WqP-uXlFPeLunDfJnZ_rVQVXKs512u5UMqd6CeJnKETosKzaToU6VV4brnoIOL5mDdFcH-_5Pr4-9NsvBWnlq0BgDmGlmszNicdiCM_XKnG6UWBXvwN5MBZ_S_Cf2v-mt2IpNm6cWlQ6mB1OCT1N0dSHZxkCNarE-kA7plrkiEM-rF4u4b75qkGyUudr4omyf-09ya287c-D9lvEjICieTo2O5",
  "/images/ekran-g-r-nt-s-2026-12-18-101234-892b85.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCvHk5WMRWRP9tyZQOZ7A2E6YzyHO-FEYa50gklGTfpjQjMxYmRnc1C6rG-RGu8FfhDuPzfcFGeI1Z7R2ks9pN-34a7FYC4BmsDTd65EGA6ZDsTrgp0m-FV1QK-gil76Qt8XlP7xJe8mYCH4T8-Wta9LZYSGnVDDEA-tXxd04UO5mntycN3KcorV5u6LqnVdDX1LL5cpjdB4poWa1wzARz_4EfFN684nh1Hrialw-jF-sDefuvCl1vPBMFGvkhRUJ2t-Ak27jfpM3SvSNLpuRd3Au8s",
  "/images/ekran-g-r-nt-s-2026-12-18-102324-78a076.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrD6qpXwYFxTASgsKh5FRv--iLpqFW0Tb9tyoGVvxUywE_L8yMMpG6JYb3Qyhg12xreXn0ZhHmMKwYxQp86nwj5UlqPm_M566Z3R_SRdWq_o6TgT05GCX6WR80ddJ8pJnPC_1w7sOvjrbi1eUtniO8g8OtZ487KKRbfD2tzWWq0BjN6KJsDbepELrH8nR5akVPDfCgIIfrOiqDw-KeqOoskpnYjmjWumaMidmGry2nKiUf4TvR0emBaMKdbdEu-wB1oplZwyViSLawhpNiZpfyTGZ2W9",
  "/images/ekran-g-r-nt-s-2026-12-18-102436-3fbb99.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCrdAMDOAh4xXFbwkeCbRmppX3KqPQxVvc3IHN7qdQzAXiCXaA8bcMOdXV2ybj9Y0asW5qjdD_2K7fPYKTWYKJ1ur-t8y_niPjLh3fLbSYTjiPvE-mdvOB7vAuUVi3oZV2xknRbY54GSYoJQsh5gqB898a7kRvUaKgLpj86wk3X26Ny_Ex0MyFvjR4BnNPz29H5olOqyBA3PesFWsBxzxjTm20NFPA3jaVS_civMowzr0_-aH25M6TxtRUCXLNPk0VEzPN5d2osLHX4DeidqTKzdKul",
  "/images/ekran-g-r-nt-s-2026-12-18-102824-296f91.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBQNehb_iF0Z21-O_Sl1j55l9o3NkyOUVhR-cpRtX22UoKkHUBM-UtmvDPUqV5MlLBA5nKjusR55vmATVCN5qYIlsDSAwVHFhTKdFYTY0xZSiliMeshDgDJWTeP8Up6cLhS-Wj6PjZ1k0RCANtG5f3Z5DKxek5Iu-pP-4x-QQTmuXR8I0bqXgn5YVTGmzl0olHJg5UifwYNLUmde9jaXfv6MfmoX0Y6HRju-FjsoVcOW2mgsjkzE7iX_esi2F5ClWFV4yOiZ4Da1Pgsl4AG1VADJnqf",
  "/images/ekran-g-r-nt-s-2026-12-18-103546-e385d1.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDrm9YNx8oLQinKTFZ5YCIpXBYqhMiHjIN8ExfPNGbGRHXztma0D8Fl0n32S8gSJpUxeFJg4heypcddPm8mUBTgUTDe0A2ikLNCjCZqVYCU2BEv6CdFDoRXB2TnfFAkurDdKla2BdzMqUQJTj_1diZCt8_lgJwEO5ze0Qv8PkVlWlWG1ag-jiC7Q1jo9NSoLazq8f3CLGNQL7lbaGbIMs2nmpKjnFb9Ppr_Xh0-4RnPLd6F3EH9DLTfaWAHiZQ2BVXxL1aFZ6SR0GiFhx4EADUOdxI",
  "/images/ekran-g-r-nt-s-2026-12-19-105345-021d17.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDKnQAW5shbzcAN1cwJO93uFB_NJonWqLSBHcx33JaJ58HFgNcS1lRj9eLuC7wdYFw_xGuoPij3I6o7eGOVKsj9k4t6R8bUgx-qvN7df02iuZFXmILWUjHZqjliflKX_gPonHQUhNu-41pGwJXcjTQVGUaFAO2pwFhTku0-qhwHx7JPQwmpPXrKIAsPqw8-D6e8c9ye2F8KbeuxJ-h2iIp_hkza_YgSjhZ1qh22GLbWi5gGXCrbauI85lXcAQ9t5Ey8AfKFqgvYnJ2-UeSvUA_QBSoS",
  "/images/ekran-g-r-nt-s-2026-12-19-154104-706b4a.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCYKkB2RBplaARsMmmGdWSLfuspNUeRGvhcYIdO4FFPdJWfevknWNBIwd8ktzqwp1Ue1qsEUeWK8L9kpNgxMUT3BwqSc66tg5HkGXmU9Nzjy9qsNvYq3OuGCjIJN1uOPaeD63Pd5SDIri4zUJZ8JurCSrzw6XA1lI5k0ArwCjcaXlYHjYIDAeUXJArR-fmACKaydt1fEGAAmcNfxpusLtxDRZxNjwZEcULXsYcKowrZx2GOl3CyvE8lmcGgJKx5I9Zu-gWHnrDstxGwHEMxN_nGs5Sm",
  "/images/ekran-g-r-nt-s-2026-12-19-154138-62e238.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDOjO1x035oOwpI5Cr4YPXRa8K9HtWXqApItf_Bg3lBuJ3FMsumnQRVMishLQUMK05pNNCyq0y1yu1DHkDh2Lh126YK2RBH1kyS5uyxwt49tvg7TZvnnwzwPLQe-09RYQyR2kD48Hgb79Sq4iyC7imWWjgzUWoHUnSygJNw4WPWaTs1dH8OgFitLtcgLwkOpKAj0zvxfN5c66zTw_Zr5TZxMwgiaqS27s8z2tJKNqyMDhkXa5HoImQZKRKLoHe9xFY2wgsU2iCnfst4SHuTasSPIcA",
  "/images/ekran-g-r-nt-s-2026-12-19-154223-ed2409.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCTbHfiWulMLSdx3S19f09qq4cPntgS8X4DXHd78eEb53qe2fxy8nAcWMsQFzcG3ytbFpiIxbZgxmq1e7vVYEvB1fpeBGZHoc5p5TXMiO3WEz5vZwVg10REJUXcfxuryNzlGVyjO-kWG2P-xAWyf85hIOHbrFkkOh3tD6MC7fRwmnj-q3iUWqYqyg-oEDcBs9jKq08COgdinnqmfYq1zs9t0X57GY-6cPkKE77JhNuh32WFzNzAo7QOGvc0dKof5pvEVZtSUhH7wpYQ2IS84KQHW88",
  "/images/ekran-g-r-nt-s-2026-12-19-154255-de2057.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBXp-u9SzYYGLAFX3SyMhz4XqmDC4blHoJLwLHrTow2vn2kN72iJb384zKzzI6Fg2xSHwz8OzDetZymnAF-Y1SEP7b3Cso6NPC9MTUO76xiti6EHWQCJMg7xSrO8leqvgl7GLUdHaj0W4HhtTlQFBnTMxgPZvsAo-mO6VjRS15GXatf1hHKfYvz88mGESqY_UT2t5TtaluGGgcAXODwhHXJIWe45z3LGNfDbilZxri_hVE9vYmhqRU9Y39syYa-qeLRs56NY68E7WlBKFhv5tQWJe1K",
  "/images/ekran-g-r-nt-s-2026-12-19-154322-b26530.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCx56zP9Re_RdMcoy-hA4LJCl8uiVUUL7Bvv0CWGvRM6U-GBHeassE35pVphS2c7daADK8WJhjgC5BdlEiWVUKtFz-YXxTJ1qJVO-J4IeffkeUsKZAgPrprM0mfvddJgjGR-I80KzlAMF9oH6aYMiV9rgjun0eP5RqvZcu_iojxsxlYoof1mG0mzkH3QRXD9v93TmCupxvj8p9rJj0VuDy_smCxy9kL23a7ZvRicbNolu-auSySTEXu5aJGSgTY5JzE7nWYaoYmlL5meSlNw5K74TNC",
  "/images/ekran-g-r-nt-s-2026-12-19-154357-0324b0.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrAfimCVJELD1mzMAQGIuXASQDjP-HzMjpiwOQPyDmBb1r5CoFuFYmRUkl_E9i2WBUCH4Q7VzVpU2i9XBj_flHd2SV8a0erBzvgUFFjLW8ODxiY6RtwbOtXiM-8o8jFLfTvpamwm8FdlBGuFNMBfB5qHvMQLuPnNBSM1rux9ld2Zw-yH-iluS4HaEU6p3FdS3486VlhKHqoiqqJj0cjNpQwQHglRXCZY73N4-1uBqfEZiKwRP44JeOZcxgWhsByXwP5nvF7Qlmi1rvSAt2eokOHzASRJ",
  "/images/ekran-g-r-nt-s-2026-12-19-160016-b12e45.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBZD-UA2rz0yprcz8Aa9pLH9okexwT4tv4Kwz0njyAS5CFPsIyBJ5cBZ8vZu8EOPtFT2rCTXEKYlGx_9TTRyGBTH_CB9o1x55Qn7YO6PB4ckMWMYb4g7RcHC9PO4Ik8CI2XeyFH5QEtfrymcBypxcr3Rwvlxwh7tbpgSvrV6mye2SeItAB5oU3y8p1aNn7tHui5KIw4I1OMMEJVLltf8k_xG3VQqfxQUdPf7QIK0RiIxEMZyuCxP3nz6WATbuKtYwDsa83O3Rs9zY6l2STpyq1E653o",
  "/images/ekran-g-r-nt-s-2026-12-18-121543-082eb5.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCnbc0_0wHybmDGk7J1ywNrcVGCSQe-u0JwbUX8GM_Dd1208AQ1bj-6ytExeXreGqrKdNHctXf5zF028LNx-uwo0dDP628MTlvuz22F-K1XZIA09RW7dGRpWxC6Oe9N2roH5yUi5SIbMVIrLeiwRMR5m8rwB5mUHBLQHgd1lkWbYuxRWRIG1BEit4bu62j70nzp3f669BCvDPkaf986ioPBcBjwGzdgdbbx_kzJeK8mb5jQH25NBCWNVMAlOnKQj6WDEHOsjYKYCdX-lkYr6vEH4Oai",
  "/images/ekran-g-r-nt-s-2026-12-18-121645-ec585c.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrC6Kb-4OO01Ffj5f6HP2m_ZhfggcWLhC51qcJuf2qbmu9CLmP3KHlS_MjdRv_zQt_AM5hJXJ6wOTkGSHzJNSmZdfHu-11XqRdDqaINkEbZWpPwdaqkK9_Nw_yF2-bZCHhGyyxdKSU-oQ8ctIJ9qhbui2xRnPBhsVNBiRJhtNfGRykyJRbq1neM2ansm9rWWlpbYYjbCRNTcfTLZkMNBmASHZ5y3ifUNVQrnQW1tiaB90dEZa6K26WDuRooTz0Sn2gvsa2kCoLj5uVOvWvJY6A26XCc",
  "/images/ekran-g-r-nt-s-2026-12-18-121723-8af050.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBo358olZw84cWpgnrv-5Y6CyD9-qD4cMHfJnXVTMSrSWOeaZrnHhVWvaXdnZ1E2wIdw-HE2gmRrIH7wLFaahujKR-d_98SrbFmaTBjoul3jOSWtDR9M3-tIlrBdzomZJxuzeNTQQra1xJSE3PLXiO-e1GfpX40q3gIiaNLZwUV3MnCwZxYj6pi-rTslhJnTjqnKiQD8uHTa25wmAfWu9HO7VI6YPx7sZ3BnHpZr242w47ZmUjviJ9jStKh_2IvdxD_tQ_IMVwjK7-FgUUqfkKPTeCp",
  "/images/ekran-g-r-nt-s-2026-12-18-121826-ed191d.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrC7BeRVLnD5HzTlWQIog7iUzIp5USkdaROSly4EcgJ88f18Tc9ykNCQdYB_VyX107F6mfpOCn0rkagX1IBSBRJaZwBhgLfSwsmqoPJQ3JsIvGK2j1Y9csZT49fZsWOjh9rj71z5zXOLYVd1-AcE0zeTrxipyjjDsCVCPB2Mf3hnlJ2lcFwYFbNUv3yDi8KwB8ZeeTDdb7nd-FyYcMJv9T5SVHji2KmTHYOf5wgA4MfjAlj0EjersG3PU9Zw99mGug8qMHatyxTcZiBHKm1hbGkk5XpJ",
  "/images/ekran-g-r-nt-s-2026-12-18-121944-6bfa2c.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrB_jQoCUg4S78MLzf0uGptqmuO-Bnm4ikAX8eidM_4Cc8NE6tIMxo4fk0Xo-8ndwvj_9uxTrFuyMvuRjrmp10fVVBJ3qHfXT_qeht8k4M-jBxqS2Yxx-FHyVtyTY950RYqvrUODKVa6ej27cDZ_l74cmlIKpd9QQDZqm48SVNgl94CItVwUuIuZlHPbw5U14mp0YMJd2xen40Y4jnoJHAe-Fu6L-mXTEIlVS3uYSmiOMmWjgh5HaBAzPfWbvN4Rge0d4EpzqS-SwPfxX2hWs9pPnSuB",
  "/images/ekran-g-r-nt-s-2026-12-18-122038-01c971.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCD7oX90fvZ2BHPWQON0Vgtbr14RWyXlGagx_CU0u3KzXhlV5TLG6omNt7vfWd9WF4qirnBq9N0WgChAxovIv3Q5GFi3jCmQYP9fsE4d_c2eu9-cyGdHRPXyw_QPUCMxOUXz96sEh0oLKCVv8MwKAYdXfzkDv05aajbijDFEYE8q_jwr3mfv4D_az_B4TUFk3_Ufz4RUsrix63qfte9lVxNlUhyf6O3npuc-lkFmUvWyKxsOOQe5CT5Wn5-tPvDPkx40V2vPbdmaoJJAV2GH7foscw",
  "/images/ekran-g-r-nt-s-2026-12-18-122113-6977a3.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBEHP7oLiM40xPGumiC4wvtr5QjeMhLVK9O930trWG0Q1FZB7zcNy4llXhguWCszHqRhc6U_ica_bZXOuV1gKQ-x0HCGs_EfllgkfuKeUsVQ04oEnvYpazFcXa2vOjisotCR2BrncY5O4MV39t3MVa2vYf3MlOXkIiNhiuCghhFRAeUhvV5bZlYBhxmbqnPn3cAE3kl--ry-SsQOK91K2VhDMe3RLEOnKIN8Do5epyjVfQ5hwnjd6sfSpJy_W0ue7SDE4aBrStyMPQrvwo5WBbBFknR",
  "/images/ekran-g-r-nt-s-2026-12-19-142513-430f13.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBe3RO9qdHV3cFUxk1WY7b-BNFTZFy5ybzVyjc4b4dqLEav6WgT238QNsrbVsPA-a_THfGAE_XpkPyUZrrutLoedIVLaVts_lf3WDpesimR9FGH9sBAe85lINmRwZPNlVk6nD33ilB5uxdxAgLlls192H_e7WXm3RZDczHC2Y3NmQpLF-u1EKnqJddK2gOxPwS4E-2ZnOKciedDBOn671PJteYP_4N0xa_6U9HWiIFPR2dporR_V3dO905KnWeLDnFDn5XXll1XE9-0nBgdGyokLHi5",
  "/images/ekran-g-r-nt-s-2026-12-19-142558-b5746d.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrAxjssW3N8RWUfJ0DmYGK_lM66snQRHDyo-mA9QR0tJAe-xhkh28txSSiqguAbFbA511f9nV2Lh9ksDSSpM7egmUJ1IAzBx-DN9q0AiNNgfdRp77fo5dtVKJpg_3esAC6EWABSezpo1hLWIoiiyNGRoAnF1pmc-AqsSUGMltYb6NRPWN_p-G8f7jRS_yrtHnosoHVmQPlsINUKGAQhi04i2b4eTpCuMNGmvhqPbVtYbrCFTYZiNBQ-bWjqsBHJfbhY5jKqp562DmcVrEISCOP03Vo6S",
  "/images/ekran-g-r-nt-s-2026-12-19-142633-0317c9.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrB1uFhfVH_RzsKy9cetyfN-EQvz_zLE2dS3C31eVcoaEcUxvVzWjoTBX_Jz3LJpLkllV8Cyyy6dxFpEhBxolJpLs-jjoOgnpxKX8s8XbyQsqXXZvzB1P86XrtcIty10e1dPBhimScT3Xgzf6oLvUpfgYZC1EKDAinQgz1r61k81pJkTHRqyY29cyWTsj_PRnmoWA8S0WpNrXWPtvwFQbSgCN2SwU7DUJvD3oP_orkwCvIfMzKLOAp65ZiByozDZCiJGyN4Dgw3lkDiRFvS88wET03Lf",
  "/images/ekran-g-r-nt-s-2026-12-19-142702-c360f1.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrCe_lBEqN4E6LKcl37WQTsdZE5n2Wm9dT6xVY2VluBK9IsMN_-WSwaS8A7uo7AkeME7tmO3CelWn5AeJsbrCTUXSTi2SNEi3iPa0pczMlvqttXhv4aee5j0asPLslUSRIJQCUdqEQ0aIGA4ozr9wBIscnacnmJZBKXBIE_p_tq8AdpTXMnuEcfpryADFYDqloBM2UWZwQgKWwRlWKPNYiWHCcLoIE3v6idCQbqZ7Y-xBP1CYLyoC27E1cmQcHf-y_wIp5Mo_FPv2uyRc3eMQyZ414pc",
  "/images/ekran-g-r-nt-s-2026-12-19-151643-8db721.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrDYnM8qbPcp0xKlkJSxKxpxN2V1o5SlHj9ZgeCI1AyYnDT2geBhAg5T2BoRBJRwULGTFmIMrgk7VXZNVO_1lzkcMmhCwCLwk_oeyh8bc3IvYoMIan-2W_GMKvRJ8G3Qggp-YsKWsfVhb6tmEEou7iS-WbQ63uobzgWXY8oEkbU3Vd6hErI-ox1FS6agimOiOPQn5SZ4Hkcp2JUvt3piMlF7DufFRklmBgieGPrNr1BYKT3dHbpNmB9qioTc9JcUu_npSBgOb2ag5hvbRCkY2Tw5ooV7",
  "/images/ekran-g-r-nt-s-2026-12-19-151919-965210.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrBF3QG2kIsAYp-iEqdQjkwad1pFNTABO9ttic9lEeQsAApH27hTmMJ0JIPPDLoZv3sZ0tvXGG7zcpftzUO85MSYWImoLKycewL4Ea77hKMyfZsWBaMcNGJKz7nQBFpVxCbmzlgHWFzLwLaVDDVryCmmgtp8fgfX934tocqQJ63zMbjpX06PJBU3E5ikLEIOhsHC-Dhm4jwPnnIkhx2hDk34p-2T2SyojEx4W_qhB1SKI-F_vxwJuExduhTmiGEo2wank1egoelcjqkBwKK8qiCeWnbS",
  "/images/ekran-g-r-nt-s-2026-12-19-151954-4151ee.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrB9IuvSg5wNHblvirIrym-IBbyHEhMjCWWF9M6vwIRJ64loIV8fNzSwDZOTu-0qWTXSBz0ap-Ere38Pr5qKo9tfgxEQ4b0BBOgSMlruIW7STCyiIbN-Fq1S2Wg1C4ad1-fOIDMc7Do9_b-KRhxcfT1lPNfxGsfzZiDj2bWq5spsLmsC6FvupB4xGhRFq1ipu_gXQMWOZIpYNJY9_PZa5Wjm9BRHbKSsKwpVx5YUfVkkw9AHebUxRO91hLjiFUzU2NK_V8hX9-c6ozH1Bt0rI0r2e3E",
  "/images/ekran-g-r-nt-s-2026-12-19-153756-e6426f.jpg": "https://lh3.googleusercontent.com/aida/ALJJyrAJxTFlodxNyDg7LXf6jMys8skbX-XlcCGOq1RyxJUnkDd1LP6tl4diAx3gHZjUCUjDS8VhQzTEtFkojeJ24bnfSOeb8wcFYMmRyUc9URdT9pEUbPc1grEDn8PNiTyM3wqXPqTw9F1iSuEHsxNw6uaHparcxmdyno5cQF-ZZTEyK_OB4J3W04L1YBZkzw72bG0V5x3KyxB6EKWPsaBhefp_d-y78umUf8NNbP3qcPRQfNjtzRkMGX3GJB24U7hM-KQWJchrFbqHFsvLbOu3fcSPrFk"
};
