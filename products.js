/* TechMart — Product Catalog & Rendering */

const PRODUCTS = [
  /* ===== PHONES ===== */
  {
    id: 1, name: "iPhone 15 Pro", brand: "Apple", category: "phones",
    price: 1199, originalPrice: 1299, rating: 4.8, reviews: 2847,
    image: "https://picsum.photos/seed/tm001/400/400",
    images: ["https://picsum.photos/seed/tm001a/400/400","https://picsum.photos/seed/tm001b/400/400","https://picsum.photos/seed/tm001c/400/400","https://picsum.photos/seed/tm001d/400/400"],
    badge: "New", featured: true, trending: true, flashSale: false, inStock: true,
    colors: ["Natural Titanium","Blue Titanium","White Titanium","Black Titanium"],
    storage: ["128GB","256GB","512GB","1TB"],
    description: "The iPhone 15 Pro features the most advanced chip ever in a smartphone — A17 Pro. A new pro camera system with 3x Telephoto, Action button, and the lightest Pro design ever with titanium.",
    specs: { "Display": "6.1\" Super Retina XDR OLED 60Hz", "Processor": "Apple A17 Pro (3nm)", "RAM": "8GB LPDDR5", "Storage": "256GB NVMe", "Main Camera": "48MP ProCamera + 12MP UW + 12MP 3x", "Front Camera": "12MP TrueDepth", "Battery": "3274 mAh / 20W Fast Charge", "OS": "iOS 17", "Weight": "187g", "Water Resistance": "IP68" }
  },
  {
    id: 2, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "phones",
    price: 1299, originalPrice: 1399, rating: 4.7, reviews: 1923,
    image: "https://picsum.photos/seed/tm002/400/400",
    images: ["https://picsum.photos/seed/tm002a/400/400","https://picsum.photos/seed/tm002b/400/400","https://picsum.photos/seed/tm002c/400/400","https://picsum.photos/seed/tm002d/400/400"],
    badge: "Hot", featured: true, trending: true, flashSale: true, inStock: true,
    colors: ["Titanium Black","Titanium Gray","Titanium Violet","Titanium Yellow"],
    storage: ["256GB","512GB","1TB"],
    description: "Galaxy S24 Ultra with built-in S Pen, Galaxy AI, and a 200MP ProVisual Engine. The most capable Galaxy ever with Snapdragon 8 Gen 3 for Galaxy.",
    specs: { "Display": "6.8\" Dynamic AMOLED 2X 120Hz", "Processor": "Snapdragon 8 Gen 3 for Galaxy", "RAM": "12GB LPDDR5X", "Storage": "256GB UFS 4.0", "Main Camera": "200MP Main + 12MP UW + 50MP 5x + 10MP 3x", "Front Camera": "12MP", "Battery": "5000 mAh / 45W Fast Charge", "OS": "Android 14 / One UI 6.1", "Weight": "232g", "Water Resistance": "IP68" }
  },
  {
    id: 3, name: "Google Pixel 8 Pro", brand: "Google", category: "phones",
    price: 899, originalPrice: 999, rating: 4.6, reviews: 1456,
    image: "https://picsum.photos/seed/tm003/400/400",
    images: ["https://picsum.photos/seed/tm003a/400/400","https://picsum.photos/seed/tm003b/400/400","https://picsum.photos/seed/tm003c/400/400","https://picsum.photos/seed/tm003d/400/400"],
    badge: "Sale", featured: false, trending: true, flashSale: false, inStock: true,
    colors: ["Obsidian","Porcelain","Bay","Rose Quartz"],
    storage: ["128GB","256GB","512GB","1TB"],
    description: "Google Pixel 8 Pro with Google AI built in. Experience Magic Eraser, Photo Unblur, Best Take, and seven years of OS updates with the powerful Google Tensor G3.",
    specs: { "Display": "6.7\" LTPO OLED 120Hz", "Processor": "Google Tensor G3", "RAM": "12GB LPDDR5", "Storage": "128GB UFS 3.1", "Main Camera": "50MP Main + 48MP UW + 48MP 5x", "Front Camera": "10.5MP", "Battery": "5050 mAh / 30W Fast Charge", "OS": "Android 14", "Weight": "213g", "Water Resistance": "IP68" }
  },
  {
    id: 4, name: "OnePlus 12", brand: "OnePlus", category: "phones",
    price: 799, originalPrice: 899, rating: 4.5, reviews: 876,
    image: "https://picsum.photos/seed/tm004/400/400",
    images: ["https://picsum.photos/seed/tm004a/400/400","https://picsum.photos/seed/tm004b/400/400","https://picsum.photos/seed/tm004c/400/400","https://picsum.photos/seed/tm004d/400/400"],
    badge: null, featured: false, trending: false, flashSale: true, inStock: true,
    colors: ["Silky Black","Flowy Emerald"],
    storage: ["256GB","512GB"],
    description: "OnePlus 12 delivers raw flagship performance with Snapdragon 8 Gen 3, Hasselblad-tuned cameras, 100W SUPERVOOC charging, and a vibrant 120Hz LTPO display.",
    specs: { "Display": "6.82\" LTPO AMOLED 1-120Hz", "Processor": "Snapdragon 8 Gen 3", "RAM": "12GB LPDDR5X", "Storage": "256GB UFS 4.0", "Main Camera": "50MP Hasselblad + 64MP Periscope + 48MP UW", "Front Camera": "32MP", "Battery": "5400 mAh / 100W SUPERVOOC + 50W Wireless", "OS": "Android 14 / OxygenOS 14", "Weight": "220g", "Water Resistance": "IP65" }
  },
  {
    id: 5, name: "Xiaomi 14 Ultra", brand: "Xiaomi", category: "phones",
    price: 699, originalPrice: 799, rating: 4.4, reviews: 654,
    image: "https://picsum.photos/seed/tm005/400/400",
    images: ["https://picsum.photos/seed/tm005a/400/400","https://picsum.photos/seed/tm005b/400/400","https://picsum.photos/seed/tm005c/400/400","https://picsum.photos/seed/tm005d/400/400"],
    badge: "Sale", featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["Black","White"],
    storage: ["256GB","512GB"],
    description: "Xiaomi 14 Ultra with Leica professional photography system featuring a 1-inch type main sensor, variable aperture, and Snapdragon 8 Gen 3 for exceptional performance.",
    specs: { "Display": "6.73\" LTPO AMOLED 120Hz", "Processor": "Snapdragon 8 Gen 3", "RAM": "16GB LPDDR5X", "Storage": "256GB UFS 4.0", "Main Camera": "50MP Leica 1\" + 50MP UW + 50MP 3.2x + 50MP 5x", "Front Camera": "32MP", "Battery": "5000 mAh / 90W Wired + 80W Wireless", "OS": "Android 14 / HyperOS", "Weight": "229g", "Water Resistance": "IP68" }
  },
  {
    id: 6, name: "Samsung Galaxy A55 5G", brand: "Samsung", category: "phones",
    price: 449, originalPrice: 499, rating: 4.3, reviews: 1234,
    image: "https://picsum.photos/seed/tm006/400/400",
    images: ["https://picsum.photos/seed/tm006a/400/400","https://picsum.photos/seed/tm006b/400/400","https://picsum.photos/seed/tm006c/400/400","https://picsum.photos/seed/tm006d/400/400"],
    badge: null, featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["Awesome Navy","Awesome Ice Blue","Awesome Lilac"],
    storage: ["128GB","256GB"],
    description: "Samsung Galaxy A55 5G brings premium features to the mid-range: IP67 water resistance, 120Hz Super AMOLED display, and a 50MP triple camera system.",
    specs: { "Display": "6.6\" Super AMOLED 120Hz", "Processor": "Exynos 1480", "RAM": "8GB LPDDR4X", "Storage": "128GB UFS 2.2", "Main Camera": "50MP + 12MP UW + 5MP Macro", "Front Camera": "32MP", "Battery": "5000 mAh / 25W Fast Charge", "OS": "Android 14 / One UI 6.1", "Weight": "213g", "Water Resistance": "IP67" }
  },

  /* ===== LAPTOPS ===== */
  {
    id: 7, name: "MacBook Pro 16\" M3 Max", brand: "Apple", category: "laptops",
    price: 2499, originalPrice: 2699, rating: 4.9, reviews: 3241,
    image: "https://picsum.photos/seed/tm007/400/400",
    images: ["https://picsum.photos/seed/tm007a/400/400","https://picsum.photos/seed/tm007b/400/400","https://picsum.photos/seed/tm007c/400/400","https://picsum.photos/seed/tm007d/400/400"],
    badge: "New", featured: true, trending: true, flashSale: false, inStock: true,
    colors: ["Space Black","Silver"],
    storage: ["512GB SSD","1TB SSD","2TB SSD","4TB SSD"],
    description: "MacBook Pro 16\" with M3 Max chip delivers extraordinary performance — up to 40-core GPU, 128GB unified memory, up to 22 hours battery life, and Liquid Retina XDR display.",
    specs: { "Display": "16.2\" Liquid Retina XDR 120Hz ProMotion", "Processor": "Apple M3 Max (16-core CPU)", "RAM": "36GB Unified Memory", "Storage": "512GB NVMe SSD", "GPU": "Up to 40-core GPU", "Battery": "100Wh / Up to 22 hours", "OS": "macOS Sonoma", "Weight": "2.14 kg", "Ports": "3x Thunderbolt 4, HDMI 2.1, SD, MagSafe 3" }
  },
  {
    id: 8, name: "Dell XPS 15 (9530)", brand: "Dell", category: "laptops",
    price: 1799, originalPrice: 1999, rating: 4.7, reviews: 2134,
    image: "https://picsum.photos/seed/tm008/400/400",
    images: ["https://picsum.photos/seed/tm008a/400/400","https://picsum.photos/seed/tm008b/400/400","https://picsum.photos/seed/tm008c/400/400","https://picsum.photos/seed/tm008d/400/400"],
    badge: "Hot", featured: true, trending: false, flashSale: true, inStock: true,
    colors: ["Platinum Silver","Frost White"],
    storage: ["512GB SSD","1TB SSD","2TB SSD"],
    description: "Dell XPS 15 9530 with Intel Core i9-13900H, NVIDIA RTX 4070 8GB, and a stunning 3.5K OLED InfinityEdge touch display. Premium CNC-machined aluminum chassis.",
    specs: { "Display": "15.6\" 3.5K OLED Touch InfinityEdge 60Hz", "Processor": "Intel Core i9-13900H (24-core)", "RAM": "32GB DDR5 4800MHz", "Storage": "1TB PCIe NVMe SSD", "GPU": "NVIDIA GeForce RTX 4070 8GB", "Battery": "86Wh / Up to 13 hours", "OS": "Windows 11 Home", "Weight": "1.86 kg", "Ports": "2x Thunderbolt 4, USB-A, SD, Audio" }
  },
  {
    id: 9, name: "ASUS ROG Strix G16 2024", brand: "ASUS", category: "laptops",
    price: 1399, originalPrice: 1599, rating: 4.6, reviews: 1567,
    image: "https://picsum.photos/seed/tm009/400/400",
    images: ["https://picsum.photos/seed/tm009a/400/400","https://picsum.photos/seed/tm009b/400/400","https://picsum.photos/seed/tm009c/400/400","https://picsum.photos/seed/tm009d/400/400"],
    badge: "Sale", featured: false, trending: true, flashSale: false, inStock: true,
    colors: ["Eclipse Gray","Volt Green"],
    storage: ["512GB SSD","1TB SSD","2TB SSD"],
    description: "ASUS ROG Strix G16 2024 gaming laptop with Intel Core i9-14900HX and NVIDIA RTX 4090 16GB for desktop-level gaming performance. 240Hz QHD+ display.",
    specs: { "Display": "16\" QHD+ 2560×1600 240Hz IPS", "Processor": "Intel Core i9-14900HX (24-core)", "RAM": "32GB DDR5 4800MHz", "Storage": "1TB PCIe 4.0 NVMe SSD", "GPU": "NVIDIA RTX 4090 16GB", "Battery": "90Wh", "OS": "Windows 11 Home", "Weight": "2.5 kg", "Cooling": "ROG Intelligent Cooling + Tri-fan" }
  },
  {
    id: 10, name: "HP Spectre x360 14", brand: "HP", category: "laptops",
    price: 1299, originalPrice: 1499, rating: 4.5, reviews: 1234,
    image: "https://picsum.photos/seed/tm010/400/400",
    images: ["https://picsum.photos/seed/tm010a/400/400","https://picsum.photos/seed/tm010b/400/400","https://picsum.photos/seed/tm010c/400/400","https://picsum.photos/seed/tm010d/400/400"],
    badge: null, featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["Nightfall Black","Poseidon Blue"],
    storage: ["512GB SSD","1TB SSD","2TB SSD"],
    description: "HP Spectre x360 14 2-in-1 with Intel Evo platform, 3K2K OLED touch display, built-in AI features, and 360° hinge for versatile use in any mode.",
    specs: { "Display": "14\" 3K2K OLED Touch 120Hz", "Processor": "Intel Core Ultra 7 155H", "RAM": "32GB LPDDR5x", "Storage": "2TB PCIe NVMe SSD", "GPU": "Intel Arc Graphics", "Battery": "83Wh / Up to 17 hours", "OS": "Windows 11 Home", "Weight": "1.41 kg", "Type": "2-in-1 Convertible + Active Pen" }
  },
  {
    id: 11, name: "Lenovo ThinkPad X1 Carbon Gen 12", brand: "Lenovo", category: "laptops",
    price: 1599, originalPrice: 1799, rating: 4.8, reviews: 2345,
    image: "https://picsum.photos/seed/tm011/400/400",
    images: ["https://picsum.photos/seed/tm011a/400/400","https://picsum.photos/seed/tm011b/400/400","https://picsum.photos/seed/tm011c/400/400","https://picsum.photos/seed/tm011d/400/400"],
    badge: null, featured: true, trending: false, flashSale: false, inStock: true,
    colors: ["Deep Black"],
    storage: ["512GB SSD","1TB SSD","2TB SSD"],
    description: "ThinkPad X1 Carbon Gen 12 — the world's lightest 14\" business laptop at 1.12 kg. Intel Core Ultra, 2.8K OLED display, and MIL-SPEC durability for professionals.",
    specs: { "Display": "14\" 2.8K OLED Touch 120Hz", "Processor": "Intel Core Ultra 7 165U", "RAM": "32GB LPDDR5x", "Storage": "1TB PCIe NVMe SSD", "GPU": "Intel Arc Graphics", "Battery": "57Wh / Up to 15 hours", "OS": "Windows 11 Pro", "Weight": "1.12 kg", "Security": "Fingerprint + IR Camera + TPM 2.0" }
  },
  {
    id: 12, name: "Acer Swift 5 SF514-57", brand: "Acer", category: "laptops",
    price: 899, originalPrice: 999, rating: 4.3, reviews: 876,
    image: "https://picsum.photos/seed/tm012/400/400",
    images: ["https://picsum.photos/seed/tm012a/400/400","https://picsum.photos/seed/tm012b/400/400","https://picsum.photos/seed/tm012c/400/400","https://picsum.photos/seed/tm012d/400/400"],
    badge: "Sale", featured: false, trending: false, flashSale: true, inStock: true,
    colors: ["Steam Blue","Mist Green"],
    storage: ["512GB SSD","1TB SSD"],
    description: "Acer Swift 5 ultra-lightweight laptop under 1kg with Intel Core Ultra processor, stunning 2.8K OLED display, and all-day battery in a featherlight chassis.",
    specs: { "Display": "14\" 2.8K OLED 90Hz", "Processor": "Intel Core Ultra 5 125U", "RAM": "16GB LPDDR5", "Storage": "512GB PCIe SSD", "GPU": "Intel Arc Graphics", "Battery": "65Wh / Up to 12 hours", "OS": "Windows 11 Home", "Weight": "0.98 kg", "Biometrics": "Fingerprint Reader" }
  },

  /* ===== ACCESSORIES ===== */
  {
    id: 13, name: "AirPods Pro (3rd Gen)", brand: "Apple", category: "accessories",
    price: 249, originalPrice: 279, rating: 4.8, reviews: 4521,
    image: "https://picsum.photos/seed/tm013/400/400",
    images: ["https://picsum.photos/seed/tm013a/400/400","https://picsum.photos/seed/tm013b/400/400","https://picsum.photos/seed/tm013c/400/400","https://picsum.photos/seed/tm013d/400/400"],
    badge: "New", featured: true, trending: true, flashSale: false, inStock: true,
    colors: ["White"],
    storage: [],
    description: "AirPods Pro 3 with H2 chip delivers industry-leading Active Noise Cancellation, Adaptive Audio that adjusts to your environment, and a new USB-C charging case.",
    specs: { "Chip": "Apple H2", "ANC": "Up to 2x more than AirPods Pro 2", "Modes": "ANC + Transparency + Adaptive + Off", "Battery": "6 hrs earbuds / 30 hrs with case", "Charging": "MagSafe / USB-C / Qi", "Codec": "AAC + Apple Lossless (ALAC)", "Connectivity": "Bluetooth 5.3", "Water Resistance": "IPX4 (earbuds + case)" }
  },
  {
    id: 14, name: "Sony WH-1000XM5", brand: "Sony", category: "accessories",
    price: 349, originalPrice: 399, rating: 4.9, reviews: 5123,
    image: "https://picsum.photos/seed/tm014/400/400",
    images: ["https://picsum.photos/seed/tm014a/400/400","https://picsum.photos/seed/tm014b/400/400","https://picsum.photos/seed/tm014c/400/400","https://picsum.photos/seed/tm014d/400/400"],
    badge: "Best Seller", featured: true, trending: true, flashSale: false, inStock: true,
    colors: ["Black","Platinum Silver","Midnight Blue"],
    storage: [],
    description: "Sony WH-1000XM5 — industry-leading noise cancellation with 8 microphones. Up to 30 hours battery, multipoint connection, and crystal-clear call quality with Speak-to-Chat.",
    specs: { "Driver": "30mm Carbon Fiber Composite", "ANC": "8 Mics + HD Noise Cancelling Processor QN2", "Battery": "30 hrs / 3 min charge = 3 hrs", "Charging": "USB-C (3.5 hours full)", "Connectivity": "Bluetooth 5.2 + 3.5mm analog", "Codec": "LDAC, AAC, SBC", "Weight": "250g", "Extra": "Multipoint (2 devices), Speak-to-Chat, Precise Voice Pickup" }
  },
  {
    id: 15, name: "Samsung Galaxy Watch 6 Classic", brand: "Samsung", category: "accessories",
    price: 299, originalPrice: 349, rating: 4.5, reviews: 987,
    image: "https://picsum.photos/seed/tm015/400/400",
    images: ["https://picsum.photos/seed/tm015a/400/400","https://picsum.photos/seed/tm015b/400/400","https://picsum.photos/seed/tm015c/400/400","https://picsum.photos/seed/tm015d/400/400"],
    badge: null, featured: false, trending: true, flashSale: false, inStock: true,
    colors: ["Black 47mm","Silver 47mm","Black 43mm","Silver 43mm"],
    storage: [],
    description: "Samsung Galaxy Watch 6 Classic with iconic rotating bezel, Advanced Health Monitoring including ECG and Blood Glucose Monitoring, running Wear OS 4 with One UI Watch.",
    specs: { "Display": "1.5\" Super AMOLED 480×480", "Processor": "Exynos W930 Dual-core 1.4GHz", "RAM": "2GB", "Storage": "16GB", "Battery": "425mAh / Up to 40 hours", "Water Resistance": "5ATM + IP68 + MIL-STD-810H", "OS": "Wear OS 4.0 + One UI Watch 6", "Sensors": "BioActive (ECG, SpO2, Body Composition, Skin Temp)" }
  },
  {
    id: 16, name: "Logitech MX Keys S", brand: "Logitech", category: "accessories",
    price: 119, originalPrice: 139, rating: 4.7, reviews: 2341,
    image: "https://picsum.photos/seed/tm016/400/400",
    images: ["https://picsum.photos/seed/tm016a/400/400","https://picsum.photos/seed/tm016b/400/400","https://picsum.photos/seed/tm016c/400/400","https://picsum.photos/seed/tm016d/400/400"],
    badge: null, featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["Pale Gray","Graphite"],
    storage: [],
    description: "Logitech MX Keys S — advanced wireless keyboard with smart backlighting that adjusts to ambient light, USB-C quick charge, and connect up to 3 devices instantly.",
    specs: { "Type": "Full-size wireless keyboard", "Keys": "107 keys + smart backlighting", "Battery": "10 days backlit / 5 months without", "Charging": "USB-C (4 hours full)", "Connectivity": "Bluetooth 5.0 + Logi Bolt USB Receiver", "Multi-Device": "3 devices Easy-Switch", "Compatibility": "Windows, macOS, Linux, iOS, Android", "Weight": "810g" }
  },
  {
    id: 17, name: "Anker PowerCore 26800 PD", brand: "Anker", category: "accessories",
    price: 69, originalPrice: 89, rating: 4.6, reviews: 3456,
    image: "https://picsum.photos/seed/tm017/400/400",
    images: ["https://picsum.photos/seed/tm017a/400/400","https://picsum.photos/seed/tm017b/400/400","https://picsum.photos/seed/tm017c/400/400","https://picsum.photos/seed/tm017d/400/400"],
    badge: "Sale", featured: false, trending: false, flashSale: true, inStock: true,
    colors: ["Black"],
    storage: [],
    description: "Anker PowerCore 26800 PD — 26800mAh portable charger with 65W USB-C Power Delivery output. Charge a laptop and phone simultaneously with trickle-charging mode for earbuds.",
    specs: { "Capacity": "26800 mAh (96.5Wh)", "USB-C Output": "65W Power Delivery (laptop-ready)", "USB-A Output": "18W Quick Charge 3.0", "Input": "45W USB-C (8 hrs to full)", "Ports": "1× USB-C + 2× USB-A", "Weight": "502g", "Dimensions": "160 × 79 × 22mm", "Safety": "PowerIQ 3.0, VoltageBoost, MultiProtect" }
  },
  {
    id: 18, name: "Razer DeathAdder V3 HyperSpeed", brand: "Razer", category: "accessories",
    price: 89, originalPrice: 99, rating: 4.7, reviews: 1876,
    image: "https://picsum.photos/seed/tm018/400/400",
    images: ["https://picsum.photos/seed/tm018a/400/400","https://picsum.photos/seed/tm018b/400/400","https://picsum.photos/seed/tm018c/400/400","https://picsum.photos/seed/tm018d/400/400"],
    badge: null, featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["Black"],
    storage: [],
    description: "Razer DeathAdder V3 HyperSpeed — ultra-lightweight wireless gaming mouse at 71g. Focus Pro 30K optical sensor with 4000Hz HyperPolling for unmatched responsiveness.",
    specs: { "Sensor": "Razer Focus Pro 30K Optical", "DPI": "100–30,000 DPI (50 DPI steps)", "Polling Rate": "4000 Hz HyperPolling (USB) / 1000 Hz wireless", "Battery": "Up to 300 hours", "Connectivity": "HyperSpeed Wireless 2.4GHz + USB-C", "Buttons": "6 programmable buttons + scroll wheel", "Weight": "71g", "Switches": "Razer Gen-3 Optical (90M clicks)" }
  },
  {
    id: 19, name: "Apple MagSafe Charger 15W", brand: "Apple", category: "accessories",
    price: 49, originalPrice: 59, rating: 4.4, reviews: 2134,
    image: "https://picsum.photos/seed/tm019/400/400",
    images: ["https://picsum.photos/seed/tm019a/400/400","https://picsum.photos/seed/tm019b/400/400","https://picsum.photos/seed/tm019c/400/400","https://picsum.photos/seed/tm019d/400/400"],
    badge: null, featured: false, trending: false, flashSale: false, inStock: true,
    colors: ["White"],
    storage: [],
    description: "Apple MagSafe Charger delivers 15W fast wireless charging with perfect magnetic alignment for iPhone 12 and later. Compatible with all Qi-enabled devices too.",
    specs: { "Power Output": "15W for iPhone 12+, 7.5W for other iPhones, 5W Qi", "Compatibility": "iPhone 12/13/14/15 series, AirPods with MagSafe", "Cable Length": "1 meter braided", "Connector": "USB-C (20W+ adapter sold separately)", "Technology": "Magnetic alignment array", "Weight": "38g" }
  },
  {
    id: 20, name: "Ugreen Revodok Pro 212 (12-in-1)", brand: "Ugreen", category: "accessories",
    price: 79, originalPrice: 99, rating: 4.5, reviews: 1543,
    image: "https://picsum.photos/seed/tm020/400/400",
    images: ["https://picsum.photos/seed/tm020a/400/400","https://picsum.photos/seed/tm020b/400/400","https://picsum.photos/seed/tm020c/400/400","https://picsum.photos/seed/tm020d/400/400"],
    badge: "Sale", featured: false, trending: false, flashSale: true, inStock: true,
    colors: ["Space Gray"],
    storage: [],
    description: "Ugreen Revodok Pro 212 — 12-in-1 USB-C hub with 4K HDMI, 1Gbps Ethernet, 100W PD pass-through, SD/TF card readers, and 4× USB-A ports in a sleek aluminum body.",
    specs: { "Ports": "4× USB-A 3.2 + 2× USB-C + HDMI + DP + SD/TF + RJ45 + Audio", "HDMI": "4K@60Hz", "DisplayPort": "4K@60Hz", "Ethernet": "1Gbps RJ45", "PD Charging": "100W Pass-through", "SD Card": "UHS-I up to 104MB/s", "Material": "CNC Aluminum alloy", "Weight": "180g" }
  }
];

/* ===== Helper Functions ===== */

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price);
}

function getDiscount(price, original) {
  if (!original || original <= price) return 0;
  return Math.round((1 - price / original) * 100);
}

function getStarHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  const starPath = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
  let html = '';
  for (let i = 0; i < full; i++)
    html += `<svg class="w-3.5 h-3.5 star-fill" viewBox="0 0 24 24"><path d="${starPath}"/></svg>`;
  if (half)
    html += `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" style="color:#f59e0b"><defs><linearGradient id="hg"><stop offset="50%" stop-color="#f59e0b"/><stop offset="50%" stop-color="#d1d5db"/></linearGradient></defs><path d="${starPath}" fill="url(#hg)"/></svg>`;
  for (let i = 0; i < empty; i++)
    html += `<svg class="w-3.5 h-3.5 star-empty" viewBox="0 0 24 24"><path d="${starPath}"/></svg>`;
  return html;
}

function getBadgeClass(badge) {
  const map = { 'New': 'bg-blue-500', 'Hot': 'bg-red-500', 'Sale': 'bg-orange-500', 'Best Seller': 'bg-green-600' };
  return map[badge] || 'bg-slate-500';
}

function renderProductCard(product, index = 0) {
  const wishlist = getWishlist();
  const cart = getCart();
  const isWished = wishlist.some(w => w.id === product.id);
  const inCart = cart.some(c => c.id === product.id);
  const discount = getDiscount(product.price, product.originalPrice);

  return `
  <div class="product-card group relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden flex flex-col"
       style="animation-delay:${index * 0.06}s"
       onclick="window.location.href='product-details.html?id=${product.id}'"
       role="button" tabindex="0">
    ${product.badge ? `<div class="absolute top-3 left-3 z-10"><span class="px-2.5 py-1 text-xs font-bold rounded-lg text-white ${getBadgeClass(product.badge)}">${product.badge}</span></div>` : ''}
    <button class="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform ${isWished ? 'wishlist-active' : ''}"
            onclick="event.stopPropagation();toggleWishlist(${product.id},this)"
            data-id="${product.id}" aria-label="Wishlist">
      <svg class="w-4 h-4 ${isWished ? 'text-red-500 fill-red-500' : 'text-gray-400 dark:text-gray-300'}" viewBox="0 0 24 24" stroke="currentColor" fill="${isWished ? 'currentColor' : 'none'}" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    </button>
    <div class="relative overflow-hidden bg-gray-50 dark:bg-slate-700 aspect-square">
      <img src="${product.image}" alt="${product.name}" class="product-img w-full h-full object-cover" loading="lazy"
           onerror="this.src='https://placehold.co/400x400/e2e8f0/94a3b8?text=${encodeURIComponent(product.brand)}'">
      ${discount > 0 ? `<div class="absolute bottom-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">${discount}% OFF</div>` : ''}
    </div>
    <div class="p-4 flex flex-col flex-1">
      <p class="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">${product.brand}</p>
      <h3 class="font-semibold text-gray-900 dark:text-white text-sm leading-snug line-clamp-2 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex-1">${product.name}</h3>
      <div class="flex items-center gap-1.5 mb-3">
        <div class="flex items-center gap-0.5">${getStarHTML(product.rating)}</div>
        <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">${product.rating}</span>
        <span class="text-xs text-gray-400 dark:text-gray-500">(${product.reviews.toLocaleString()})</span>
      </div>
      <div class="flex items-baseline gap-2 mb-4">
        <span class="text-xl font-bold text-gray-900 dark:text-white">${formatPrice(product.price)}</span>
        ${product.originalPrice > product.price ? `<span class="text-sm text-gray-400 line-through">${formatPrice(product.originalPrice)}</span>` : ''}
      </div>
      <button class="add-btn w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${inCart ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-700' : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'}"
              onclick="event.stopPropagation();${inCart ? `window.location.href='cart.html'` : `handleAddToCart(${product.id},this)`}">
        ${inCart
          ? `<span class="flex items-center justify-center gap-2"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>In Cart</span>`
          : `<span class="flex items-center justify-center gap-2"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-4H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>Add to Cart</span>`
        }
      </button>
    </div>
  </div>`;
}

function renderSkeletonCard() {
  return `
  <div class="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 overflow-hidden">
    <div class="skeleton aspect-square"></div>
    <div class="p-4 space-y-3">
      <div class="skeleton h-3 w-1/3 rounded"></div>
      <div class="skeleton h-4 w-full rounded"></div>
      <div class="skeleton h-4 w-3/4 rounded"></div>
      <div class="skeleton h-3 w-1/2 rounded"></div>
      <div class="skeleton h-10 w-full rounded-xl mt-2"></div>
    </div>
  </div>`;
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function filterProducts(opts = {}) {
  let list = [...PRODUCTS];
  if (opts.category) list = list.filter(p => p.category === opts.category);
  if (opts.brand && opts.brand.length) list = list.filter(p => opts.brand.includes(p.brand));
  if (opts.minPrice != null) list = list.filter(p => p.price >= opts.minPrice);
  if (opts.maxPrice != null) list = list.filter(p => p.price <= opts.maxPrice);
  if (opts.rating) list = list.filter(p => p.rating >= opts.rating);
  if (opts.search) {
    const q = opts.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (opts.featured) list = list.filter(p => p.featured);
  if (opts.trending) list = list.filter(p => p.trending);
  if (opts.flashSale) list = list.filter(p => p.flashSale);

  switch (opts.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    case 'newest': list.sort((a, b) => b.id - a.id); break;
    default: list.sort((a, b) => b.reviews - a.reviews);
  }
  return list;
}

/* ===== Wishlist ===== */
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('tm_wishlist') || '[]'); } catch { return []; }
}
function saveWishlist(list) { localStorage.setItem('tm_wishlist', JSON.stringify(list)); }

function toggleWishlist(id, btn) {
  const product = getProductById(id);
  if (!product) return;
  let list = getWishlist();
  const idx = list.findIndex(w => w.id === id);
  if (idx >= 0) {
    list.splice(idx, 1);
    showToast(`Removed from wishlist`, 'info');
    if (btn) { btn.classList.remove('wishlist-active'); btn.querySelector('svg').setAttribute('fill', 'none'); btn.querySelector('svg').classList.remove('text-red-500', 'fill-red-500'); btn.querySelector('svg').classList.add('text-gray-400'); }
  } else {
    list.push({ id: product.id, name: product.name, price: product.price, image: product.image, brand: product.brand });
    showToast(`Added to wishlist`, 'success');
    if (btn) { btn.classList.add('wishlist-active'); btn.querySelector('svg').setAttribute('fill', 'currentColor'); btn.querySelector('svg').classList.add('text-red-500', 'fill-red-500'); btn.querySelector('svg').classList.remove('text-gray-400'); }
  }
  saveWishlist(list);
  updateWishlistBadge();
}

function updateWishlistBadge() {
  const count = getWishlist().length;
  document.querySelectorAll('.wishlist-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

/* ===== Add to Cart (from card) ===== */
function handleAddToCart(id, btn) {
  const product = getProductById(id);
  if (!product) return;
  addToCart(product, 1);
  showToast(`${product.name} added to cart!`, 'success');
  if (btn) {
    btn.innerHTML = `<span class="flex items-center justify-center gap-2"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>In Cart</span>`;
    btn.className = btn.className.replace('bg-blue-600 hover:bg-blue-700 text-white', 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-700');
    btn.onclick = (e) => { e.stopPropagation(); window.location.href = 'cart.html'; };
  }
}
