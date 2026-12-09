/**
 * DANH BẠ GIAN HÀNG & THỰC ĐƠN — VINCOM OCEAN PARK 1 FOOD HUB
 *
 * Quy ước ảnh trong thư mục ./images/:
 * - Chỉ lưu ảnh QR của các quán (không lưu ảnh từng món ăn).
 * - Mỗi quán có 2 QR: `qr.voucher` (QR Voucher) và `qr.bank` (QR Chuyển khoản), kèm `phone` (SĐT liên hệ).
 *
 * Cách bổ sung thực đơn cho quán mới:
 * Tìm quán tương ứng bên dưới và thêm các món vào mảng `menu: [...]`.
 * Chỉ cần tối thiểu 3 trường: `name`, `price`, `category`.
 * Các trường tuỳ chọn: `en`, `section` ("combo" | "single"), `people`, `items` (mảng món trong combo),
 * `note`, `bestSeller` (true/false).
 */

window.RESTAURANTS_DATA = [
  {
    id: "net-hue",
    stt: 1,
    voucher: true,
    name: "Nét Huế",
    cuisine: "Món Việt",
    cuisineDetail: "Ẩm thực Cố Đô Huế",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Hương vị cố đô đậm đà, chuẩn vị Huế xưa",
    emoji: "🍜",
    accent: "#7C2D12",
    accentSoft: "#FEF3C7",
    gradient: ["#9A3412", "#7C2D12"],
    tags: ["Bún bò Huế", "Bánh Huế", "Cơm hến"],
    menu: []
  },
  {
    id: "kfc",
    stt: 2,
    voucher: true,
    name: "KFC",
    cuisine: "Gà rán & Âu",
    cuisineDetail: "Gà rán & Fast Food",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Vị ngon trên từng ngón tay — Gà rán giòn cay chuẩn Mỹ",
    emoji: "🍗",
    accent: "#C8102E",
    accentSoft: "#FEE2E2",
    gradient: ["#DC2626", "#991B1B"],
    tags: ["Gà rán", "Burger", "Combo nhóm"],
    menu: []
  },
  {
    id: "trau-kien-minh",
    stt: 3,
    voucher: true,
    name: "Trâu Kiến Minh",
    cuisine: "Món Việt",
    cuisineDetail: "Đặc sản Thịt Trâu tươi",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Đặc sản trâu tươi giật — Đậm vị truyền thống Việt",
    emoji: "🥩",
    accent: "#92400E",
    accentSoft: "#FEF3C7",
    gradient: ["#B45309", "#78350F"],
    tags: ["Trâu xào", "Lẩu trâu", "Nhậu nhóm"],
    menu: []
  },
  {
    id: "al-frescos",
    stt: 4,
    voucher: true,
    name: "Al Fresco's",
    cuisine: "Gà rán & Âu",
    cuisineDetail: "Pizza, Pasta & BBQ Ribs",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Pizza thủ công, sườn nướng BBQ & Mì Ý chuẩn vị",
    emoji: "🍕",
    accent: "#B91C1C",
    accentSoft: "#FEE2E2",
    gradient: ["#B91C1C", "#7F1D1D"],
    tags: ["Pizza", "Sườn nướng", "Pasta"],
    menu: []
  },
  {
    id: "texas-chicken",
    stt: 5,
    voucher: true,
    name: "Texas Chicken",
    cuisine: "Gà rán & Âu",
    cuisineDetail: "Gà rán giòn & Bánh quy bơ mật ong",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Gà tươi 100% — Giòn rụm đậm đà, bánh quy mật ong trứ danh",
    emoji: "🍗",
    accent: "#D97706",
    accentSoft: "#FEF3C7",
    gradient: ["#EA580C", "#9A3412"],
    tags: ["Gà rán", "Bánh quy bơ", "Burger"],
    menu: []
  },
  {
    id: "mr-dakgalbi",
    stt: 6,
    voucher: true,
    name: "Mr Dakgalbi",
    cuisine: "Hàn & Nhật",
    cuisineDetail: "Gà xào bắp cải phô mai Hàn Quốc",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Gà xào bắp cải kéo sợi phô mai chuẩn vị Seoul",
    emoji: "🥘",
    accent: "#C2410C",
    accentSoft: "#FFEDD5",
    gradient: ["#DC2626", "#9A3412"],
    tags: ["Gà xào phô mai", "Cơm chiên", "Món Hàn"],
    menu: []
  },
  {
    id: "bit-tet-hoe-nhai",
    stt: 7,
    voucher: true,
    name: "Bít tết Hoè Nhai",
    cuisine: "Gà rán & Âu",
    cuisineDetail: "Bít tết chảo gang Hà Nội",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Bít tết chảo gang xèo xèo nóng hổi, bánh mì giòn rụm",
    emoji: "🍳",
    accent: "#78350F",
    accentSoft: "#FEF3C7",
    gradient: ["#92400E", "#451A03"],
    tags: ["Bít tết chảo", "Pate trứng", "Bánh mì"],
    menu: []
  },
  {
    id: "bun-bo-nam-bo",
    stt: 8,
    voucher: true,
    name: "Bún bò Nam bộ",
    cuisine: "Món Việt",
    cuisineDetail: "Bún trộn bò xào truyền thống",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Bún trộn bò xào mềm thơm, hành phi giòn & nước mắm chua ngọt",
    emoji: "🥗",
    accent: "#15803D",
    accentSoft: "#DCFCE7",
    gradient: ["#15803D", "#14532D"],
    tags: ["Bún bò Nam bộ", "Nem rán", "Ăn trưa nhanh"],
    menu: []
  },
  {
    id: "bun-ca-cham-hanh-beo",
    stt: 9,
    voucher: true,
    name: "Bún cá chấm Hạnh béo",
    cuisine: "Món Việt",
    cuisineDetail: "Bún cá giòn & Nước chấm đặc trưng",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Cá chiên vàng giòn rụm, nước chấm chua cay dậy vị",
    emoji: "🐟",
    accent: "#0369A1",
    accentSoft: "#E0F2FE",
    gradient: ["#0284C7", "#0C4A6E"],
    tags: ["Bún cá chấm", "Canh cá", "Ăn trưa"],
    menu: []
  },
  {
    id: "bun-rieu-top-mo-huyen-anh",
    stt: 10,
    voucher: true,
    name: "Bún riêu tóp mỡ Huyền Anh",
    cuisine: "Món Việt",
    cuisineDetail: "Bún riêu cua đồng & Tóp mỡ giòn",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Nước dùng riêu cua thanh ngọt, đầy ắp tóp mỡ & giò tai",
    emoji: "🍲",
    accent: "#BE123C",
    accentSoft: "#FFE4E6",
    gradient: ["#E11D48", "#881337"],
    tags: ["Bún riêu", "Tóp mỡ", "Món nước"],
    menu: []
  },
  {
    id: "freshi",
    stt: 11,
    voucher: true,
    name: "Freshi",
    cuisine: "Tráng miệng & Healthy",
    cuisineDetail: "Healthy Food, Salad & Đồ uống tươi",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Tươi ngon mỗi ngày — Lựa chọn nhẹ nhàng, thanh mát",
    emoji: "🥑",
    accent: "#059669",
    accentSoft: "#D1FAE5",
    gradient: ["#059669", "#065F46"],
    tags: ["Healthy", "Salad", "Nước ép"],
    menu: []
  },
  {
    id: "la-cuon",
    stt: 12,
    voucher: true,
    name: "Là Cuốn",
    cuisine: "Món Việt",
    cuisineDetail: "Món cuốn, Bún ốc, Bún chả & Đặc sản Việt",
    location: "Vincom Ocean Park 1 · Freeship · Bữa trưa (07:00–10:30)",
    phone: "",
    qr: {
      voucher: "./images/voucher-qr-la-cuon.jpeg",
      bank: ""
    },
    slogan: "Đủ vị cuốn tươi thanh mát, bún ốc, bún chả & đặc sản Việt",
    emoji: "🌯",
    accent: "#16A34A",
    accentSoft: "#DCFCE7",
    gradient: ["#16A34A", "#166534"],
    tags: ["Vincom", "Freeship", "Bún ốc", "Bánh tráng cuốn", "Bún chả"],
    menu: [
      { id: 1, section: "single", category: "Món chính", name: "Bún ốc (50k)", price: 50000 },
      { id: 2, section: "single", category: "Món chính", name: "Bún ốc (60k)", price: 60000 },
      { id: 3, section: "single", category: "Món chính", name: "Bún ốc (70k)", price: 70000 },
      { id: 4, section: "single", category: "Món chính", name: "Bánh tráng cuốn thịt quay", price: 100000 },
      { id: 5, section: "single", category: "Món chính", name: "Bánh tôm Hồ Tây", price: 50000 },
      { id: 6, section: "single", category: "Món chính", name: "Nem lụi", price: 90000 },
      { id: 7, section: "single", category: "Món chính", name: "Bún mắm thịt quay", price: 60000 },
      { id: 8, section: "single", category: "Món chính", name: "Bánh bột lọc Huế", price: 50000 },
      { id: 9, section: "single", category: "Món chính", name: "Bún chả (60k)", price: 60000 },
      { id: 10, section: "single", category: "Món chính", name: "Bún chả (70k)", price: 70000 },
      { id: 11, section: "single", category: "Món chính", name: "Nem nướng Nha Trang", price: 60000 },
      { id: 12, section: "single", category: "Món chính", name: "Bún trộn nem nướng", price: 60000 },
      { id: 13, section: "single", category: "Món chính", name: "Bún trộn thịt nướng", price: 60000 },
      { id: 14, section: "single", category: "Món chính", name: "Bún măng mọc", price: 50000 },
      { id: 15, section: "single", category: "Món chính", name: "Bún măng ngan", price: 60000 },
      { id: 16, section: "single", category: "Món chính", name: "Bún măng ngan mọc", price: 70000 }
    ]
  },
  {
    id: "lau-nam-gia-khanh",
    stt: 13,
    voucher: true,
    name: "Lẩu nấm Gia Khánh",
    cuisine: "Lẩu & Nướng",
    cuisineDetail: "Lẩu nấm thiên nhiên bổ dưỡng",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Tinh hoa nấm quý thiên nhiên — Nước dùng ngọt thanh bổ dưỡng",
    emoji: "🍄",
    accent: "#65A30D",
    accentSoft: "#ECFCCB",
    gradient: ["#4D7C0F", "#365314"],
    tags: ["Lẩu nấm", "Nấm quý", "Tiệc nhóm"],
    menu: []
  },
  {
    id: "malatang",
    stt: 14,
    voucher: true,
    name: "Malatang",
    cuisine: "Lẩu & Nướng",
    cuisineDetail: "Lẩu cay Tứ Xuyên tự chọn",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Tự chọn topping yêu thích — Nước dùng tê cay đậm đà",
    emoji: "🌶️",
    accent: "#DC2626",
    accentSoft: "#FEE2E2",
    gradient: ["#DC2626", "#7F1D1D"],
    tags: ["Lẩu tự chọn", "Tê cay", "Topping đa dạng"],
    menu: []
  },
  {
    id: "ramen-buta",
    stt: 15,
    voucher: true,
    name: "Ramen Buta",
    cuisine: "Hàn & Nhật",
    cuisineDetail: "Mì Ramen Tonkotsu Nhật Bản",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Nước dùng ninh xương béo ngậy, thịt xá xíu mềm tan chuẩn Nhật",
    emoji: "🍥",
    accent: "#1E3A8A",
    accentSoft: "#DBEAFE",
    gradient: ["#1D4ED8", "#1E3A8A"],
    tags: ["Ramen", "Gyoza", "Món Nhật"],
    menu: []
  },
  {
    id: "sua-chua-tran-chau-ha-long",
    stt: 16,
    voucher: true,
    name: "Sữa chua trân châu Hạ Long",
    cuisine: "Tráng miệng & Healthy",
    cuisineDetail: "Sữa chua dẻo & Topping trân châu cốt dừa",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Sữa chua mát lạnh sánh mịn kết hợp trân châu cốt dừa nóng hổi",
    emoji: "🍨",
    accent: "#0284C7",
    accentSoft: "#E0F2FE",
    gradient: ["#0EA5E9", "#0369A1"],
    tags: ["Tráng miệng", "Sữa chua", "Ăn vặt"],
    menu: []
  },
  {
    id: "toan-tam",
    stt: 17,
    voucher: true,
    name: "Toàn Tâm",
    cuisine: "Món Việt",
    cuisineDetail: "Ẩm thực Việt truyền thống",
    location: "Tầng 03 & Tầng 04, Vincom Ocean Park 1",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Món ngon tròn vị — Phục vụ chu đáo tận tâm",
    emoji: "🍚",
    accent: "#B45309",
    accentSoft: "#FEF3C7",
    gradient: ["#D97706", "#78350F"],
    tags: ["Cơm Việt", "Ăn trưa văn phòng"],
    menu: []
  },
  {
    id: "won-won",
    stt: 18,
    voucher: true,
    name: "Won Won",
    cuisine: "Hàn & Nhật",
    cuisineDetail: "Korean Noodle & Chicken",
    location: "Tầng 03, Vincom Mega Mall Ocean Park 1",
    phone: "0385 572 330",
    qr: {
      voucher: "./images/voucher-qr-won-won.jpeg",
      bank: ""
    },
    slogan: "More Together - More Delicious · Gà rán & Mì tương đen chuẩn Hàn",
    emoji: "🍗",
    accent: "#B81D24",
    accentSoft: "#FEE2E2",
    gradient: ["#B81D24", "#7F1D1D"],
    tags: ["Gà sốt Hàn", "Mì tương đen", "Combo nhóm", "Combo nhân viên"],
    menu: [
      // ================= MENU COMBO CHÍNH THỨC (10 COMBO) =================
      {
        id: 101,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Signature 1",
        en: "1 - 2 Người · Mì tương đen & Thịt lợn chua ngọt (M)",
        people: "1–2 người",
        bestSeller: true,
        price: 119000,
        items: ["Mì tương đen", "Thịt lợn chua ngọt (size M)"]
      },
      {
        id: 102,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Signature 2",
        en: "1 - 2 Người · Gà signature & Mì tương đen",
        people: "1–2 người",
        bestSeller: false,
        price: 129000,
        items: ["Gà signature", "Mì tương đen"]
      },
      {
        id: 103,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Huyền Thoại",
        en: "2 - 3 Người · Mì tương đen, Thịt chua ngọt & Mì cay VIP",
        people: "2–3 người",
        bestSeller: false,
        price: 199000,
        items: ["Mì tương đen", "Thịt lợn chua ngọt (size L)", "Mì cay VIP"]
      },
      {
        id: 104,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Bạn Thân",
        en: "2 - 3 Người · Mì cay bò xúc xích, Mì tương đen & Gà sốt",
        people: "2–3 người",
        bestSeller: false,
        price: 199000,
        items: ["Mì cay bò xúc xích", "Mì tương đen", "Gà sốt"]
      },
      {
        id: 105,
        section: "combo",
        category: "Menu Combo",
        name: "Combo No Nê",
        en: "2 - 3 Người · Kimbap, Thịt chua ngọt, Gà sốt & Mì tương đen",
        people: "2–3 người",
        bestSeller: false,
        price: 259000,
        items: ["Kimbap xúc xích", "Thịt lợn chua ngọt (size M)", "Gà sốt", "Mì tương đen"]
      },
      {
        id: 106,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Vui Vẻ",
        en: "3 - 4 Người · Mì, Thịt chua ngọt & 3 món ăn vặt",
        people: "3–4 người",
        bestSeller: false,
        price: 249000,
        items: ["Mì tương đen", "Thịt lợn chua ngọt (size M)", "Nem chua rán", "Khoai tây chiên", "Tokbokki chiên lắc phô mai"]
      },
      {
        id: 107,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Gia Đình",
        en: "3 - 4 Người · Kimbap, Cơm trộn, Gà, Nem chua & Mì",
        people: "3–4 người",
        bestSeller: true,
        price: 279000,
        items: ["Kimbap xúc xích", "Cơm trộn heo chiên", "Gà signature", "Nem chua rán", "Mì tương đen"]
      },
      {
        id: 108,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Thòm Thèm",
        en: "3 - 4 Người · Mì tương đen, Thịt chua ngọt, Mì cay & Gà",
        people: "3–4 người",
        bestSeller: true,
        price: 289000,
        items: ["Mì tương đen", "Thịt lợn chua ngọt (size M)", "Mì cay VIP", "Gà sốt"]
      },
      {
        id: 109,
        section: "combo",
        category: "Menu Combo",
        name: "Combo Trải Nghiệm",
        en: "4 - 5 Người · Mì, Miến trộn bò, Thịt chua ngọt & Gà",
        people: "4–5 người",
        bestSeller: true,
        price: 359000,
        items: ["Mì tương đen", "Miến trộn thịt bò", "Thịt lợn chua ngọt (size L)", "Mì cay VIP", "Gà sốt"]
      },
      {
        id: 110,
        section: "combo",
        category: "Menu Combo",
        name: "Combo VIP",
        en: "4 - 5 Người · Đại tiệc 6 món Gà, Mì, Kimbap, Cơm trộn",
        people: "4–5 người",
        bestSeller: false,
        price: 389000,
        items: ["Mì tương đen", "Mì cay VIP", "Gà signature", "Kimbap thịt bò xào", "Cơm trộn gà mắm tỏi", "Thịt lợn chua ngọt (size L)"]
      },

      // ================= MENU MÓN LẺ CHÍNH THỨC (36 MÓN) =================
      // 1. GÀ (7 món)
      { id: 1, section: "single", category: "Gà", name: "Gà signature", en: "Signature Fried Chicken", price: 99000 },
      { id: 2, section: "single", category: "Gà", name: "Gà sốt cay ngọt", en: "Sweet & Spicy Chicken", price: 119000 },
      { id: 3, section: "single", category: "Gà", name: "Gà sốt tương tỏi", en: "Soy Garlic Chicken", price: 119000 },
      { id: 4, section: "single", category: "Gà", name: "Gà sốt kem hành", en: "Creamy Green Onion Chicken", price: 119000 },
      { id: 5, section: "single", category: "Gà", name: "Gà sốt mật ong", en: "Honey Chicken", price: 119000 },
      { id: 6, section: "single", category: "Gà", name: "Gà sốt phô mai", en: "Cheese Sauce Chicken", price: 119000 },
      { id: 7, section: "single", category: "Gà", name: "Gà lắc phô mai", en: "Cheese Shake Chicken", price: 119000 },

      // 2. MÌ, MIẾN (6 món)
      { id: 8, section: "single", category: "Mì, miến", name: "Mì tương đen", en: "Jajangmyeon / Black Bean Noodles", price: 59000 },
      { id: 9, section: "single", category: "Mì, miến", name: "Thịt lợn chua ngọt (size M)", en: "Sweet & Sour Pork (size M)", price: 69000 },
      { id: 10, section: "single", category: "Mì, miến", name: "Thịt lợn chua ngọt (size L)", en: "Sweet & Sour Pork (size L)", price: 89000 },
      { id: 11, section: "single", category: "Mì, miến", name: "Mì cay bò", en: "Spicy Beef Noodles", price: 49000 },
      { id: 12, section: "single", category: "Mì, miến", name: "Mì cay VIP", en: "Spicy Noodles VIP", price: 75000 },
      { id: 13, section: "single", category: "Mì, miến", name: "Miến trộn thịt bò", en: "Stir-fried Glass Noodles with Beef", price: 55000 },

      // 3. KIMBAP (4 món)
      { id: 14, section: "single", category: "Kimbap", name: "Kimbap xúc xích", en: "Sausage Kimbap", price: 35000 },
      { id: 15, section: "single", category: "Kimbap", name: "Kimbap gà chiên", en: "Fried Chicken Kimbap", price: 39000 },
      { id: 16, section: "single", category: "Kimbap", name: "Kimbap thịt bò xào", en: "Stir-fried Beef Kimbap", price: 45000 },
      { id: 17, section: "single", category: "Kimbap", name: "Kimbap heo chiên", en: "Fried Pork Kimbap", price: 45000 },

      // 4. CƠM TRỘN (3 món)
      { id: 18, section: "single", category: "Cơm trộn", name: "Cơm trộn gà mắm tỏi", en: "Garlic Soy Chicken Rice Bowl", price: 55000 },
      { id: 19, section: "single", category: "Cơm trộn", name: "Cơm trộn heo chiên", en: "Fried Pork Rice Bowl", price: 55000 },
      { id: 20, section: "single", category: "Cơm trộn", name: "Cơm trộn thịt bò", en: "Beef Rice Bowl", price: 49000 },

      // 5. MÓN ĂN VẶT (6 món)
      { id: 21, section: "single", category: "Món ăn vặt", name: "Tokbokki", en: "Korean Rice Cakes", price: 45000 },
      { id: 22, section: "single", category: "Món ăn vặt", name: "Tokbokki rose", en: "Rose Tteokbokki", price: 59000 },
      { id: 23, section: "single", category: "Món ăn vặt", name: "Tokbokki chiên lắc phô mai", en: "Cheese Shake Fried Tteokbokki", price: 39000 },
      { id: 24, section: "single", category: "Món ăn vặt", name: "Nem chua rán đặc biệt", en: "Special Fried Fermented Pork Roll", price: 55000 },
      { id: 25, section: "single", category: "Món ăn vặt", name: "Khoai tây chiên", en: "French Fries", price: 39000 },
      { id: 26, section: "single", category: "Món ăn vặt", name: "Khoai tây chiên lắc phô mai", en: "Cheese Shake French Fries", price: 45000 },

      // 6. ĐỒ UỐNG (2 món)
      { id: 27, section: "single", category: "Đồ uống", name: "Coca", en: "Coca Cola", price: 15000 },
      { id: 28, section: "single", category: "Đồ uống", name: "Nước lọc", en: "Bottled Water", price: 10000 },

      // 7. COMBO NHÂN VIÊN (8 suất)
      { id: 29, section: "single", category: "Combo nhân viên", name: "Combo cơm trộn heo chiên", en: "Staff Set · Fried Pork Rice + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 30, section: "single", category: "Combo nhân viên", name: "Combo cơm trộn bò xào", en: "Staff Set · Stir-fried Beef Rice + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 31, section: "single", category: "Combo nhân viên", name: "Combo cơm trộn gà mắm tỏi", en: "Staff Set · Garlic Soy Chicken Rice + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 32, section: "single", category: "Combo nhân viên", name: "Combo cơm trộn gà chiên", en: "Staff Set · Fried Chicken Rice + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 33, section: "single", category: "Combo nhân viên", name: "Combo kimbap bò xào", en: "Staff Set · Beef Kimbap + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 34, section: "single", category: "Combo nhân viên", name: "Combo kimbap xúc xích", en: "Staff Set · Sausage Kimbap + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 35, section: "single", category: "Combo nhân viên", name: "Combo kimbap heo chiên", en: "Staff Set · Fried Pork Kimbap + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 },
      { id: 36, section: "single", category: "Combo nhân viên", name: "Combo kimbap gà chiên", en: "Staff Set · Fried Chicken Kimbap + Drink & Dessert", note: "Kèm sâm dứa, dưa hấu, củ đậu", price: 60000 }
    ]
  },
  {
    id: "pho-bo-pho-co",
    stt: null,
    voucher: false,
    name: "Phở Bò Phố Cổ",
    cuisine: "Món Việt",
    cuisineDetail: "Phở bò truyền thống Hà Nội",
    location: "Quán ăn trưa nhóm · Ngoài danh sách Voucher",
    phone: "",
    qr: {
      voucher: "",
      bank: ""
    },
    slogan: "Nước dùng ninh xương ngọt thanh, phở bò tái chín chuẩn vị Phố Cổ",
    emoji: "🍜",
    accent: "#991B1B",
    accentSoft: "#FEE2E2",
    gradient: ["#991B1B", "#450A0A"],
    tags: ["Phở bò", "Quẩy giòn", "Ăn sáng & trưa"],
    pendingNote: "Chờ bổ sung danh sách món từ sổ Cơm chung (file HTML đã lưu chỉ chứa khung tải ban đầu).",
    menu: []
  }
];
