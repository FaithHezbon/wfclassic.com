import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  {
    id: 1, name: "Women's Clothing", icon: "👗",
    subcategories: ["Dresses", "Underwears", "Jumpsuit", "Jeans", "Hoodie & Sweatshirts", "Wool & Blend Coats", "Pants Sets", "Outerwears", "Shirts & Blouses", "Skirts", "Long Dresses", "Shorts", "Tees", "Pajamas", "Bathrobes", "Palazzo Pants"]
  },
  {
    id: 2, name: "Apparels & Accessories", icon: "⌚",
    subcategories: ["Watches", "Gloves", "Scarves", "Hats", "Belts", "Caps", "Socks", "Body Stockings", "Dust Coat", "Skullies & Beanies", "Mannequin Full Body", "Women Necklace", "Sunglasses"]
  },
  {
    id: 3, name: "Shoes", icon: "👟",
    subcategories: ["Men Shoes", "Women Shoes", "Canvas", "Sneakers", "Heeled Sandals", "Leather Sandals", "Outdoor Boots", "Safety Boots", "Wedge Heels", "Leather Boots", "Military Boots", "Casual Sneakers", "Sports Sneakers", "Skateboards", "PVC Sandals", "Flip Flop", "Mary Janes", "Air Force Shoes", "Air Max Shoes", "Air Jordan Shoes", "Puma", "Adidas", "Official Shoes", "Timber Shoes", "Nike Air Shoe"]
  },
  {
    id: 4, name: "Luggage & Bags", icon: "🎒",
    subcategories: ["Backpack", "Laptop Bag", "Tote Bag", "Middle Size Luggages", "Crochet Shoulder Bag", "Boston Bag", "Pillow Bag", "Square Bag", "Saddle Bag", "Large Size Luggages", "Satchel Bag", "Customized Wallet & Card Holder", "Briefcase", "Camera Bag", "Clutch Bag", "School Bag", "Sport Bag", "Shoulder Bag", "Shopping Bag", "Storage Bag", "Tool Bag", "Travel Bag", "Waist Bag", "Watch Box", "Rolling Suitcase"]
  },
  {
    id: 5, name: "Children's Apparels", icon: "🧒",
    subcategories: ["Baby Bodysuits", "Baby One Piece Romper", "Baby Pant Set", "Bunting Bag", "Swaddling Blanket", "Children's Sweater", "Children's Apron", "Children's Coat", "Children's Down Jacket", "Children's Hoodie", "Children's Overall", "Children's Pajamas", "Children's Suit", "Children's School Uniform", "Children's Vest", "Girl's Skirts", "Boys Top", "Boys Shirts", "Girls Top", "Girls Shirts & Tees", "Boy's Underwear", "Girls Underwear", "Children's Shoes", "Children's Boots", "Baby's Socks", "Children's Hats", "Children T-Shirts", "Boys Jeans", "Boys Khaki"]
  },
  {
    id: 6, name: "Men's Clothing", icon: "👔",
    subcategories: ["Pants", "Sweaters", "Jackets", "Down Jackets", "Shorts", "Blazers & Suits", "Sets", "Shirts"]
  }
];

const PRODUCTS = [
  { id: 1, name: "Premium A-Line Dress", category: 1, subcategory: "Dresses", price: 12.50, moq: 50, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80", colors: ["Black", "Navy", "Red", "Beige", "Forest Green"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], rating: 4.8, reviews: 234, supplier: "WF Textile Co.", badge: "Hot" },
  { id: 2, name: "Luxury Silk Scarf", category: 2, subcategory: "Scarves", price: 8.90, moq: 100, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&q=80", colors: ["Multicolor", "Blue/White", "Pink/Gold", "Black/White"], sizes: ["70x70cm", "90x90cm", "180x90cm"], rating: 4.6, reviews: 189, supplier: "WF Fashion House", badge: "New" },
  { id: 3, name: "Men's Leather Oxford", category: 3, subcategory: "Men Shoes", price: 22.00, moq: 30, image: "https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?w=400&q=80", colors: ["Black", "Brown", "Tan"], sizes: ["38", "39", "40", "41", "42", "43", "44", "45"], rating: 4.7, reviews: 312, supplier: "WF Footwear Ltd.", badge: "Top Rated" },
  { id: 4, name: "Canvas Tactical Backpack", category: 4, subcategory: "Backpack", price: 18.75, moq: 20, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", colors: ["Army Green", "Black", "Khaki", "Navy"], sizes: ["25L", "40L", "60L"], rating: 4.5, reviews: 421, supplier: "WF Bags International", badge: "" },
  { id: 5, name: "Baby Romper Set (3-Pack)", category: 5, subcategory: "Baby One Piece Romper", price: 6.50, moq: 60, image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80", colors: ["White", "Pink", "Blue", "Yellow", "Mint"], sizes: ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M"], rating: 4.9, reviews: 567, supplier: "WF Baby World", badge: "Best Seller" },
  { id: 6, name: "Men's Bomber Jacket", category: 6, subcategory: "Jackets", price: 28.00, moq: 25, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80", colors: ["Black", "Olive", "Navy", "Burgundy"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], rating: 4.7, reviews: 298, supplier: "WF Men's Wear", badge: "Hot" },
  { id: 7, name: "Women Fedora Hat", category: 2, subcategory: "Hats", price: 7.20, moq: 80, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&q=80", colors: ["Beige", "Black", "Brown", "White"], sizes: ["One Size", "S/M", "L/XL"], rating: 4.4, reviews: 143, supplier: "WF Accessories Hub", badge: "" },
  { id: 8, name: "Rolling Suitcase Set", category: 4, subcategory: "Rolling Suitcase", price: 45.00, moq: 10, image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&q=80", colors: ["Black", "Navy", "Red", "Rose Gold", "Silver"], sizes: ["20\"", "24\"", "28\"", "Set of 3"], rating: 4.8, reviews: 389, supplier: "WF Travel Goods", badge: "New" },
  { id: 9, name: "Women's Maxi Dress", category: 1, subcategory: "Long Dresses", price: 15.00, moq: 40, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80", colors: ["Floral Blue", "White", "Emerald", "Terracotta"], sizes: ["XS", "S", "M", "L", "XL"], rating: 4.6, reviews: 201, supplier: "WF Textile Co.", badge: "" },
  { id: 10, name: "Sports Running Shoes", category: 3, subcategory: "Sports Sneakers", price: 19.50, moq: 36, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", colors: ["White/Blue", "Black/Red", "Grey/Green", "All White"], sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"], rating: 4.5, reviews: 476, supplier: "WF Footwear Ltd.", badge: "Hot" },
  { id: 11, name: "Classic Leather Belt", category: 2, subcategory: "Belts", price: 5.80, moq: 120, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", colors: ["Black", "Brown", "Tan", "Dark Brown"], sizes: ["90cm", "100cm", "110cm", "120cm"], rating: 4.3, reviews: 88, supplier: "WF Accessories Hub", badge: "" },
  { id: 12, name: "Children's Winter Coat", category: 5, subcategory: "Children's Coat", price: 16.00, moq: 30, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&q=80", colors: ["Red", "Blue", "Pink", "Black", "Purple"], sizes: ["2T", "3T", "4T", "5T", "6", "7", "8"], rating: 4.7, reviews: 334, supplier: "WF Baby World", badge: "Best Seller" },
];

const HERO_SLIDES = [
  { title: "Global Fashion. Wholesale Prices.", sub: "Minimum Order. Maximum Style.", bg: "from-slate-900 to-indigo-950", accent: "#c8a96e" },
  { title: "New Season Collections", sub: "Women's, Men's & Children's Apparel — Direct from Manufacturer", bg: "from-zinc-900 to-rose-950", accent: "#e8b4b8" },
  { title: "100+ Product Categories", sub: "One Platform. Every Fashion Need.", bg: "from-gray-900 to-emerald-950", accent: "#6fcf97" },
];

export default function WFClassic() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);
  const [showInquiry, setShowInquiry] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(null);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", company: "", message: "" });
  const [inquirySent, setInquirySent] = useState(false);
  const [cartCount] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(s => (s + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || CATEGORIES.find(c => c.id === p.category)?.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = !selectedCategory || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  function openProduct(product) {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(product.moq);
    setPage("product");
    window.scrollTo(0, 0);
  }

  function openInquiry(product) {
    setInquiryProduct(product);
    setInquirySent(false);
    setInquiryForm({ name: "", email: "", company: "", message: `I am interested in ${product.name}. Color: ${selectedColor}, Size: ${selectedSize}, Quantity: ${quantity || product.moq} units.` });
    setShowInquiry(true);
  }

  function submitInquiry(e) {
    e.preventDefault();
    setInquirySent(true);
  }

  const slide = HERO_SLIDES[heroSlide];

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#f8f6f2", minHeight: "100vh", color: "#1a1a1a" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #f0ece4; } ::-webkit-scrollbar-thumb { background: #c8a96e; border-radius: 3px; }
        .sans { font-family: 'Montserrat', sans-serif; }
        .btn-gold { background: linear-gradient(135deg, #c8a96e, #a8874e); color: white; border: none; padding: 14px 32px; font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-gold:hover { background: linear-gradient(135deg, #a8874e, #8a6a35); transform: translateY(-1px); box-shadow: 0 8px 25px rgba(200,169,110,0.4); }
        .btn-outline { background: transparent; color: #c8a96e; border: 1.5px solid #c8a96e; padding: 12px 28px; font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-outline:hover { background: #c8a96e; color: white; }
        .product-card { background: white; border: 1px solid #ede9e1; transition: all 0.3s; cursor: pointer; overflow: hidden; }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); border-color: #c8a96e; }
        .product-card:hover img { transform: scale(1.05); }
        .product-card img { transition: transform 0.5s ease; }
        .nav-link { font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; color: white; text-decoration: none; cursor: pointer; padding: 8px 0; border-bottom: 2px solid transparent; transition: all 0.3s; }
        .nav-link:hover { color: #c8a96e; border-bottom-color: #c8a96e; }
        .cat-chip { background: white; border: 1.5px solid #ede9e1; padding: 8px 18px; font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; white-space: nowrap; }
        .cat-chip:hover, .cat-chip.active { background: #1a1a1a; color: white; border-color: #1a1a1a; }
        .badge { font-family: 'Montserrat', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 3px 10px; }
        .color-swatch { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #ede9e1; cursor: pointer; transition: all 0.2s; }
        .color-swatch.active { border: 3px solid #c8a96e; transform: scale(1.15); }
        .size-btn { padding: 8px 14px; border: 1.5px solid #ede9e1; background: white; font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 500; cursor: pointer; transition: all 0.2s; }
        .size-btn:hover, .size-btn.active { border-color: #1a1a1a; background: #1a1a1a; color: white; }
        .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .modal { background: white; width: 100%; max-width: 540px; padding: 48px; position: relative; max-height: 90vh; overflow-y: auto; }
        input, textarea, select { width: 100%; padding: 12px 16px; border: 1.5px solid #ede9e1; background: #fdfcfa; font-family: 'Montserrat', sans-serif; font-size: 13px; outline: none; transition: border 0.2s; }
        input:focus, textarea:focus { border-color: #c8a96e; }
        .hero-bg { background: linear-gradient(135deg, #0a0a0a, #1a1a2e); }
        .star { color: #c8a96e; }
        .moq-badge { background: #fff8f0; border: 1px solid #f0d9b5; color: #8a5a00; font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 600; padding: 4px 12px; display: inline-block; }
        .section-title { font-size: clamp(28px, 5vw, 42px); font-weight: 300; letter-spacing: 2px; line-height: 1.2; }
        .ticker { background: #c8a96e; color: white; font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 2px; padding: 8px 0; overflow: hidden; white-space: nowrap; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ticker-inner { display: inline-flex; animation: ticker 25s linear infinite; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.5s ease forwards; }
      `}</style>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{ paddingRight: "80px" }}>
              🌍 GLOBAL WHOLESALE SUPPLIER &nbsp;·&nbsp; ✦ MINIMUM ORDER QUANTITIES APPLY &nbsp;·&nbsp; 📦 BULK ORDERS WELCOME &nbsp;·&nbsp; 🤝 B2B INQUIRIES ONLY &nbsp;·&nbsp; 🏭 DIRECT FROM MANUFACTURER &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* HEADER */}
      <header style={{ background: "#0f0f0f", borderBottom: "1px solid #2a2a2a", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
            {/* Logo */}
            <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "12px" }} onClick={() => { setPage("home"); setSelectedCategory(null); setSearchQuery(""); }}>
              <div style={{ background: "linear-gradient(135deg, #c8a96e, #a8874e)", width: "42px", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", color: "white", fontFamily: "Montserrat, sans-serif" }}>WF</div>
              <div>
                <div style={{ color: "white", fontSize: "18px", fontWeight: "600", letterSpacing: "3px", fontFamily: "Montserrat, sans-serif" }}>WFCLASSIC</div>
                <div style={{ color: "#c8a96e", fontSize: "9px", letterSpacing: "3px", fontFamily: "Montserrat, sans-serif", fontWeight: "400" }}>WHOLESALE FASHION</div>
              </div>
            </div>

            {/* Search */}
            <div style={{ flex: 1, maxWidth: "480px", margin: "0 40px", position: "relative" }}>
              <input
                placeholder="Search products, categories..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setPage("catalog"); setSelectedCategory(null); }}
                style={{ width: "100%", background: "#1a1a1a", border: "1px solid #333", color: "white", padding: "10px 44px 10px 16px", fontSize: "13px", fontFamily: "Montserrat, sans-serif" }}
              />
              <span style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", color: "#888", fontSize: "16px" }}>🔍</span>
            </div>

            {/* Nav */}
            <nav style={{ display: "flex", alignItems: "center", gap: "28px" }}>
              <span className="nav-link" onClick={() => { setPage("home"); setSelectedCategory(null); }}>Home</span>
              <span className="nav-link" onClick={() => { setPage("catalog"); setSelectedCategory(null); }}>Products</span>
              <span className="nav-link" onClick={() => setPage("about")}>About</span>
              <span className="nav-link" onClick={() => setPage("contact")}>Contact</span>
            </nav>
          </div>
        </div>
      </header>

      {/* CATEGORIES BAR */}
      <div style={{ background: "#1a1a1a", borderBottom: "1px solid #2a2a2a", overflow: "auto" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "4px", padding: "10px 24px" }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`cat-chip${selectedCategory === cat.id ? " active" : ""}`}
              style={{ color: selectedCategory === cat.id ? "white" : "#ccc" }}
              onClick={() => { setSelectedCategory(cat.id); setPage("catalog"); setSearchQuery(""); }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* ===== HOME PAGE ===== */}
      {page === "home" && (
        <div>
          {/* HERO */}
          <div style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1428 50%, #0d1a0d 100%)", minHeight: "580px", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 30% 50%, rgba(200,169,110,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(100,80,200,0.06) 0%, transparent 60%)" }} />
            <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "80px 24px", width: "100%", position: "relative", zIndex: 2 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
                <div className="fade-in">
                  <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", fontWeight: "600", marginBottom: "20px" }}>WHOLESALE FASHION PLATFORM</div>
                  <h1 style={{ color: "white", fontSize: "clamp(36px, 5vw, 62px)", fontWeight: "300", lineHeight: "1.1", marginBottom: "24px" }}>
                    Premium Fashion,<br /><em style={{ color: "#c8a96e", fontStyle: "italic" }}>Wholesale Prices</em>
                  </h1>
                  <p style={{ color: "#aaa", fontFamily: "Montserrat, sans-serif", fontSize: "14px", lineHeight: "1.8", marginBottom: "40px", maxWidth: "420px" }}>
                    Direct access to 100+ categories of fashion merchandise. From women's couture to children's apparel — we connect global buyers with manufacturers.
                  </p>
                  <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                    <button className="btn-gold" onClick={() => setPage("catalog")}>Browse Products</button>
                    <button className="btn-outline" onClick={() => setPage("contact")}>Become a Buyer</button>
                  </div>
                  <div style={{ display: "flex", gap: "40px", marginTop: "52px" }}>
                    {[["100+", "Categories"], ["500+", "Products"], ["50+", "Countries"], ["MOQ", "Flexible"]].map(([n, l]) => (
                      <div key={l}>
                        <div style={{ color: "#c8a96e", fontSize: "22px", fontWeight: "600", fontFamily: "Montserrat, sans-serif" }}>{n}</div>
                        <div style={{ color: "#666", fontSize: "11px", fontFamily: "Montserrat, sans-serif", letterSpacing: "1px" }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {[PRODUCTS[0], PRODUCTS[4], PRODUCTS[2], PRODUCTS[5]].map((p, i) => (
                    <div key={p.id} onClick={() => openProduct(p)} style={{ cursor: "pointer", overflow: "hidden", border: "1px solid #2a2a2a", transition: "all 0.3s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.transform = "scale(1.02)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.transform = "scale(1)"; }}>
                      <img src={p.image} alt={p.name} style={{ width: "100%", height: i % 2 === 0 ? "180px" : "140px", objectFit: "cover", display: "block" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CATEGORY SHOWCASE */}
          <div style={{ background: "#f8f6f2", padding: "80px 24px" }}>
            <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: "52px" }}>
                <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", marginBottom: "12px" }}>EXPLORE</div>
                <h2 className="section-title">Shop by Category</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                {CATEGORIES.map(cat => (
                  <div key={cat.id} onClick={() => { setSelectedCategory(cat.id); setPage("catalog"); }}
                    style={{ background: "white", border: "1px solid #ede9e1", padding: "32px", cursor: "pointer", display: "flex", alignItems: "center", gap: "20px", transition: "all 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(200,169,110,0.15)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#ede9e1"; e.currentTarget.style.boxShadow = "none"; }}>
                    <div style={{ fontSize: "36px" }}>{cat.icon}</div>
                    <div>
                      <div style={{ fontWeight: "600", fontSize: "16px", marginBottom: "4px" }}>{cat.name}</div>
                      <div style={{ color: "#888", fontFamily: "Montserrat, sans-serif", fontSize: "11px" }}>{cat.subcategories.length} subcategories →</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FEATURED PRODUCTS */}
          <div style={{ background: "white", padding: "80px 24px" }}>
            <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px" }}>
                <div>
                  <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", marginBottom: "12px" }}>WHOLESALE PICKS</div>
                  <h2 className="section-title">Featured Products</h2>
                </div>
                <button className="btn-outline" onClick={() => setPage("catalog")}>View All</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
                {PRODUCTS.slice(0, 8).map(p => <ProductCard key={p.id} product={p} onOpen={openProduct} />)}
              </div>
            </div>
          </div>

          {/* WHY US */}
          <div style={{ background: "#0f0f0f", padding: "80px 24px" }}>
            <div style={{ maxWidth: "1400px", margin: "0 auto", textAlign: "center" }}>
              <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", marginBottom: "12px" }}>WHY WFCLASSIC</div>
              <h2 style={{ color: "white", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "300", marginBottom: "52px" }}>The Smart Way to Source Fashion</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }}>
                {[
                  { icon: "🏭", title: "Direct Manufacturing", desc: "Cut out middlemen. Source directly from verified manufacturers." },
                  { icon: "📦", title: "Flexible MOQ", desc: "Minimum order quantities designed for growing businesses." },
                  { icon: "🌍", title: "Global Shipping", desc: "Reliable logistics to 50+ countries worldwide." },
                  { icon: "🤝", title: "B2B Focused", desc: "Dedicated account managers for every wholesale buyer." },
                ].map(f => (
                  <div key={f.title} style={{ padding: "32px 20px", border: "1px solid #2a2a2a" }}>
                    <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
                    <div style={{ color: "white", fontSize: "16px", fontWeight: "600", marginBottom: "10px", fontFamily: "Montserrat, sans-serif" }}>{f.title}</div>
                    <div style={{ color: "#777", fontFamily: "Montserrat, sans-serif", fontSize: "13px", lineHeight: "1.6" }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== CATALOG PAGE ===== */}
      {page === "catalog" && (
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
            <div>
              <h1 style={{ fontSize: "32px", fontWeight: "300", marginBottom: "6px" }}>
                {selectedCategory ? CATEGORIES.find(c => c.id === selectedCategory)?.name : searchQuery ? `Search: "${searchQuery}"` : "All Products"}
              </h1>
              <p style={{ color: "#888", fontFamily: "Montserrat, sans-serif", fontSize: "12px" }}>{filteredProducts.length} products found</p>
            </div>
            {selectedCategory && (
              <button className="btn-outline" onClick={() => setSelectedCategory(null)} style={{ fontSize: "11px" }}>✕ Clear Filter</button>
            )}
          </div>

          {selectedCategory && (
            <div style={{ marginBottom: "28px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {CATEGORIES.find(c => c.id === selectedCategory)?.subcategories.map(sub => (
                <span key={sub} style={{ background: "#f0ece4", padding: "4px 14px", fontSize: "11px", fontFamily: "Montserrat, sans-serif", color: "#666", border: "1px solid #ede9e1" }}>{sub}</span>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px", color: "#888", fontFamily: "Montserrat, sans-serif" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p>No products found. Try a different search or category.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} onOpen={openProduct} />)}
            </div>
          )}
        </div>
      )}

      {/* ===== PRODUCT PAGE ===== */}
      {page === "product" && selectedProduct && (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }} className="fade-in">
          <div style={{ display: "flex", gap: "4px", alignItems: "center", marginBottom: "24px", fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#888" }}>
            <span style={{ cursor: "pointer", color: "#c8a96e" }} onClick={() => setPage("home")}>Home</span>
            <span style={{ margin: "0 8px" }}>/</span>
            <span style={{ cursor: "pointer", color: "#c8a96e" }} onClick={() => { setPage("catalog"); setSelectedCategory(selectedProduct.category); }}>{CATEGORIES.find(c => c.id === selectedProduct.category)?.name}</span>
            <span style={{ margin: "0 8px" }}>/</span>
            <span>{selectedProduct.name}</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px" }}>
            {/* Images */}
            <div>
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "100%", height: "500px", objectFit: "cover", display: "block", border: "1px solid #ede9e1" }} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginTop: "12px" }}>
                {[...Array(4)].map((_, i) => (
                  <img key={i} src={selectedProduct.image} alt="" style={{ width: "100%", height: "80px", objectFit: "cover", border: i === 0 ? "2px solid #c8a96e" : "1px solid #ede9e1", cursor: "pointer" }} />
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              {selectedProduct.badge && (
                <div className="badge" style={{ background: selectedProduct.badge === "Hot" ? "#e74c3c" : selectedProduct.badge === "Best Seller" ? "#c8a96e" : "#2ecc71", color: "white", marginBottom: "12px", display: "inline-block" }}>
                  {selectedProduct.badge}
                </div>
              )}
              <h1 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "400", marginBottom: "12px", lineHeight: "1.2" }}>{selectedProduct.name}</h1>
              
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div className="star">{"★".repeat(Math.floor(selectedProduct.rating))}{"☆".repeat(5 - Math.floor(selectedProduct.rating))}</div>
                <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: "12px", color: "#888" }}>{selectedProduct.rating} ({selectedProduct.reviews} reviews)</span>
              </div>

              <div style={{ background: "#fdfcfa", border: "1px solid #ede9e1", padding: "20px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#888", marginBottom: "4px" }}>UNIT PRICE (USD)</div>
                    <div style={{ fontSize: "32px", fontWeight: "600", color: "#c8a96e", fontFamily: "Montserrat, sans-serif" }}>${selectedProduct.price.toFixed(2)}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#888", marginBottom: "4px" }}>SUPPLIER</div>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", fontWeight: "600" }}>{selectedProduct.supplier}</div>
                  </div>
                </div>
              </div>

              {/* MOQ */}
              <div style={{ background: "#fff8f0", border: "1px solid #f0d9b5", padding: "16px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "20px" }}>📦</span>
                <div>
                  <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#8a5a00", fontWeight: "700", letterSpacing: "1px" }}>MINIMUM ORDER QUANTITY</div>
                  <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "18px", fontWeight: "700", color: "#8a5a00" }}>{selectedProduct.moq} units</div>
                </div>
              </div>

              {/* Color */}
              <div style={{ marginBottom: "24px" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "2px", marginBottom: "12px" }}>COLOR: <span style={{ fontWeight: "400", color: "#c8a96e" }}>{selectedColor}</span></div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {selectedProduct.colors.map(c => {
                    const colorMap = { "Black": "#111", "White": "#fff", "Red": "#e74c3c", "Navy": "#1a2a5e", "Beige": "#d4b896", "Blue": "#3498db", "Pink": "#e91e8c", "Brown": "#795548", "Olive": "#6d7c3e", "Army Green": "#4a5e28", "Khaki": "#c3b17d", "Burgundy": "#800020", "Emerald": "#2ecc71", "Rose Gold": "#b76e79", "Silver": "#c0c0c0", "Tan": "#d2691e", "Grey/Green": "#7a9e7e" };
                    return (
                      <div key={c} title={c} className={`color-swatch${selectedColor === c ? " active" : ""}`}
                        style={{ background: colorMap[c] || "#999", boxShadow: selectedColor === c ? "0 0 0 2px white, 0 0 0 4px #c8a96e" : "none" }}
                        onClick={() => setSelectedColor(c)} />
                    );
                  })}
                </div>
              </div>

              {/* Size */}
              <div style={{ marginBottom: "24px" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "2px", marginBottom: "12px" }}>SIZE: <span style={{ fontWeight: "400", color: "#c8a96e" }}>{selectedSize}</span></div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {selectedProduct.sizes.map(s => (
                    <button key={s} className={`size-btn${selectedSize === s ? " active" : ""}`} onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: "32px" }}>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "2px", marginBottom: "12px" }}>ORDER QUANTITY (min. {selectedProduct.moq})</div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <button onClick={() => setQuantity(q => Math.max(selectedProduct.moq, (q || selectedProduct.moq) - 10))}
                    style={{ width: "40px", height: "40px", border: "1.5px solid #ede9e1", background: "white", fontSize: "18px", cursor: "pointer", fontFamily: "Montserrat, sans-serif" }}>−</button>
                  <input type="number" value={quantity || selectedProduct.moq} min={selectedProduct.moq}
                    onChange={e => setQuantity(Math.max(selectedProduct.moq, parseInt(e.target.value) || selectedProduct.moq))}
                    style={{ width: "100px", textAlign: "center", height: "40px", border: "1.5px solid #ede9e1", fontFamily: "Montserrat, sans-serif", fontWeight: "600" }} />
                  <button onClick={() => setQuantity(q => (q || selectedProduct.moq) + 10)}
                    style={{ width: "40px", height: "40px", border: "1.5px solid #ede9e1", background: "white", fontSize: "18px", cursor: "pointer", fontFamily: "Montserrat, sans-serif" }}>+</button>
                  <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", color: "#888" }}>
                    = <strong style={{ color: "#1a1a1a" }}>${((quantity || selectedProduct.moq) * selectedProduct.price).toFixed(2)}</strong> total
                  </div>
                </div>
              </div>

              <button className="btn-gold" style={{ width: "100%", padding: "18px", fontSize: "14px", letterSpacing: "3px" }} onClick={() => openInquiry(selectedProduct)}>
                ✉ SEND INQUIRY
              </button>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#999", textAlign: "center", marginTop: "12px" }}>
                Our team will respond within 24 hours with pricing &amp; availability
              </p>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: "16px", marginTop: "24px", borderTop: "1px solid #ede9e1", paddingTop: "24px" }}>
                {[["🔒", "Secure Trade"], ["✅", "Verified Supplier"], ["📋", "Sample Available"]].map(([icon, label]) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#666" }}>
                    <span>{icon}</span><span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div style={{ marginTop: "80px" }}>
            <h3 style={{ fontSize: "28px", fontWeight: "300", marginBottom: "32px" }}>Related Products</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
              {PRODUCTS.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 4).concat(PRODUCTS.slice(0, 4)).slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} onOpen={openProduct} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== ABOUT PAGE ===== */}
      {page === "about" && (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "80px 24px" }} className="fade-in">
          <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", marginBottom: "16px" }}>OUR STORY</div>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: "300", marginBottom: "32px", lineHeight: "1.1" }}>About WFClassic</h1>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555", marginBottom: "32px" }}>
            WFClassic is a premier B2B wholesale fashion platform connecting global retailers and businesses with top-tier manufacturers. We specialize in women's clothing, men's apparel, children's fashion, footwear, accessories, and luggage.
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#666", marginBottom: "48px" }}>
            Our platform operates like the world's leading wholesale marketplaces — providing buyers with direct access to manufacturers, flexible minimum order quantities, and an inquiry-based purchasing system that ensures every order is tailored to your business needs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {[["🎯", "Our Mission", "To make premium wholesale fashion accessible to businesses of all sizes across the globe."], ["🌍", "Our Reach", "Serving buyers in 50+ countries with reliable logistics and dedicated customer service."], ["🏆", "Our Promise", "Quality-verified products, transparent pricing, and responsive supplier relationships."]].map(([icon, title, desc]) => (
              <div key={title} style={{ background: "#f8f6f2", padding: "32px", border: "1px solid #ede9e1" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{icon}</div>
                <div style={{ fontWeight: "600", fontSize: "16px", marginBottom: "8px", fontFamily: "Montserrat, sans-serif" }}>{title}</div>
                <div style={{ color: "#777", fontSize: "14px", lineHeight: "1.6", fontFamily: "Montserrat, sans-serif" }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== CONTACT PAGE ===== */}
      {page === "contact" && (
        <div style={{ maxWidth: "700px", margin: "0 auto", padding: "80px 24px" }} className="fade-in">
          <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "4px", marginBottom: "16px" }}>GET IN TOUCH</div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: "300", marginBottom: "12px" }}>Contact Us</h1>
          <p style={{ color: "#888", fontFamily: "Montserrat, sans-serif", fontSize: "14px", marginBottom: "48px" }}>We're here to help you source the right products for your business.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              ["Business Name / Company", "text", "Your company name"],
              ["Your Full Name", "text", "Your name"],
              ["Business Email", "email", "your@business.com"],
              ["Phone Number", "tel", "+1 000 000 0000"],
            ].map(([label, type, placeholder]) => (
              <div key={label}>
                <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>{label.toUpperCase()}</label>
                <input type={type} placeholder={placeholder} />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>MESSAGE</label>
              <textarea rows="5" placeholder="Tell us about your sourcing needs, product categories of interest, and estimated order quantities..." />
            </div>
            <button className="btn-gold">SEND MESSAGE →</button>
          </div>
        </div>
      )}

      {/* INQUIRY MODAL */}
      {showInquiry && inquiryProduct && (
        <div className="overlay" onClick={e => { if (e.target === e.currentTarget) setShowInquiry(false); }}>
          <div className="modal fade-in">
            <button onClick={() => setShowInquiry(false)} style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", fontSize: "24px", cursor: "pointer", color: "#888" }}>✕</button>
            
            {!inquirySent ? (
              <>
                <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "10px", letterSpacing: "3px", marginBottom: "8px" }}>WHOLESALE INQUIRY</div>
                <h2 style={{ fontSize: "26px", fontWeight: "400", marginBottom: "8px" }}>Send Your Inquiry</h2>
                <div style={{ background: "#f8f6f2", border: "1px solid #ede9e1", padding: "14px 18px", marginBottom: "28px", fontFamily: "Montserrat, sans-serif", fontSize: "12px", color: "#666" }}>
                  <strong style={{ color: "#1a1a1a" }}>{inquiryProduct.name}</strong><br />
                  Color: {selectedColor} · Size: {selectedSize} · Qty: {quantity || inquiryProduct.moq} units · MOQ: {inquiryProduct.moq}
                </div>
                <form onSubmit={submitInquiry} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div>
                    <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>BUSINESS / COMPANY NAME *</label>
                    <input required placeholder="Your company or business name" value={inquiryForm.company} onChange={e => setInquiryForm(f => ({ ...f, company: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>YOUR NAME *</label>
                    <input required placeholder="Your full name" value={inquiryForm.name} onChange={e => setInquiryForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>BUSINESS EMAIL *</label>
                    <input required type="email" placeholder="your@business.com" value={inquiryForm.email} onChange={e => setInquiryForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "700", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>ADDITIONAL NOTES</label>
                    <textarea rows="3" value={inquiryForm.message} onChange={e => setInquiryForm(f => ({ ...f, message: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn-gold" style={{ width: "100%", padding: "16px", fontSize: "13px", letterSpacing: "2px", marginTop: "8px" }}>
                    ✉ SUBMIT INQUIRY
                  </button>
                  <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", color: "#aaa", textAlign: "center" }}>
                    🔒 Your information is secure. We respond within 24 hours.
                  </p>
                </form>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
                <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "3px", marginBottom: "12px" }}>INQUIRY SENT</div>
                <h2 style={{ fontSize: "28px", fontWeight: "400", marginBottom: "16px" }}>Thank You, {inquiryForm.name}!</h2>
                <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "14px", color: "#666", lineHeight: "1.8", marginBottom: "12px" }}>
                  Your inquiry for <strong>{inquiryProduct.name}</strong> has been received.
                </p>
                <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", color: "#888", lineHeight: "1.8", marginBottom: "32px" }}>
                  A confirmation has been sent to <strong style={{ color: "#1a1a1a" }}>{inquiryForm.email}</strong>.<br />
                  Our team from <strong style={{ color: "#c8a96e" }}>WFClassic</strong> will contact <strong>{inquiryForm.company}</strong> within 24 hours.
                </p>
                <button className="btn-gold" onClick={() => setShowInquiry(false)}>Continue Browsing</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ background: "#0a0a0a", color: "#555", padding: "60px 24px 24px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{ background: "linear-gradient(135deg, #c8a96e, #a8874e)", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "700", color: "white", fontFamily: "Montserrat, sans-serif" }}>WF</div>
                <div style={{ color: "white", fontFamily: "Montserrat, sans-serif", fontSize: "16px", fontWeight: "600", letterSpacing: "2px" }}>WFCLASSIC</div>
              </div>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", lineHeight: "1.8", color: "#555", maxWidth: "280px" }}>
                Premium wholesale fashion platform. Connecting global buyers with verified manufacturers across 100+ fashion categories.
              </p>
            </div>
            {[
              ["Categories", ["Women's Clothing", "Men's Clothing", "Children's Apparel", "Shoes", "Bags & Luggage", "Accessories"]],
              ["Company", ["About Us", "How It Works", "Suppliers", "Contact"]],
              ["Support", ["FAQ", "Shipping Info", "Returns", "Privacy Policy"]],
            ].map(([title, links]) => (
              <div key={title}>
                <div style={{ color: "white", fontFamily: "Montserrat, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "2px", marginBottom: "20px" }}>{title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {links.map(l => <span key={l} style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", color: "#555", cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#c8a96e"} onMouseLeave={e => e.target.style.color = "#555"}>{l}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "12px" }}>© 2024 WFClassic Wholesale Fashion. All rights reserved.</div>
            <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "12px", color: "#c8a96e" }}>B2B Wholesale Platform · Global Sourcing</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product, onOpen }) {
  const cat = { 1: "Women's", 2: "Accessories", 3: "Shoes", 4: "Bags", 5: "Children's", 6: "Men's" };
  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }} />
        {product.badge && (
          <div className="badge" style={{ position: "absolute", top: "12px", left: "12px", background: product.badge === "Hot" ? "#e74c3c" : product.badge === "Best Seller" ? "#c8a96e" : product.badge === "New" ? "#2ecc71" : "#3498db", color: "white" }}>
            {product.badge}
          </div>
        )}
        <div style={{ position: "absolute", bottom: "12px", right: "12px", background: "rgba(0,0,0,0.7)", color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "700", padding: "4px 10px", letterSpacing: "1px" }}>
          MOQ: {product.moq}
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "10px", fontWeight: "600", letterSpacing: "1px", marginBottom: "6px" }}>{cat[product.category]}</div>
        <div style={{ fontSize: "16px", fontWeight: "500", marginBottom: "8px", lineHeight: "1.3" }}>{product.name}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", fontWeight: "700", color: "#1a1a1a" }}>${product.price.toFixed(2)}<span style={{ fontSize: "11px", fontWeight: "400", color: "#888" }}>/unit</span></div>
          <div style={{ color: "#c8a96e", fontSize: "13px" }}>{"★".repeat(Math.floor(product.rating))}</div>
        </div>
        <div style={{ marginTop: "12px", borderTop: "1px solid #f0ece4", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", color: "#888" }}>{product.colors.length} colors · {product.sizes.length} sizes</div>
          <div style={{ color: "#c8a96e", fontFamily: "Montserrat, sans-serif", fontSize: "11px", fontWeight: "600" }}>Inquire →</div>
        </div>
      </div>
    </div>
  );
}