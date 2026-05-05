/* TechMart — Material Design 3 App Shell */

const MD_CONFIG = `
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: { sans: ['Roboto', 'Inter', 'sans-serif'] },
        colors: {
          primary: { DEFAULT: '#1565C0', light: '#1976D2', dark: '#0D47A1', container: '#D3E4FF' },
          surface:  { DEFAULT: '#FFFFFF', variant: '#EEF1F8', tonal: '#F0F4FF' },
          accent:   { DEFAULT: '#E65100', dark: '#BF360C', container: '#FFE0B2' },
        }
      }
    }
  }`;

/* ── Material Top App Bar HTML ── */
function getNavbarHTML() {
  return `
  <!-- Announcement bar -->
  <div class="bg-gradient-to-r from-blue-600 to-blue-800 text-white text-xs py-2.5 text-center font-medium tracking-wide relative overflow-hidden">
    <div class="absolute inset-0 bg-black/10"></div>
    <div class="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
      🚀 Free shipping on orders over $50 &nbsp;·&nbsp; <strong class="text-yellow-300">TECH20</strong> for 20% off &nbsp;·&nbsp; 7-Day Easy Returns
    </div>
  </div>

  <!-- Main header -->
  <header class="sticky top-0 z-40 backdrop-blur-md bg-white/95 dark:bg-gray-900/95 border-b border-gray-200/50 dark:border-gray-700/50 transition-all duration-300">
    <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-18">

        <!-- Logo & Mobile Menu -->
        <div class="flex items-center gap-3 lg:gap-4">
          <!-- Mobile menu button -->
          <button onclick="toggleMobileMenu()" class="btn-icon md-ripple lg:hidden p-2 -ml-2" aria-label="Open menu">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

          <!-- Logo -->
          <a href="index.html" class="flex items-center gap-3 group transition-transform hover:scale-105">
            <div class="w-10 h-10 lg:w-11 lg:h-11 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
                 style="background:linear-gradient(135deg,var(--md-primary),#42A5F5)">
              <svg class="w-5 h-5 lg:w-6 lg:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <div class="leading-tight">
              <span class="font-black text-xl lg:text-2xl tracking-tight" style="color:var(--md-on-surface)">Tech</span>
              <span class="font-black text-xl lg:text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Mart</span>
            </div>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center space-x-1 xl:space-x-2">
          <a href="index.html" class="nav-link px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-blue-50 hover:text-blue-700">Home</a>
          <a href="product.html" class="nav-link px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-blue-50 hover:text-blue-700">All Products</a>
          <div class="relative group">
            <button class="nav-link flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-blue-50 hover:text-blue-700" aria-expanded="false">
              Categories
              <svg class="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div class="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              <div class="p-2">
                <a href="product.html?category=phones" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  <span class="text-lg">📱</span>
                  <span>Phones</span>
                </a>
                <a href="product.html?category=laptops" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  <span class="text-lg">💻</span>
                  <span>Laptops</span>
                </a>
                <a href="product.html?category=accessories" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  <span class="text-lg">🎧</span>
                  <span>Accessories</span>
                </a>
              </div>
            </div>
          </div>
          <a href="product.html?flashSale=true" class="nav-link px-4 py-2.5 rounded-xl text-sm font-bold text-orange-600 hover:bg-orange-50 transition-all duration-200">
            <span class="inline-flex items-center gap-1.5">
              ⚡ Flash Sale
            </span>
          </a>
        </nav>

        <!-- Search Bar -->
        <div class="flex-1 max-w-md mx-4 lg:mx-8">
          <div class="relative group">
            <input id="nav-search" type="search" placeholder="Search phones, laptops, accessories..."
                   class="w-full pl-12 pr-4 py-3 bg-gray-50 hover:bg-gray-100 focus:bg-white border border-gray-200 hover:border-gray-300 focus:border-blue-500 rounded-2xl text-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                   onkeydown="if(event.key==='Enter')handleNavSearch(this.value)">
            <div class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
            <button class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Search">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </div>
        </div>

      <!-- Actions -->
      <div class="flex items-center gap-1 ml-auto sm:ml-0">

        <!-- Dark mode toggle -->
        <button onclick="toggleDarkMode()" class="btn-icon md-ripple" aria-label="Toggle theme">
          <svg class="w-5 h-5 hidden dark:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>
          <svg class="w-5 h-5 dark:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
          </svg>
        </button>

        <!-- Wishlist -->
        <a href="account.html" class="btn-icon md-ripple relative" aria-label="Wishlist">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
          <span class="wishlist-badge md-badge absolute -top-0.5 -right-0.5 hidden text-xs" style="min-width:18px;height:18px;font-size:10px">0</span>
        </a>

        <!-- Cart -->
        <a href="cart.html" class="btn-icon md-ripple relative" aria-label="Cart">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7zM10 21a1 1 0 100-2 1 1 0 000 2zm4 0a1 1 0 100-2 1 1 0 000 2z"/>
          </svg>
          <span class="cart-badge md-badge absolute -top-0.5 -right-0.5 hidden" style="min-width:18px;height:18px;font-size:10px;background:var(--md-tertiary)">0</span>
        </a>

        <!-- Account -->
        <div class="relative">
          <button onclick="toggleUserMenu()" class="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 transition-colors" aria-label="Account menu" aria-expanded="false">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold bg-gradient-to-br from-blue-600 to-blue-500">
              A
            </div>
            <svg class="w-4 h-4 text-gray-500 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div id="user-dropdown" class="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
            <div class="p-4 border-b border-gray-100">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold bg-gradient-to-br from-blue-600 to-blue-500">
                  A
                </div>
                <div>
                  <p class="font-semibold text-gray-900">Alex Johnson</p>
                  <p class="text-sm text-gray-500">alex@email.com</p>
                </div>
              </div>
            </div>
            <div class="py-2">
              <a href="account.html" class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
                My Account
              </a>
              <a href="account.html#orders" class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
                My Orders
              </a>
              <a href="account.html#wishlist" class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
                Wishlist
              </a>
            </div>
            <div class="border-t border-gray-100">
              <button onclick="handleSignOut()" class="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
                Sign Out
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile menu button -->
        <button onclick="toggleMobileMenu()" class="btn-icon md-ripple lg:hidden" aria-label="Menu">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Category nav (desktop) -->
    <div class="hidden md:flex items-center gap-1 pb-2 overflow-x-auto no-scrollbar" style="border-top:1px solid var(--md-outline-variant);margin-top:0;padding-top:8px">
      ${[
        ['index.html','Home'],
        ['product.html','All Products'],
        ['product.html?category=phones','📱 Phones'],
        ['product.html?category=laptops','💻 Laptops'],
        ['product.html?category=accessories','🎧 Accessories'],
      ].map(([href,label]) => `
        <a href="${href}" class="nav-link flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all md-ripple"
           style="color:var(--md-on-surface-var);text-decoration:none"
           onmouseover="this.style.background='var(--md-primary-container)';this.style.color='var(--md-on-primary-cont)'"
           onmouseout="this.style.background='';this.style.color='var(--md-on-surface-var)'">${label}</a>`).join('')}
      <a href="product.html?flashSale=true" class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all md-ripple"
         style="color:var(--md-tertiary);text-decoration:none"
         onmouseover="this.style.background='var(--md-tertiary-container,#FFE0B2)'" onmouseout="this.style.background=''">⚡ Flash Sale</a>
    </div>
  </div>

    <!-- Mobile search -->
    <div class="lg:hidden px-4 pb-4">
      <div class="relative">
        <input id="nav-search-mobile" type="search" placeholder="Search products..."
               class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all duration-200"
               onkeydown="if(event.key==='Enter')handleNavSearch(this.value)">
        <div class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="nav-scrim" class="nav-scrim fixed inset-0 bg-black/50 opacity-0 invisible z-50 transition-opacity duration-300 lg:hidden" onclick="toggleMobileMenu()"></div>
    <div id="nav-drawer" class="nav-drawer fixed top-0 left-0 h-full w-80 bg-white shadow-2xl transform -translate-x-full transition-transform duration-300 z-50 lg:hidden">
      <div class="flex items-center justify-between p-6 border-b border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-500">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <span class="font-black text-xl">
            <span style="color:var(--md-on-surface)">Tech</span>
            <span class="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Mart</span>
          </span>
        </div>
        <button onclick="toggleMobileMenu()" class="p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <nav class="flex-1 py-4">
        <div class="px-4 mb-4">
          <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
            <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br from-blue-600 to-blue-500">
              A
            </div>
            <div>
              <p class="font-semibold text-gray-900">Alex Johnson</p>
              <p class="text-sm text-gray-500">alex@email.com</p>
            </div>
          </div>
        </div>

        <div class="space-y-1 px-4">
          <a href="index.html" class="nav-item-mobile flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors" onclick="toggleMobileMenu()">
            <span class="text-lg">🏠</span>
            <span>Home</span>
          </a>
          <a href="product.html" class="nav-item-mobile flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors" onclick="toggleMobileMenu()">
            <span class="text-lg">🛍️</span>
            <span>All Products</span>
          </a>

          <div class="py-2">
            <p class="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Categories</p>
            <a href="product.html?category=phones" class="nav-item-mobile flex items-center gap-3 px-4 py-2.5 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors ml-4" onclick="toggleMobileMenu()">
              <span class="text-lg">📱</span>
              <span>Phones</span>
            </a>
            <a href="product.html?category=laptops" class="nav-item-mobile flex items-center gap-3 px-4 py-2.5 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors ml-4" onclick="toggleMobileMenu()">
              <span class="text-lg">💻</span>
              <span>Laptops</span>
            </a>
            <a href="product.html?category=accessories" class="nav-item-mobile flex items-center gap-3 px-4 py-2.5 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors ml-4" onclick="toggleMobileMenu()">
              <span class="text-lg">🎧</span>
              <span>Accessories</span>
            </a>
          </div>

          <a href="product.html?flashSale=true" class="nav-item-mobile flex items-center gap-3 px-4 py-3 rounded-2xl text-orange-600 hover:bg-orange-50 transition-colors font-semibold" onclick="toggleMobileMenu()">
            <span class="text-lg">⚡</span>
            <span>Flash Sale</span>
          </a>
        </div>

        <div class="border-t border-gray-100 mt-6 pt-4 px-4">
          <a href="cart.html" class="nav-item-mobile flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors" onclick="toggleMobileMenu()">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7zM10 21a1 1 0 100-2 1 1 0 000 2zm4 0a1 1 0 100-2 1 1 0 000 2z"/>
            </svg>
            <span>Cart</span>
          </a>
          <a href="account.html" class="nav-item-mobile flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors" onclick="toggleMobileMenu()">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            <span>My Account</span>
          </a>
          <button onclick="handleSignOut()" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-600 hover:bg-red-50 transition-colors text-left">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </nav>
    </div>
}

/* ── Material Footer ── */
function getFooterHTML() {
  return `
  <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <a href="index.html" class="flex items-center gap-2.5 mb-5">
          <div class="w-9 h-9 rounded-xl flex items-center justify-center" style="background:var(--md-primary)">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <span class="font-black text-xl text-white">Tech<span style="color:#90CAF9">Mart</span></span>
        </a>
        <p style="color:#94A3B8;font-size:14px;line-height:1.6;margin-bottom:20px">Your trusted marketplace for premium tech. We bring tomorrow's technology to your doorstep today.</p>
        <div class="flex gap-2">
          ${['M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675...','M22 12c0-5.523-4.477-10-10-10...','M12.017 0C8.396 0...',].map((d,i) => `
            <a href="#" class="md-ripple transition-all" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;color:#94A3B8" onmouseover="this.style.background='var(--md-primary)';this.style.color='white'" onmouseout="this.style.background='rgba(255,255,255,0.08)';this.style.color='#94A3B8'">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M${['23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z','18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z','20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'][i]}"/></svg>
            </a>`).join('')}
        </div>
      </div>
      <div>
        <p style="color:white;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:16px">Quick Links</p>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px">
          ${[['index.html','Home'],['product.html','All Products'],['product.html?flashSale=true','Flash Sale'],['cart.html','Shopping Cart'],['account.html','My Account']].map(([h,l]) =>
            `<li><a href="${h}" style="color:#94A3B8;text-decoration:none;font-size:14px;transition:color 0.2s" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94A3B8'">${l}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <p style="color:white;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:16px">Categories</p>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px">
          ${[['product.html?category=phones','📱 Smartphones'],['product.html?category=laptops','💻 Laptops'],['product.html?category=accessories','🎧 Accessories'],['product.html?category=accessories','⌚ Wearables'],['product.html?category=accessories','🖱️ Peripherals']].map(([h,l]) =>
            `<li><a href="${h}" style="color:#94A3B8;text-decoration:none;font-size:14px;transition:color 0.2s" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94A3B8'">${l}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <p style="color:white;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:16px">Support</p>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;margin-bottom:20px">
          ${['Help Center','Track Order','Returns & Refunds','Warranty','Contact Us'].map(l =>
            `<li><a href="#" style="color:#94A3B8;text-decoration:none;font-size:14px;transition:color 0.2s" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94A3B8'">${l}</a></li>`).join('')}
        </ul>
        <div style="background:rgba(255,255,255,0.06);border-radius:12px;padding:16px">
          <p style="color:#94A3B8;font-size:11px;margin:0 0 4px">Need help? Call us</p>
          <p style="color:white;font-weight:700;font-size:14px;margin:0">+1 (800) TECHMART</p>
          <p style="color:#94A3B8;font-size:11px;margin:4px 0 0">Mon–Sat, 9AM–9PM EST</p>
        </div>
      </div>
    </div>
    <div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:40px;padding-top:32px;display:flex;flex-direction:column;gap:12px;align-items:center" class="sm:flex-row sm:justify-between">
      <p style="color:#64748B;font-size:13px;text-align:center">© 2025 TechMart. All rights reserved. Built with HTML, Tailwind CSS & JavaScript.</p>
      <div style="display:flex;align-items:center;gap:8px">
        ${['VISA','MC','AMEX','PP'].map(p => `<span style="background:rgba(255,255,255,0.08);color:#94A3B8;font-size:10px;font-weight:700;padding:4px 8px;border-radius:4px;letter-spacing:0.5px">${p}</span>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ── Shared Tailwind Config (injected into <head> of each page) ── */
const TAILWIND_CONFIG = `<script>
  tailwind.config = {
    darkMode: 'class',
    theme: { extend: { fontFamily: { sans: ['Roboto', 'Inter', 'sans-serif'] } } }
  }
<\/script>`;

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();

  const navEl  = document.getElementById('navbar');
  const footEl = document.getElementById('footer');
  if (navEl)  navEl.innerHTML  = getNavbarHTML();
  if (footEl) footEl.innerHTML = getFooterHTML();

  updateCartBadge();
  updateWishlistBadge();
  setActiveNavLink();

  document.addEventListener('click', e => {
    const dd = document.getElementById('user-dropdown');
    if (dd && !e.target.closest('[onclick="toggleUserMenu()"]') && !e.target.closest('#user-dropdown')) {
      dd.classList.add('hidden');
    }
  });

  window.addEventListener('scroll', () => {
    const h = document.getElementById('main-header');
    if (h) h.classList.toggle('top-app-bar-scrolled', window.scrollY > 8);
  }, { passive: true });
});

/* ── Dark Mode ── */
function initDarkMode() {
  const saved = localStorage.getItem('tm_dark');
  const prefDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'true' || (!saved && prefDark)) document.documentElement.classList.add('dark');
}
function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('tm_dark', isDark);
}

/* ── Navigation Drawer ── */
let _drawerOpen = false;
function toggleMobileMenu() {
  _drawerOpen = !_drawerOpen;
  const drawer = document.getElementById('nav-drawer');
  const scrim  = document.getElementById('nav-scrim');
  if (drawer) drawer.classList.toggle('open', _drawerOpen);
  if (scrim)  scrim.classList.toggle('open',  _drawerOpen);
  document.body.style.overflow = _drawerOpen ? 'hidden' : '';
}

/* ── User Dropdown ── */
function toggleUserMenu() {
  document.getElementById('user-dropdown')?.classList.toggle('hidden');
}

/* ── Search ── */
function handleNavSearch(q) {
  if (q?.trim()) window.location.href = `product.html?search=${encodeURIComponent(q.trim())}`;
}

/* ── Active Nav Link ── */
function setActiveNavLink() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const param = new URLSearchParams(location.search);
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    const isActive = href.split('?')[0] === page;
    if (isActive) {
      a.style.background = 'var(--md-primary-container)';
      a.style.color      = 'var(--md-on-primary-cont)';
      a.style.fontWeight = '700';
    }
  });
}

/* ── Material Snackbar / Toast ── */
function showToast(message, type = 'success', duration = 3200) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = Object.assign(document.createElement('div'), { id: 'toast-container', className: 'toast-container' });
    document.body.appendChild(container);
  }
  const icons = {
    success: `<svg class="toast-icon w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`,
    error:   `<svg class="toast-icon w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`,
    info:    `<svg class="toast-icon w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    warning: `<svg class="toast-icon w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
  };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `${icons[type] || icons.info}<span style="flex:1">${message}</span>
    <button onclick="this.closest('.toast').remove()" style="background:none;border:none;cursor:pointer;color:inherit;opacity:.6;padding:0;display:flex;align-items:center;flex-shrink:0">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>`;
  container.appendChild(t);
  setTimeout(() => { t.classList.add('fadeout'); setTimeout(() => t.remove(), 300); }, duration);
}

/* ── Countdown Timer ── */
function startCountdown(endTime, elementId) {
  const update = () => {
    const diff = endTime - Date.now();
    if (diff <= 0) { clearInterval(id); return; }
    const h = String(Math.floor(diff / 3600000)).padStart(2,'0');
    const m = String(Math.floor(diff % 3600000 / 60000)).padStart(2,'0');
    const s = String(Math.floor(diff % 60000 / 1000)).padStart(2,'0');
    const el = document.getElementById(elementId);
    if (!el) return;
    el.innerHTML = ['HRS','MIN','SEC'].map((lbl, i) => `
      <div style="text-align:center">
        <div style="min-width:54px;background:rgba(255,255,255,0.15);border-radius:10px;padding:8px 4px;backdrop-filter:blur(4px)">
          <span style="display:block;font-size:26px;font-weight:900;font-feature-settings:'tnum';letter-spacing:-1px">${[h,m,s][i]}</span>
          <span style="font-size:10px;opacity:.75;font-weight:600;letter-spacing:1px">${lbl}</span>
        </div>
        ${i < 2 ? '<span style="font-size:22px;font-weight:900;opacity:.5;align-self:center;margin-top:-8px;padding:0 2px">:</span>' : ''}
      </div>`).join('')
      .replace(/(<\/div>)(\n\s*<span)/g, '$1$2');
    el.style.display = 'flex';
    el.style.gap = '4px';
    el.style.alignItems = 'flex-start';
  };
  update();
  const id = setInterval(update, 1000);
}
