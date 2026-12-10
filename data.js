/* ============================================================
   MENÜ VERİSİ
   ------------------------------------------------------------
   Bu dosyayı düzenleyerek ürün ekleyip çıkarabilir,
   fiyat ve fotoğraf ekleyebilirsiniz. Kodun geri kalanına
   (app.js, style.css) dokunmanız gerekmez.

   Alanlar:
   - price: boş bırakılırsa ("") fiyat gösterilmez.
             "620₺" gibi yazabilirsiniz.
   - image: boş bırakılırsa yerine şık bir yer tutucu gösterilir.
             Fotoğrafı /images klasörüne atıp
             image: "urun-adi.jpg" yazmanız yeterli.
             Bir internet linki de yazılabilir.
   - desc:  ürün açıklaması (opsiyonel).
   - tag:   fotoğrafın üstünde küçük bir rozet, örn. "Şefin Önerisi" (opsiyonel).
   - ingredients: detay ekranında listelenecek malzemeler (opsiyonel, dizi).
   ============================================================ */

const RESTAURANT = {
  name: "East White Steak House & Pub Bar",
  full: "Steak House & Pub Bar",
  logo: "logo.png",
  tagline: "Odun ateşinde pişen steak, sıcacık bir pub sofrası",
  note: "Fiyatlarımıza KDV dahildir. Alerjiniz varsa lütfen personelimize bildirin."
};

const MENU = [



  {
    id: "kahvalti",
    title: "Kahvaltılıklar",
    subtitle: "Güne taze ve lezzetli bir başlangıç.",
    icon: "egg",
    layout: "grid",
    heroImage: "serpme.png",
    items: [
     {
  name: "Serpme Kahvaltı",
  desc: "",
  price: "Kişi Başı 800 ₺",
  image: "serpme.png",
  ingredients: [
    "Reçeller",
    "Tahin-pekmez",
    "Süzne Bal-Kaymak",
    "Otlu peynir",
   "Taze Kaşar",
         "Özel Biber ve Mantar Dolgulu Peynir",
    "Gurme Topik Peynir",
    "Burgu Peynir",
    "Siyah Ve Yeşil Zeytin",
    "Macar Salam",
    "Dana Jambon",
    "Mevsim Yeşillikleri",
    "Söğüş Tabağı",
    "Gün Kurusu Kayısı",
    "Mevsim meyveleri",
    "Sebzeli Mücver",
    "Patates kızartması",
    "Pankek",
    "Paçanga Böreği",
    "Sigara böreği",
    "Sahanda Omlet",
    "Simit",
     "Poğaça",
    "Sınırsız Çay"
  ]
},
   

  {
    name: "Peynir Tabağı",
    desc: "",
    price: "250 ₺",
    image: "peynir-tabagi.png"
  },
        {
    name: "Zeytin Tabağı",
    desc: "",
    price: "150 ₺",
    image: "zeytin.png"
  },
        {
    name: "Bal,Kaymak",
    desc: "",
    price: "200 ₺",
    image: "balkaymak.png"
  },
      
        {
    name: "Kavurmalı Yumurta",
    desc: "Kavurma ve yumurta",
    price: "400 ₺",
    image: "kavurmali-yumurta.png"
  },
  {
    name: "Kıymalı Yumurta",
    desc: "Kıyma ve yumurta",
    price: "300 ₺",
    image: "kiymali-yumurta.png"
  },
  {
    name: "Göz Yumurta",
    desc: "Tereyağında göz yumurta",
    price: "200 ₺",
    image: "goz-yumurta.png"
  },
  {
    name: "Sade Omlet",
    desc: "Taze yumurta ile",
    price: "180 ₺",
    image: "omlet.png"
  },
       {
    name: "Kaşarlı Omlet",
    desc: "Taze yumurta ile",
    price: "200 ₺",
    image: "omlet.png"
  },
  {
    name: "Haşlanmış Yumurta",
    desc: "Haşlanmış yumurta",
    price: "Adet 50 ₺",
    image: "haslanmis-yumurta.png"
  },
  {
    name: "Sucuklu Yumurta",
    desc: "Sucuk ve yumurta",
    price: "250 ₺",
    image: "sucuklu-yumurta.png"
  },
  {
    name: "Menemen",
    desc: "Domates, biber ve yumurta",
    price: "250 ₺",
    image: "menemen.png"
  },

  {
    name: "Patates Kızartması",
    desc: "Çıtır patatesler",
    price: "250 ₺",
    image: "parmak-patates.png"
  },

  {
    name: "Nugget",
    desc: "Çıtır tavuk parçaları",
    price: "300 ₺",
    image: "nugget.png"
  },
  {
    name: "Sigara Böreği",
    desc: "Çıtır peynirli börek",
    price: "300 ₺",
    image: "sigara-boregi.png"
  },
  {
    name: "Sahanda Sucuk",
    desc: "Tavada kızartılmış sucuk",
    price: "300 ₺",
    image: "kizarmis-sucuk.png"
  },
         {
    name: "Paçanga Böreği",
    desc: "",
    price: "400 ₺",
    image: "pacanga.png"
  }

    ]
  },
   {
    id: "baslangiclar",
    title: "Ara Sıcaklar",
    subtitle: "",
    icon: "leaf",
    layout: "grid",
    heroImage:"baslangic.png",
    items: [
      { name: "Izgara Mantar 6 Adet", desc: "", price: "400 ₺", image: "izgaramantar.png" },
      { name: "Izgara Kaşarlı Mantar 6 Adet", desc: "", price: "450 ₺", image: "kasarli-mantar.jpg" },
      { name: "Parmak Patates", desc: "", price: "250 ₺", image: "parmak-patates.png" },
             { name: "Arnavut Ciğeri", desc: "", price: "450 ₺", image: "arnavut-cigeri.png" },
      { name: "Elma Dilim Patates", desc: "", price: "300 ₺", image: "elma-dilim.png" },
      { name: "Paçanga Böreği", desc: "", price: "400 ₺", image: "pacanga.png" },
      { name: "Sigara Böreği", desc: "", price: "300 ₺", image: "sigara.png" },
      { name: "Yaprak Ciğer", desc: "", price: "400 ₺", image: "ciger.png" },
      { name: "Tereyağlı Karides", desc: "", price: "", image: "karides.png" },
      { name: "Kalamar", desc: "", price: "", image: "kalamar.png" },
             { name: "Eastwhite Sıcak Tabağı", desc: "Patates Kızartması,Paçanga Böreği,Sigara Böreği,Nugget,Soğan Halkası", price: "600 ₺", image: "eastwhite-sicak.png" },
    
    ]
  },
  {
    id: "steaks",
    title: "Signature Steaklar",
    subtitle: "Odun ızgarada, isteğinize göre pişirilir",
    icon: "steak",
    layout: "grid",
    heroImage: "steak.png",
    items: [
      { name: "Dana Şaşlık", desc: "200 gr bonfile , domates ve biber ile servis edilir.", price: "650 ₺", image: "saslik.png" },
      { name: "Şatobriyan", desc: "-250gr bonfile", price: "750 ₺", image: "satobiryan.png" },
      { name: "T-Bone Steak", desc: "350 gr et ve garnitürler ile servis edilir.", price: "750 ₺", image: "tbone.png" },
      { name: "R-Bay ", desc: "200 gr antrikot ve garnitürler ile servis edilir.", price: "650 ₺", image: "ribeye.png", tag: "Şefin Önerisi",},
      { name: "New York Steak", desc: "200 gr Kontrfile ve garnitürler ile servis edilir.", price: "750 ₺", image: "newyorksteak.png" },
      { name: "Madalyon", desc: "200 gr bonfile ve garnitürler ile servis edilir.", price: "750 ₺", image: "madalyon.jpg" },
      { name: "Kuzu Pirzola", desc: "200 gr pirzola ve garnitürler ile servis edilir.", price: "700 ₺", image: "Kuzupirzola.webp" },
      { name: "Tomahawk Steak (2 Kişilik)", desc: "800 gr garnitürler ile servis edilebilir", price: "1800 ₺", image: "Tomahawk.jpg", tag: "2 Kişilik" },
      { name: "Kasap Köfte", desc: "250 gr köfte ve garnitürler ile servis edilir.", price: "650 ₺", image: "kasap-kofte.png" },
      { name: "Kaşarlı Kasap Köfte", desc: "250 gr kaşarlı köfte ve garnitürler ile servis edilir.", price: "700 ₺", image: "kasar-kofte.png" },
      { name: "Demi Glace Bonfile", desc: "200 gr Bonfile,patates,özel soslu karnabahar,demi glace sos,brokol,köz biber,domates", price: "650 ₺", image: "demi.png" },
      { name: "Cafe De Paris Bonfile", desc: "500 gr Bonfile,Patates,özel soslu karnabahar,brokoli,köz biber,domates,cafe de paris sosu ", price: "1600 ₺", image: "cafede.png" },
      { name: "Mantar Soslu Bonfile", desc: "250 gr Bonfile,Patates,özel soslu karnabahar ve brokoli,köz biber, domates,mantar", price: "800 ₺", image: "kremali-steak.png" },
         { name: "Saç Kavurna", desc: "2 Kişilik 350 gr Et, soğan,biber,domates,sarımsak sos,Pilav", price: "900 ₺", image: "sac-kavurma.png" },
         { name: "Adana Kebap", desc: "180 gr et ,köz biber,köz domates,limonlu soslu soğan", price: "360 ₺", image: "adana.png" },
                { name: "Beef Stranagof", desc: "180 gr biftek, kabak,kornişon turşu,havuç,biberler,demi glace sos", price: "650 ₺", image: "straganof.png" },
      { name: "Eastwhite Bonfile", desc: "250 gr Bonfile,Patates,Eastwhite özel sos (Demi glace sos,hardal,bal) ,özel soslu karnabahar ve brokoli,köz biber, domates,mantar", price: "900 ₺", image: "eastwhite-bonfile.png" }

    ]
  },
  
  {
    id: "tavuk",
    title: "Tavuk Yemekleri",
    subtitle: "",
    icon: "steak",
    layout: "grid",
    heroImage: "tavuklar.png",
    items: [
      { name: "Köri Soslu Tavuk", desc: "200gr Tavuk,Yeşil ve Kapya Biber,Mantar", price: "450 ₺", image: "kori-tavuk.png" },
      { name: "Kremalı Mantarlı Tavuk", desc: "200gr Tavuk,Mantar,Krema", price: "450 ₺", image: "krema-tavuk.png" },
      { name: "Barbekü Soslu Tavuk", desc: "200gr Tavuk,Kapya Biber,Yeşil Biber,Barbekü", price: "450 ₺", image: "barbeku-tavuk.png" },
      { name: "Tavuk Kanat", desc: "6 Adet Kanat,Salata,Köz Biber,Köz Domates", price: "350 ₺", image: "kanat.png",},
      { name: "Kaşarlı Tavuk Sote", desc: "Tavuk,Soğan,Biberler,Sos", price: "500 ₺", image: "kasarli-tavuk.png" },
        { name: "Tavuk Sote", desc: "Tavuk,Soğan,Biberler,Sos", price: "450 ₺", image: "tavuk-sote.png" },
      { name: "Meksika Soslu Tavuk", desc: "Tavuk,Biberler,Jalepeno Biber,Meksika Sos", price: "450 ₺", image: "meksika-tavuk.png" },
      { name: "Soya Soslu Tavuk", desc: "Tavuk,Biberler,Soya Sosu", price: "450 ₺", image: "soya-soslu-tavuk.png" },
      { name: "Çin Usülü Tavuk", desc: "Tavuk,Biberler,Soya Sosu,Susam", price: "450 ₺", image: "cin-tavuk.png" }
    ]
  },

   {
    id: "balik",
    title: "Balıklar",
    subtitle: "Balık Çeşitleri Mevsime Göre Değişiklik Gösterebilir.",
    icon: "steak",
    layout: "grid",
    heroImage: "baliklar.png",
    items: [
      { name: "Çupra", desc: "", price: "", image: "cupra.png" },
      { name: "Levrek", desc: "", price: "", image: "levrek.png" },
      { name: "Alabalık", desc: "", price: "", image: "alabalik.png" }
    ]
  },

     {
    id: "cokertme",
    title: "Çökertmeler",
    subtitle: "",
    icon: "steak",
    layout: "grid",
    heroImage: "cokertmeler.png",
    items: [
      { name: "Et Çökertme", desc: "180 gr Et,Kibrit Patates,Sos,Yoğurt", price: "700 ₺", image: "et-cokertme.png" },
      { name: "Tavuk Çökertme", desc: "200 gr Tavuk,Kibrit Patates,Sos,Yoğurt", price: "500 ₺", image: "tavuk-cokertme.png" }
    ]
  },
 
  {
    id: "burgerler",
    title: "Burgerler",
    subtitle: "",
    icon: "burger",
    layout: "grid",
       heroImage:"burger.png",
    footnote: "Burger köftesi %80 dana döş, %20 yağ oranıyla hazırlanır. Tavuk burgerlerde but eti kullanılır.",
    items: [
      { name: "Classic Burger", desc: "150 gr köfte ,marul, domates, kornişon turşu ve burger sos. Patates kızartması ile servis edilir.", price: "450 ₺", image: "clasic.png"},
      { name: "Cheeseburger", desc: "150 gr köfte, cheddar marul, Domates, kornişon turşu, burger sos.Patates kızartması ile servis edilir.", price: "550 ₺", image: "chesse.png" },
      { name: "Easwhite Burger", desc: "300 gr köfte (çift), 2 dilim cheddar,marul, domates,kornişon turşu, karamelize, soğan, burger sos.Patates kızartması ile servis edilir. ", price: "800 ₺", image: "Mushroom.png", tag: "Şefin Önerisi" },
      { name: "Chicken Burger", desc: "Tavuk, marul, domates, kornişon turşu, burger sos.Patates kızartması ile servis edilir.", price: "450 ₺", image: "chicken-burger.png" },
      { name: "Polo Burger", desc: "150 gr Köfte,Marul,Domates,Turşu,Cheddar,Sos,Mor Soğan, Patates kızartması ile servis edilir.", price: "450 ₺", image: "polo-burger.png" },
      { name: "Double Burger", desc: "300 gr Köfte ,Marul,Domates,Turşu,Cheddar Sos, Patates kızartması ile servis edilir.", price: "650 ₺", image: "duble-burger.png" },
        { name: "Demi Glace Burger", desc: "150 gr Köfte ,Marul,Domates,Turşu,Demi Glace Sos, Patates kızartması ile servis edilir.", price: "650 ₺", image: "demiglace-burger.png" }
    ]
  },
 /* {
    id: "pizzalar",
    title: "Pizzalar",
    subtitle: "",
    icon: "pizza",
    layout: "grid",
      heroImage:"pizza.png",
    items: [
      { name: "Margherita", desc: "Domates sos, mozzarella, fesleğen", price: "400 ₺", image: "margherita.png"},
      { name: "Pepperoni", desc: "Domates sos, mozzarella, pepperoni", price: "450 ₺", image: "pepperoni.png" },
      { name: "Vegetarian Pizza", desc: "Mantar, biber, mısır, zeytin", price: "400 ₺", image: "vegetarian.png" },
      { name: "Prosciutto e Funghi", desc: "Domates sosu, mozzarella, prosciutto cotto (sucuk), mantar", price: "500 ₺", image: "Prosciutto.png" },
      { name: "Easwhite Pizza", desc: "Domates Sos, Mozzarella, mantar, biber, mısır, zeytin, sucuk", price: "600 ₺", image: "karisik.png" }
    ]
  },*/
  {
    id: "makarnalar",
    title: "Makarnalar",
    subtitle: "",
    icon: "pasta",
    layout: "grid",
     heroImage:"makarna.png",
    items: [
      { name: "Napolitan Soslu", desc: "Spagetti", price: "350 ₺", image: "marinara.png" },
      { name: "Bolonez Soslu", desc: "Spagetti,Kıyma", price: "450 ₺", image: "bolonez.png" },
      { name: "Arabiatta Soslu", desc: "Peynir,Zeytin,Acı Sos", price: "350 ₺", image: "arrbiatta.png" },
      { name: "Kremalı Mantarlı Tavuklu", desc: "Penne,Tavuk,Mantar,Krema", price: "450 ₺", image: "krema.png" },
      { name: "Fettucini Alfredo", desc: "Fettucini Makarna,Tavuk,Mantar,Pesto Sos(Fesleğen)", price: "450 ₺", image: "fettucini-alfredo.png" },
      { name: "Biftekli Makarna", desc: "Penne Krema Biftek", price: "550 ₺", image: "biftekli-makarna.png" },
      { name: "Classic Penne Makarna", desc: "Penne,Spagetti Çeşitleri", price: "350 ₺", image: "classic-penne.png" }
    ]
  },
   /* {
    id: "gozleme",
    title: "Gözlemeler",
    subtitle: "",
    icon: "pasta",
    layout: "grid",
     heroImage:"gozleme.png",
    items: [
      { name: "Patatesli Gözleme", desc: "", price: "250 ₺", image: "gozleme-patatesli.png" },
      { name: "Kıymalı Gözleme", desc: "", price: "350 ₺", image: "gozleme-kiymali.png" },
      { name: "Kavurmalı Gözleme", desc: "", price: "400 ₺", image: "gozleme-kavurmali.png" },
      { name: "Kaşarlı Gözleme", desc: "", price: "300 ₺", image: "gozleme-kasarli.png" },
      { name: "Mantarlı Gözleme", desc: "", price: "300 ₺", image: "gozleme-mantarli.png" }
    ]
  },*/
  {
    id: "salatalar",
    title: "Salatalar",
    subtitle: "",
    icon: "salad",
    layout: "grid",
     heroImage:"salata.png",
    items: [
      { name: "Gavurdağı Salata", desc: "Biber,Domates,Soğan,Ceviz", price: "350 ₺", image: "gavurdagi.png" },
      { name: "Mevsim Salata", desc: "Biber,Domates,Marul,Havuç", price: "300 ₺", image: "mevsim.png" },
      { name: "Çoban Salata", desc: "Domates,Soğan,Salatalık,Yeşillik", price: "300 ₺", image: "coban.png" },
       { name: "Roka Salatası", desc: "Domates,Mısır,Roka", price: "300 ₺", image: "roka.png" },
      { name: "Ton Balıklı Salata", desc: "Yeşillik,Domates,Salatalık,Kornişon,Soğan,Ton Balığı", price: "450 ₺", image: "ton-balikli.png" },
      { name: "Sezar Salata", desc: "Marul,Tavuk,Ekmek,Domates,Sezar Sos,Zeytin", price: "450 ₺", image: "sezar.png" },
      { name: "Biftek Salata", desc: "Marul,Biftek,Domates,Salatalık,Soğan,Zeytinyağı,Limon", price: "550 ₺", image: "bonfile-salata.png" },
          { name: "Akdeniz Salata", desc: "Mevsim Yeşillikleri,Zeytin,Ezine Peynir,Mor Soğan,Havuç", price: "350 ₺", image: "akdeniz-salata.png" },
    ]
  },
  {
    id: "mezeler",
    title: "Mezeler",
    subtitle: "",
    icon: "meze",
    layout: "grid",
      heroImage:"meze.png",
    items: [
      { name: "Atom", desc: "", price: "200 ₺", image: "atom.png" },
       { name: "Haydari", desc: "", price: "200 ₺", image: "haydari.png" },
        { name: "Köpoğlu", desc: "", price: "200 ₺", image: "kopoglu.png" },
       { name: "Söğüş Tabağı", desc: "", price: "250 ₺", image: "sogus.png" },
 { name: "Muhammara", desc: "", price: "200 ₺", image: "muhammara.png" },
      { name: "Babaganuş", desc: "", price: "200 ₺", image: "sogurme.png" },
      { name: "Havuç Tarator", desc: "", price: "200 ₺", image: "havuc-tarator.png" },
      { name: "Köz Patlıcanlı Yoğurt ", desc: "", price: "200 ₺", image: "koz-patlicanli.png" },
      { name: "Ton Balıklı Meze", desc: "", price: "250 ₺", image: "ton-baligi.png" },
      { name: "Barbunya Pilaki", desc: "", price: "200 ₺", image: "barbunya.png" },
      { name: "Humus", desc: "", price: "200 ₺", image: "humus2.png" },
      { name: "Semiz Otu", desc: "", price: "200 ₺", image: "semizotu.png" },
      { name: "Rus Salatası", desc: "", price: "200 ₺", image: "rus-salatasi.png" },
      { name: "Şakşuka", desc: "", price: "200 ₺", image: "saksuka.png" },
      { name: "Eastwhite Soslu Karnabahar ve Brokoli", desc: "", price: "300 ₺", image: "brokoli-karnabahar.png" },
      { name: "Kuru Cacık", desc: "", price: "200 ₺", image: "kuru-cacik.png" },
      { name: "Salatalık Turşusu", desc: "", price: "200 ₺", image: "tursu.png" },
      { name: "Süzme Yoğurt", desc: "", price: "150 ₺", image: "yogurt.png" },
      { name: "Porsiyon Peynir", desc: "", price: "250 ₺", image: "peynir-tabagi.png" }
   

    ]
  },
 
{
  id: "alkolsuz-icecekler",
  title: "Soft İçecekler",
  subtitle: "Serinletici içecek seçenekleri",
  icon: "drink",
  layout: "grid",
    heroImage:"soguk-icecek.png",
  items: [
    
    { name: "Coca Cola", desc: "", price: "100 ₺", image: "cola.png" },
    { name: "Fanta", desc: "", price: "100 ₺", image: "fanta.png" },
    { name: "Sprite", desc: "", price: "110 ₺", image: "sprite.png" },
    { name: "Ice Tea", desc: "", price: "110 ₺", image: "icetea.png" },
    { name: "Meyve Suyu Çeşitleri", desc: "150 ₺", price: "", image: "meyvesuyu.png" },
    { name: "Ayran", desc: "", price: "100 ₺", image: "ayran.png" },
    { name: "Soda", desc: "", price: "100 ₺", image: "soda.png" },
    { name: "Red Bull", desc: "", price: "250 ₺", image: "redbull.png" },
    { name: "Churcill", desc: "", price: "250 ₺", image: "churcill.png" },
    { name: "Şalgam", desc: "", price: "120 ₺", image: "salgam.png" },
    { name: "Su (Büyük)", desc: "", price: "150 ₺", image: "buyuk-su.png" },
    { name: "Su (Küçük)", desc: "", price: "70 ₺", image: "su.png" }
  ]

},
{
  id: "sicak-icecekler",
  title: "Sıcak İçecekler",
  subtitle: "",
  icon: "drink",
  layout: "grid",
    heroImage:"sicak-icecek.png",
  items: [
    
    { name: "Türk Kahvesi", desc: "", price: "150 ₺", image: "kahve.png" },
    { name: "Duble Türk Kahvesi", desc: "", price: "200 ₺", image: "kahve.png" },
    { name: "Filtre Kahve", desc: "", price: "200 ₺", image: "filtre.png" },
    { name: "Fincan Çay", desc: "", price: "100 ₺", image: "fincan-cay.png" },
    { name: "Çay", desc: "", price: "50 ₺", image: "cay.png" }
  ]

},
 {
  id: "biralar",
  title: "Biralar / Beers",
  subtitle: "Şişe bira seçenekleri",
  icon: "beer",
  layout: "grid",
  heroImage:"beers.png",

  items: [
    { name: "Efes", desc: "", price: "", image: "efes.png" },
    { name: "Efes Malt Şişe", desc: "", price: "", image: "efes-malt.png" },
    { name: "Efes Green Şişe", desc: "", price: "", image: "efes-green.png" },
    { name: "Bomonti Şişe", desc: "", price: "", image: "bomonti.png" },
    { name: "Miller Şişe", desc: "", price: "", image: "miller.png" },
    { name: "Corona Şişe", desc: "", price: "", image: "corona.png" },
    { name: "Carlsberg Şişe", desc: "", price: "", image: "carlsberg.png" },
    { name: "Tuborg Malt Şişe", desc: "", price: "", image: "tuborg.png" },
    { name: "Tuborg Kırmızı Şişe", desc: "", price: "", image: "tuborg-kirmizi.png" },
  ]
},

{
  
  id: "rakilar",
  title: "Rakılar",
  subtitle: "Seçkin Rakı Çeşitleri",
  icon: "wine",
  layout: "grid",
  heroImage: "rakilar.png",

  items: [

    {
      name: "35 CL Beylerbeyi Rakı",
      desc: "Premium Türk rakısı",
      price: "1800 ₺",
      image: "beylerbeyi-raki.png"
    },
    {
      name: "50 CL Beylerbeyi Rakı",
      desc: "Premium Türk rakısı",
      price: "2300 ₺",
      image: "beylerbeyi-raki.png"
    },
    {
      name: "70 CL Beylerbeyi Rakı",
      desc: "Premium Türk rakısı",
      price: "2900 ₺",
      image: "beylerbeyi-raki.png"
    },
    {
      name: "100 CL Beylerbeyi Rakı",
      desc: "Premium Türk rakısı",
      price: "3500 ₺",
      image: "beylerbeyi-raki.png"
    },
     {
      name: "Efe Gold 35 cl",
      desc: "Premium Türk rakısı",
      price: "1700 ₺",
      image: "efe-gold.png"
    },
     {
      name: "Efe Gold 50 cl",
      desc: "Premium Türk rakısı",
      price: "2100 ₺",
      image: "efe-gold.png"
    },
     {
      name: "Efe Gold 70 cl",
      desc: "Premium Türk rakısı",
      price: "2600 ₺",
      image: "efe-gold.png"
    },
     {
      name: "Efe Gold 100 cl",
      desc: "Premium Türk rakısı",
      price: "3200 ₺",
      image: "efe-gold.png"
    },
     {
      name: "Sarı Zeybek 35 cl",
      desc: "Premium Türk rakısı",
      price: "2100 ₺",
      image: "sari.png"
    },
      {
      name: "Sarı Zeybek 50 cl",
      desc: "Premium Türk rakısı",
      price: "2300 ₺",
      image: "sari.png"
    }
     ,
      {
      name: "Sarı Zeybek 70 cl",
      desc: "Premium Türk rakısı",
      price: "2900 ₺",
      image: "sari.png"
    }
     ,
      {
      name: "Sarı Zeybek 100 cl",
      desc: "Premium Türk rakısı",
      price: "3500 ₺",
      image: "sari.png"
    }
     ,
       {
      name: "Duble Kadeh Rakı",
      desc: "Premium Türk rakısı",
      price: "550 ₺",
      image: "duble-raki.png"
    },
    {
      name: "Single Kadeh Rakı",
      desc: "Premium Türk rakısı",
      price: "500 ₺",
      image: "tek-raki.png"
    }
     
 ]
},




{
  id: "viski",
  title: "Viskiler",
  subtitle: "Seçkin Viski Çeşitleri",
  icon: "cocktail",
  layout: "grid",
      heroImage:"viskiler.png",
 items: [
    {
      name: "35 cl Chivas Regal",
      desc: "İskoç harman viski",
      price: "1800 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "50 cl Chivas Regal",
      desc: "İskoç harman viski",
      price: "2300 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "70 cl Chivas Regal",
      desc: "İskoç harman viski",
      price: "2900 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "100 cl Chivas Regal",
      desc: "İskoç harman viski",
      price: "3800 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "Duble Kadeh Viski",
      desc: "",
      price: "550 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "Tek Kadeh Viski",
      desc: "",
      price: "500 ₺",
      image: "chivas-regal.png"
    },
     {
      name: "18 Yıllık Chivas 70 cl",
      desc: "İskoç harman viski",
      price: "5500 ₺",
      image: "chivas-regal.png"
    },
    {
      name: "Scotch Blue",
      desc: "Blended Scotch Whisky",
      price: "",
      image: "scotch-blue.png"
    },
    {
      name: "Gentleman Jack",
      desc: "Tennessee whiskey",
      price: "",
      image: "gentleman-jack.png"
    },
    {
      name: "Red Label",
      desc: "Blended Scotch Whisky",
      price: "",
      image: "red-label.png"
    },
   {
      name: "Black Label 35 cl",
      desc: "Blended Scotch Whisky",
      price: "1800 ₺",
      image: "black-label.png"
    },
      {
      name: "Black Label 50 cl",
      desc: "Blended Scotch Whisky",
      price: "2300 ₺",
      image: "black-label.png"
    },
    {
      name: "Black Label 70 cl",
      desc: "Blended Scotch Whisky",
      price: "2900 ₺",
      image: "black-label.png"
    },
     {
      name: "Black Label 100 cl",
      desc: "Blended Scotch Whisky",
      price: "3800 ₺",
      image: "black-label.png"
    },
      {
      name: "Dimple Golden 70 cl",
      desc: "",
      price: "2500 ₺",
      image: "dimple.png"
    },
    {
      name: "Jack Daniel's",
      desc: "Tennessee whiskey",
      price: "",
      image: "jack-daniels.png"
    },
    {
      name: "J&B",
      desc: "Blended Scotch Whisky",
      price: "",
      image: "jb.png"
    }
    
  ]
},

{
  
  id: "jagger",
  title: "Jagger",
  subtitle: "",
  icon: "wine",
  layout: "grid",
  heroImage: "jagger.png",

  items: [

    

    {
      name: "35 cl Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    },

       {
      name: "50 cl Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    },
    {
      name: "70 cl Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    },

     {
      name: "100 cl Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    },
     {
      name: "Shot Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    }
  ]
},
{
  
  id: "alkollu-icecekler",
  title: "Diğer Alkollü İçecekler",
  subtitle: "Seçkin Akollü İçecek Çeşitleri",
  icon: "wine",
  layout: "grid",
  heroImage: "diger.png",

  items: [

    
{
      name: "Absolut Vodka",
      desc: "İsveç votkası",
      price: "",
      image: "absolut-vodka.png"
    },
    {
      name: "İstanblue Vodka",
      desc: "Premium votka",
      price: "",
      image: "istanblue-vodka.png"
    },
    {
      name: "Gilbey's Gin",
      desc: "London Dry Gin",
      price: "",
      image: "gilbeys-gin.png"
    },
    {
      name: "Mezcal",
      desc: "Agave bazlı Meksika içkisi",
      price: "",
      image: "mezcal.png"
    },
    {
      name: "Jägermeister",
      desc: "Bitkisel likör",
      price: "",
      image: "jagermeister.png"
    },
    {
      name: "Bacardi Rum",
      desc: "Beyaz rom",
      price: "",
      image: "bacardi-rum.png"
    },
    {
      name: "Bacardi Rum Siyah",
      desc: "Koyu rom",
      price: "",
      image: "bacardi-black.png"
    },
    {
      name: "Olmeca Tekila 35 cl",
      desc: "Agave bazlı tekila",
      price: "1300 ₺",
      image: "olmeca-tekila.png"
    },
       {
      name: "Olmeca Tekila 50 cl",
      desc: "Agave bazlı tekila",
      price: "1900 ₺",
      image: "olmeca-tekila.png"
    },
    {
      name: "Baileys",
      desc: "İrlanda kremalı likör",
      price: "",
      image: "baileys.png"
    }
  ]
},


{
  id: "kokteyller",
  title: "Alkollü Kokteyller / Alcholic Cocktails",
  subtitle: "Özenle hazırlanan klasik ve özel kokteyller",
  icon: "cocktail",
  layout: "grid",
      heroImage:"kokteyl.png",
 items: [
  {
    name: "Mojito",
    desc: "Beyaz rom, lime, nane, şeker, soda",
    price: "",
    image: "mojito.png"
  },
  {
    name: "Margarita",
    desc: "Tekila, triple sec, lime suyu",
    price: "",
    image: "margarita.png"
  },
  
  {
    name: "Sex on the Beach",
    desc: "Votka, şeftali likörü, portakal suyu, turna yemişi suyu",
    price: "",
    image: "sex-on-the-beach.png"
  },

 
  
  {
    name: "Piña Colada",
    desc: "Beyaz rom, coconut cream, ananas suyu",
    price: "",
    image: "pina-colada.png"
  },

  {
    name: "Whiskey Sour",
    desc: "Bourbon, limon suyu, şeker şurubu, yumurta akı",
    price: "",
    image: "whiskey-sour.png"
  },
 
 
  {
    name: "Aperol Spritz",
    desc: "Aperol, prosecco, soda",
    price: "",
    image: "aperol-spritz.png"
  },
  
 
{
  name: "Appletini",
  desc: "Votka, yeşil elma likörü, elma suyu, limon suyu",
  price: "",
  image: "appletini.png"
}

]
},
   {
  id: "akokteyller",
  title: "Alkolsüz Kokteyller /Non-Alcholic Cocktails",
  subtitle: "Özenle hazırlanan klasik ve özel kokteyller",
  icon: "cocktail",
  layout: "grid",
      heroImage:"kokteyl.png",
 items: [
  {
    name: "Mojito",
    desc: "",
    price: "",
    image: "mojito.png"
  },
  {
    name: "Margarita",
    desc: "",
    price: "",
    image: "margarita.png"
  },
  
  {
    name: "Sex on the Beach",
    desc: "",
    price: "",
    image: "sex-on-the-beach.png"
  },

 
  
  {
    name: "Piña Colada",
    desc: "",
    price: "",
    image: "pina-colada.png"
  },

  {
    name: "Whiskey Sour",
    desc: "",
    price: "",
    image: "whiskey-sour.png"
  },
 
 
  {
    name: "Aperol Spritz",
    desc: "",
    price: "",
    image: "aaperol-spritz.png"
  },
  
 
{
  name: "Appletini",
  desc: "",
  price: "",
  image: "aappletini.png"
}

]
}
];
