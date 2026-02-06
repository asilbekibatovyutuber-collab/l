/**************** TELEGRAM SOZLAMALARI ****************/
const TG_TOKEN = "8137282183:AAEldZgm7SGWp4fGDDejZBJZ_hFidtmueVo";
const TG_CHAT_ID = "7050310480";

function sendToTelegram(text) {
  fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text: text,
      parse_mode: "HTML"
    })
  });
}

// ====== Global o'zgaruvchilar ======
let favorites = [];
let cart = [];
let orders = [];
let currentUser = JSON.parse(localStorage.getItem('m_user')) || null;

// ====== Til lug'ati ======
const translations = {
    uz: {
        logo: "Maktab Market",
        welcome: "Xush kelibsiz!",
        register_form: "Davom etish uchun ismingiz va raqamingizni kiriting",
        enter: "Kirish",
        toCart: "Savatga qo'shish",
        cartTitle: "Savat",
        total: "Jami",
        order: "Buyurtma berish",
        favorites: "Sevimlilar",
        orders: "Buyurtmalar",
        no_orders: "Buyurtmalar yo'q",
        katalog: "Katalog",
        search_placeholder: "Qidirish...",
        feedback_title: "Fikringizni qoldiring",
        feedback_placeholder: "Xabaringizni bu yerga yozing...",
        send: "Yuborish",
        login_label: "Kirish",
        // Kategoriya tugmalari
        all: "Hammasi",
        clothes: "Kiyimlar",
        sumka: "Sumkalar",
        books: "Kitoblar",
        notebooks: "Daftarlar",
        pens: "Ruchkalar",
        electronics: "Elektronika"
    },
    ru: {
        logo: "Школьный Маркет",
        welcome: "Добро пожаловать!",
        register_form: "Введите имя и номер, чтобы продолжить",
        enter: "Войти",
        toCart: "Добавить в корзину",
        cartTitle: "Корзина",
        total: "Итого",
        order: "Оформить заказ",
        favorites: "Избранное",
        orders: "Заказы",
        no_orders: "Нет заказов",
        katalog: "Каталог",
        search_placeholder: "Поиск...",
        feedback_title: "Оставьте отзыв",
        feedback_placeholder: "Напишите сообщение здесь...",
        send: "Отправить",
        login_label: "Войти",
        // Kategoriya tugmalari
        all: "Все",
        clothes: "Одежда",
        sumka: "Сумки",
        books: "Книги",
        notebooks: "Блокноты",
        pens: "Ручки",
        electronics: "Электроника"
    }
};


// ====== Mahsulotlar arrayi (100 ta mahsulot) ======
const products = [
  { name: "Сумка барсетка LACOSTE", img: "./img/1.png", category: "", price: 104000, description: "" },
  { name: "Ryukzak noutbuk uchun, sayohat, maktab, ish uchun, USB portli va suv o'tkazmaydigan, sport uchun", img: "./img/2.png", category: "sumka", price: 171000, description: "" },
  { name: "Ayol va erkaklar 2tasi birda sumka - ryukzak sport, sayohat, kundalik uchun", img: "./img/3.png", category: "sumka", price: 190000, description: "" },
  { name: "Sport sayohat sumkasi katta va fitness ryukzaki", img: "./img/4.png", category: "sumka", price: 114000, description: "" },
  { name: "Calvin Klein erkaklar uchun charm barsetka — ko‘k rangda, ko‘p bo‘limli, suv o‘tkazmaydigan model", img: "./img/5.png", category: "sumka", price: 120000, description: "" },
  { name: "Sumka-koshelek, suv o‘tkazmaydigan, o‘g‘irlikdan himoyalangan, USB bilan, brend Fashion", img: "./img/6.png", category: "sumka", price:132000, description: "" },
  { name: "Sumka messenger erkaklar uchun, yelka orqali, kundalik, telefon uchun, shahar, zamonaviy uslubda", img: "./img/7.png", category: "sumka", price: 80000, description: "" },
  { name: "Erkaklar hamyoni, kartalar va pullar uchun, eko charmdan, kundalik tutishga", img: "./img/8.png", category: "sumka", price: 174000, description: "" },
  { name: "Ayollar sumkasi 2 tasi 1 da katta o'lchamda, astarsiz, kosmetik sumka bilan", img: "./img/9.png", category: "sumka", price: 135000, description: "" },
  { name: "Ayollar sumkasi, kichik elkama-sumka, telefon sumkasi, kross body, klath", img: "./img/10.png", category: "sumka", price: 85000, description: "" },
  { name: "Erkaklar va ayollar sport sumkasi", img: "./img/11.png", category: "sumka", price: 74000, description: "" },
  { name: "Ayollar sumkasi, yelka orqali, tout, A4", img: "./img/12.png", category: "sumka", price: 84900, description: "" },
  { name: "EKO-kojadan zamonaviy sumka", img: "./img/13.png", category: "sumka", price: 149000, description: "" },
  { name: "Ayollar uchun yelkama sumka, o'rta o'lchamdagi (27sm*17sm*10sm)", img: "./img/14.png", category: "sumka", price: 42400, description: "" },
  { name: "Ayollar uchun mini sumka Hermes Kelly uslubida, charm ko‘rinishli, oltin furnitura, elkama va qo‘l tutqichli", img: "./img/15.png", category: "sumka", price: 94000, description: "" },
  { name: "Ayollar sumkasi, yelkaga taqiladigan, A4 format, eko-charm – onlayn-do'konda Sport7 - da Market Yandex Go", img: "./img/16.png", category:"sumka" , price: 79000, description:"" },
  { name:"Erkaklar uchun yelkama sumka, suv o‘tkazmaydigan, barsetka, Classic, maktab uchun sumka" , img:"./img/17.png" , category:"sumka" , price :104000 , description:""},
  { name:"Sayohat sumkasi, mato, katta o'lchamli, ko'p qirrali, transformator sumkasi" , img:"./img/18.png" , category:"sumka" , price :849000 , description:"" },
  { name: "Ayollar uchun yelka sumkasi — nafis va qulay dizayn", img: "./img/19.png", category: "sumka", price: 55000, description: "" },
  { name: "Termo sumka lanch boks uchun shisha va bolalar ovqatlari tushlik qilish uchun, kulrang", img: "./img/20.png", category: "sumka", price: 34000, description: "" },
 //kitoblar
  { name: "Stiv Jobs, Uolter Ayzekson, Asaxiy books nashriyoti tomonidan chiqarilgan kitob", img: "./img/book1.png", category: "Kitoblar", price: 143800, description: "." },
  { name: "Robbimning 99 go'zal Ism kitobi, Allohning 99 ta ismlari, bolalar uchun, Asmaul Husna", img: "./img/book2.png", category: "Kitoblar", price: 27500, description: "" },
  { name: "Kitob, Bolalar uchun 40 hadis hikoyalari, 100 qisqa hadis, robbimning 99 go'zal ismi", img: "./img/book3.png", category: "Kitoblar", price: 27500, description: "" },
  { name: "Sohangizda 1-raqam(li) bo‘lishни istaysizmi, Igor Mann", img: "./img/book4.png", category: "Kitoblar", price: 60000, description: "" },
  { name: "Programmiruyem na Python, Maykl Douson", img: "./img/book5.png", category: "Kitoblar", price: 90000, description: "" },
  { name: "Vi ne znayete JS. Asinxronnaya obrabotka i optimizatsiya. Kayl Simpson", img: "./img/book6.png", category: "Kitoblar", price: 90000, description: "" },
  { name: "JavaScript na primerax: praktika, praktika i tolko praktika", img: "./img/book7.png", category: "Kitoblar", price: 70000, description: "" },
  { name: "ELS English Language Studies: English Through Reading", img: "./img/book8.png", category: "Kitoblar", price: 22000, description: "" },
  { name: "Konstitutsiya Respublikasi O‘zbekiston — mamlakatning asosiy qonuni", img: "./img/book9.png", category: "Kitoblar", price: 35000, description: "" },
  { name: "Odam bo'lish qiyin,O'lmas  Umarbekov", img: "./img/book10.png", category: "Kitoblar", price: 55000, description: "" },   
  { name: "Kafansiz ko'milganlar, Shukrullo - adolat izlayotgan vijdonlarning faryodi", img: "./img/book11.png", category: "Kitoblar", price: 30000, description: "." },   
  { name: "Sizni tashvishga soladigan hamma narsadan voz keching, Taslim bo'ling va xotirjam bo'ling, Adem Gules", img: "./img/book12.png", category: "Kitoblar", price: 45000, description: "" },   
  { name: "Milyon Dollorlik xatolar ", img: "./img/book13.png", category: "Kitoblar", price: 50000, description: "." },   
  { name: "Kochkor Norkobil: Hayot oqshomidagi yorug'lik", img: "./img/book14.png", category: "Kitoblar", price: 32000, description: "." },   
  { name: "Artur Xornning Manipulyatsiya kuchi asari", img: "./img/book15.png", category: "Kitoblar", price: 505900, description: "" },   
  { name: "Jeyms Allen - O'zingiz kabi o'ylang", img: "./img/book16.png", category: "Kitoblar", price: 44130, description: "" },   
  { name: "Cholikushi. Reshat Nuri Guntekin", img: "./img/book17.png", category: "Kitoblar", price: 30200, description: "" },   
  { name: "Temuriylar kutubhonasi siri (Komil Sindarov) lotincha", img: "./img/book18.png", category: "Kitoblar", price: 30600, description: "" },   
  { name: "Qizil hujjat, detektiv kitob, Artur Konan Doyl", img: "./img/book19.png", category: "Kitoblar", price: 42800, description: "" },   
  { name: "Matematikadan 3000 ta misol. 100 - 2-sinf doirasidagi ball: O.V. Uzorova, E.A. Nefedova", img: "./img/book20.png", category: "Kitoblar", price: 20000, description: "" },   
 //DAFTARLAR
  { name: "“Kosmik So‘ya” bloknoti — zamonaviy A6 formatdagi qora varaqali ijodiy daftar", img: "./img/daftar1.png", category: "Daftarlar", price: 19000, description: "" },
  { name: "Umumiy daftar, Star, katakli, 36 varaq, 5 donalik", img: "./img/daftar2.png", category: "Daftarlar", price: 30000, description: "" },
 { name: "Daftar 36 varaqli, A5 formatda, 5 dona maktab va uyda foydalanish uchun qulay, sifatli qog‘oz va mustahkam muqovaga ega.", img: "./img/daftar3.png", category: "Daftarlar", price: 26000, description: "" },
  { name: "Umumiy daftar 12 varaq katakli daftar, 10 dona Arena'O", img: "./img/daftar4.png", category: "Daftarlar", price: 20000, description: "" },
  { name: "Umumiy daftar 12 varaq chiziqli daftar, 10 dona ", img: "./img/daftar5.png", category: "Daftarlar", price: 20000, description: " " },
  { name: "Umumiy daftar, Star, katakli, 48 varaq, 5 donalik", img: "./img/daftar6.png", category: "Daftarlar", price: 35000, description: "" }, 
 { name: "Daftar qora varaqli yozuv daftari, Oq rucha yozish un bonus A5 48 varoq", img: "./img/daftar7.png", category: "Daftarlar", price: 39000, description: "" },
  //ruchkalar
  { name: "Gelli ruchka. Pos 0,5 mm 3 dona qora rang", img: "./img/ruchka1.png", category: "Ruchkalar", price: 15000, description: "" },
  { name: "Sharikli ruchka Good 607 1.0 mm, oddiy va qulay dizayn, 30 dona", img: "./img/ruchka2.png", category: "Ruchkalar", price: 30000, description: "" },
  { name: "Sharikli ruchkalar Alfa Al - 607, yashil, moyli, uchburchak, 1mm, 5 dona.", img: "./img/ruchka3.png", category: "Ruchkalar", price:14000, description: "" },
  { name: "Maktab uchun sharikli ruchkalar to‘plami – 12 dona", img: "./img/ruchka4.png", category: "Ruchkalar", price: 22000, description: "" },
  { name: "Monet Spark Au oltin sharikli ruchkalar 5 dona, moyli siyoh, ko‘k, 0,7 mm", img: "./img/ruchka5.png", category: "Ruchkalar", price: 20000, description: "" },
  { name: "Gelli ruchkalar Ya Ting G-905, siyohrang, qalinligi 0,5 mm, 6 dona", img: "./img/ruchka6.png", category: "Ruchkalar", price: 20000, description: "" },      
   { name: "Ruchka, do'stlar va yaqinlar uchun hazil uchun", img: "./img/ruchka7.png", category: "Ruchkalar", price: 20000, description: "" },
  { name: "Sharikli Ruchkalar, Xiao Mao Hai 0.7 mm, 6 dona", img: "./img/ruchka8.png", category: "Ruchkalar", price: 18000, description: " " },
  { name: "Sharikli qalam, to'plam, 3 dona", img: "./img/ruchka9.png", category: "Ruchkalar", price: 14000, description: " " }, 
  { name: "Rangli geleviy ruchkalar 4 dona", img: "./img/ruchka10.png", category: "Ruchkalar", price: 20000, description: "" }, 
  { name: "Ruchka-lazer, taqdimotlar uchun ko'rsatgich, chiroq, magnit", img: "./img/ruchka11.png", category: "Ruchkalar", price: 35000, description: "" }, 
];

// ====== Gridga mahsulotlarni render qilish ======
function renderProducts(filteredProducts) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    if(filteredProducts.length === 0) {
        grid.innerHTML = '<p class="text-center text-gray-300 py-4">Hech narsa topilmadi</p>';
        return;
    }

    filteredProducts.forEach((p, index) => {
        const id = 101 + products.indexOf(p);
        const html = `
          <div class="product flex flex-col bg-gray-800/50 border border-white/5 p-2 rounded-2xl relative" data-category="${p.category}">
            <button onclick="toggleFav(${id})" class="absolute top-4 right-4 z-10 p-1.5 bg-black/40 backdrop-blur-md rounded-full">
              <svg id="fav-icon-${id}" class="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>

            <img class="w-full h-32 rounded-xl object-cover" src="${p.img}">
            <p class="mt-2 px-1 text-[13px] font-medium truncate">${p.name}</p>
            <p class="px-1 text-yellow-500 font-bold text-sm">${p.price.toLocaleString()} so'm</p>
            <div class="mt-3 space-y-1.5">
              <button onclick="addToCart(${id})" class="w-full bg-white text-black py-2 rounded-lg text-[11px] font-bold active-scale">Savatga</button>
              <button onclick="showDetails(${id})" class="w-full bg-gray-700 text-white py-2 rounded-lg text-[11px] font-bold active-scale">Batafsil</button>
            </div>
          </div>`;
        grid.insertAdjacentHTML('beforeend', html);
    });
}

// ====== Qidiruv + Kategoriya filtri ======
function filterAndSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();

    const filtered = products.filter(p => {
        const matchCategory = selectedCategory === "all" || p.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchSearch = p.name.toLowerCase().includes(query) || (p.description && p.description.toLowerCase().includes(query));
        return matchCategory && matchSearch;
    });

    renderProducts(filtered);
}

  // ====== Kategoriya bo'yicha filtr ======
function filterCategory(cat) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    
    const filtered = cat === 'all' ? products : products.filter(p => p.category.toLowerCase() === cat.toLowerCase());
    
    filtered.forEach((p, index) => {
        const id = 101 + products.indexOf(p); // to'g'ri id
        const html = `
          <div class="product flex flex-col bg-gray-800/50 border border-white/5 p-2 rounded-2xl relative" data-category="${p.category}">
            <button onclick="toggleFav(${id})" class="absolute top-4 right-4 z-10 p-1.5 bg-black/40 backdrop-blur-md rounded-full">
              <svg id="fav-icon-${id}" class="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
            <img class="w-full h-32 rounded-xl object-cover" src="${p.img}">
            <p class="mt-2 px-1 text-[13px] font-medium truncate">${p.name}</p>
            <p class="px-1 text-yellow-500 font-bold text-sm">${p.price.toLocaleString()} so'm</p>
            <div class="mt-3 space-y-1.5">
              <button onclick="addToCart(${id})" class="w-full bg-white text-black py-2 rounded-lg text-[11px] font-bold active-scale">Savatga</button>
              <button onclick="showDetails(${id})" class="w-full bg-gray-700 text-white py-2 rounded-lg text-[11px] font-bold active-scale">Batafsil</button>
            </div>
          </div>`;
        grid.insertAdjacentHTML('beforeend', html);
    });
}

// ====== Mahsulot batafsilini ko'rsatish ======
function showDetails(id) {
    const product = products[id - 101];
    if (!product) return;

    // Modal ichidagi elementlar
    document.getElementById("detailImg").src = product.img;
    document.getElementById("detailName").innerText = product.name;
    document.getElementById("detailPrice").innerText = product.price.toLocaleString() + " so'm";
    document.getElementById("detailDesc").innerText = product.description;

    document.getElementById("detailAddToCart").onclick = function () {
        addToCart(id);
        closeModal("detailModal", "detailContent");
    };

    openModal("detailModal", "detailContent");
}

  // Savatga qo‘shish tugmasi
  document.getElementById("detailAddToCart").onclick = function () {
    addToCart(id);
    closeModal("detailModal", "detailContent");
  };
function generateProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  products.forEach((p, index) => {
    const id = 101 + index;
    const html = `
      <div class="product flex flex-col bg-gray-800/50 border border-white/5 p-2 rounded-2xl relative" data-category="${p.category}">
        <!-- Sevimlilar tugmasi -->
        <button onclick="toggleFav(${id})" class="absolute top-4 right-4 z-10 p-1.5 bg-black/40 backdrop-blur-md rounded-full">
          <svg id="fav-icon-${id}" class="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>

        <!-- X tugmasi -->
        <button onclick="removeProduct(${id})" class="absolute top-2 left-2 z-10 text-red-500 font-bold text-lg hover:text-red-700">❌</button>

        <img class="w-full h-32 rounded-xl object-cover" src="${p.img}">
        <p class="mt-2 px-1 text-[13px] font-medium truncate">${p.name}</p>
        <p class="px-1 text-yellow-500 font-bold text-sm">${p.price.toLocaleString()} so'm</p>
        <div class="mt-3 space-y-1.5">
          <button onclick="addToCart(${id})" class="w-full bg-white text-black py-2 rounded-lg text-[11px] font-bold active-scale">Savatga</button>
          <button onclick="showDetails(${id})" class="w-full bg-gray-700 text-white py-2 rounded-lg text-[11px] font-bold active-scale">Batafsil</button>
        </div>
      </div>`;
    grid.insertAdjacentHTML('beforeend', html);
  });
}

// Mahsulotni ro'yxatdan o'chirish funksiyasi
function removeProduct(id) {
  const index = products.findIndex((p, i) => 101 + i === id);
  if (index !== -1) {
    products.splice(index, 1);
    generateProducts(); // Gridni qayta chizish
  }
}

  // Modalni ochish
  openModal("detailModal", "detailContent");
 // 👈 MANA SHU QAVS YO‘Q EDI

// ====== Asosiy Funksiyalar ======

function setLanguage(lang) {
    const t = translations[lang];
    
    // UI ranglarini yangilash
    if (lang === 'uz') {
        document.getElementById('langBtnUz').className = "px-3 py-1 bg-yellow-500 text-black rounded-lg text-[12px] font-bold";
        document.getElementById('langBtnRu').className = "px-3 py-1 bg-white/10 text-white rounded-lg text-[12px] font-bold";
    } else {
        document.getElementById('langBtnRu').className = "px-3 py-1 bg-yellow-500 text-black rounded-lg text-[12px] font-bold";
        document.getElementById('langBtnUz').className = "px-3 py-1 bg-white/10 text-white rounded-lg text-[12px] font-bold";
    }

    // Matnlarni almashtirish
    document.getElementById('mainLogo').innerText = t.logo;
    document.querySelector('.lang-welcome').innerText = t.welcome;
    document.querySelector('.lang-register_form').innerText = t.register_form;
    document.querySelector('.lang-enter').innerText = t.enter;
    document.getElementById('detailAddToCart').innerText = t.toCart;
    document.getElementById('cartActionButton').innerText = t.order;
    document.getElementById('noOrdersMsg').innerText = t.no_orders;
    document.getElementById('searchInput').placeholder = t.search_placeholder;
    document.getElementById('userFeedback').placeholder = t.feedback_placeholder;
    
    document.querySelectorAll('.lang-cartTitle').forEach(el => el.innerText = t.cartTitle);
    document.querySelectorAll('.lang-orders').forEach(el => el.innerText = t.orders);
    document.querySelectorAll('.lang-favorites').forEach(el => el.innerText = t.favorites);
    document.querySelectorAll('.lang-katalog').forEach(el => el.innerText = t.katalog);
    document.querySelectorAll('.lang-send').forEach(el => el.innerText = t.send);
    document.querySelectorAll('.lang-total').forEach(el => el.innerText = t.total);

    if (!currentUser) document.getElementById('navUserLabel').innerText = t.login_label;

    const cats = document.querySelectorAll('.category');
    if(cats.length > 0) {
        cats[0].innerText = t.all;
        cats[1].innerText = t.clothes;
        cats[2].innerText = t.electronics;
    }

    localStorage.setItem('selectedLang', lang);
}

function generateProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  products.forEach((p, index) => {
    const id = 101 + index;
    const html = `
      <div class="product flex flex-col bg-gray-800/50 border border-white/5 p-2 rounded-2xl relative" data-category="${p.category}">
        <button onclick="toggleFav(${id})" class="absolute top-4 right-4 z-10 p-1.5 bg-black/40 backdrop-blur-md rounded-full">
          <svg id="fav-icon-${id}" class="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
        <img class="w-full h-32 rounded-xl object-cover" src="${p.img}">
        <p class="mt-2 px-1 text-[13px] font-medium truncate">${p.name}</p>
        <p class="px-1 text-yellow-500 font-bold text-sm">${p.price.toLocaleString()} so'm</p>
        <div class="mt-3 space-y-1.5">
          <button onclick="addToCart(${id})" class="w-full bg-white text-black py-2 rounded-lg text-[11px] font-bold active-scale">Savatga</button>
          <button onclick="showDetails(${id})" class="w-full bg-gray-700 text-white py-2 rounded-lg text-[11px] font-bold active-scale">Batafsil</button>
        </div>
      </div>`;
    grid.insertAdjacentHTML('beforeend', html);
  });
}

function addToCart(id) {
  const p = products[id - 101];
  cart.push({ id, name: p.name, price: p.price, img: p.img });
  updateUI();
  renderCart();
}

function updateUI() {
  const cCount = document.getElementById('cartCount');
  const fCount = document.getElementById('favCount');
  cCount.innerText = cart.length;
  fCount.innerText = favorites.length;
  cart.length > 0 ? cCount.classList.remove('hidden') : cCount.classList.add('hidden');
  favorites.length > 0 ? fCount.classList.remove('hidden') : fCount.classList.add('hidden');
}

function renderCart() {
  const list = document.getElementById('cartList');
  const totalEl = document.getElementById('totalPrice');
  list.innerHTML = cart.length === 0 ? '<p class="text-center py-4">Savat bo\'sh</p>' : '';
  let total = 0;
  cart.forEach((item) => {
    total += item.price;
    list.insertAdjacentHTML('beforeend', `
      <div class="flex justify-between items-center bg-gray-800 p-3 rounded-xl mb-2">
        <div class="flex items-center gap-2">
          <img src="${item.img}" class="w-10 h-10 rounded-lg">
          <p class="text-xs truncate w-32">${item.name}</p>
        </div>
        <p class="text-yellow-500 font-bold text-xs">${item.price.toLocaleString()} so'm</p>
      </div>`);
  });
  totalEl.innerText = total.toLocaleString();
}

function handleCartAction() {
  if (cart.length === 0) return alert("Savat bo'sh!");
  if (!currentUser) return alert("Iltimos, avval login qiling!");

  // Telegramga yuborish uchun media array
  const media = cart.map(item => ({
    type: "photo",
    media: item.img,
    caption: `<b>${item.name}</b>\nNarxi: ${item.price.toLocaleString()} so'm`,
    parse_mode: "HTML"
  }));

  // Jami summani hisoblash
  let total = cart.reduce((sum, item) => sum + item.price, 0);

  // 1️⃣ Barcha rasmlarni yuborish
  fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMediaGroup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      media: media
    })
  })
  .then(() => {
    // 2️⃣ Ism, telefon va jami summa alohida xabar sifatida
    let summaryMsg = `<b>🛒 YANGI BUYURTMA</b>\n\n`;
    summaryMsg += `👤 ${currentUser.name}\n📞 ${currentUser.phone} \n\n`;
    summaryMsg += `<b>Jami: ${total.toLocaleString()} so'm</b>`;
    sendToTelegram(summaryMsg);

    // Savatni bo'shatish va UI yangilash
    orders.push(...cart);
    cart = [];
    updateUI();
    renderCart();
    renderOrders();

    alert("✅ Buyurtma yuborildi!");
  })
  .catch(err => {
    console.error(err);
    alert("❌ Buyurtmani yuborishda xatolik yuz berdi!");
  });
  // =================== FEEDBACK FUNCTION ===================
function sendFeedback() {
    const feedback = document.getElementById('userFeedback').value.trim();
    if (!feedback) return alert("Iltimos, avval xabar yozing!");

    if (!currentUser) return alert("Iltimos, avval login qiling!");

    const msg = `<b>📝 FIKR QOLDIRILDI</b>\n\n👤 ${currentUser.name}\n📞 ${currentUser.phone}\n\n💬 ${feedback}`;
    
    sendToTelegram(msg);

    document.getElementById('userFeedback').value = '';
    alert("✅ Fikringiz yuborildi!");
}
}
 // ====== LOGIN / LOGOUT SYSTEM ======

// Login tugmasi bosilganda
function handleAuthClick() {
  if (currentUser) {
    openModal("loginModal"); // profil oynasi
  } else {
    document.getElementById("loginModal").classList.remove("hidden");
  }
}

// Saqlash (sizda bor, lekin yaxshilangan)
function saveUser() {
  const name = document.getElementById("userName").value.trim();
  const phone = document.getElementById("userPhone").value.trim();

  if (!name || !phone) {
    alert("Iltimos, ism va raqamni kiriting!");
    return;
  }

  currentUser = { name, phone };

  localStorage.setItem("m_user", JSON.stringify(currentUser));

  document.getElementById("navUserLabel").innerText = name;
  document.getElementById("loginModal").classList.add("hidden");

  alert("✅ Muvaffaqiyatli kirdingiz!");
}

// Chiqish
function logout() {
  if (!confirm("Haqiqatan chiqmoqchimisiz?")) return;

  currentUser = null;
  localStorage.removeItem("m_user");

  document.getElementById("navUserLabel").innerText = "Kirish";
  document.getElementById("loginModal").classList.add("hidden");

  alert("🚪 Chiqildi!");
}

// Sahifa ochilganda tekshirish
function checkLogin() {
  const saved = localStorage.getItem("m_user");

  if (saved) {
    currentUser = JSON.parse(saved);
    document.getElementById("navUserLabel").innerText = currentUser.name;
  } else {
    // Login bo'lmasa majburiy ochiladi
    document.getElementById("loginModal").classList.remove("hidden");
  }
}

 
function renderOrders() {
  const list = document.getElementById('ordersList');
  list.innerHTML = '';
  orders.length > 0 ? document.getElementById('noOrdersMsg').classList.add('hidden') : document.getElementById('noOrdersMsg').classList.remove('hidden');
  orders.forEach(o => {
    list.insertAdjacentHTML('beforeend', `<div class="bg-gray-800 p-3 rounded-xl mb-2 flex justify-between"><p class="text-xs">${o.name}</p><p class="text-yellow-500 text-xs">${o.price.toLocaleString()}</p></div>`);
  });
}

function openModal(mId, cId) {
  document.getElementById(mId).classList.remove('hidden');
  setTimeout(() => document.getElementById(cId).classList.add('modal-show'), 50);
}

function closeModal(mId, cId) {
  document.getElementById(cId).classList.remove('modal-show');
  setTimeout(() => document.getElementById(mId).classList.add('hidden'), 300);
}

function saveUser() {
  const n = document.getElementById('userName').value;
  const p = document.getElementById('userPhone').value;
  if(n && p) {
    currentUser = { name: n, phone: p };
    localStorage.setItem('m_user', JSON.stringify(currentUser));
    document.getElementById('navUserLabel').innerText = n;
    document.getElementById('loginModal').classList.add('hidden');
  }
}

// ====== Sahifa yuklanishi ======
window.onload = () => {
  generateProducts();
  const savedLang = localStorage.getItem('selectedLang') || 'uz';
  setLanguage(savedLang);
  if(currentUser) document.getElementById('navUserLabel').innerText = currentUser.name;
};