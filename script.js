document.addEventListener('DOMContentLoaded', () => {
            // Dropdowns
            function setupDropdown(containerId) {
                const container = document.getElementById(containerId);
                const toggle = container.querySelector('.dropdown-toggle');
                const menu = container.querySelector('.dropdown-menu');

                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                });

                document.addEventListener('click', (e) => {
                    if (!container.contains(e.target)) menu.style.display = 'none';
                });

                container.addEventListener('mouseenter', () => (menu.style.display = 'block'));
                container.addEventListener('mouseleave', () => (menu.style.display = 'none'));
            }

            setupDropdown('myOrdersDropdown');
            setupDropdown('contactCustomerServiceDropdown');

            // Sidebar
            const sidebar = document.getElementById('sidebar');
            const sidebarToggle = document.getElementById('sidebarToggle');
            const menuItems = document.querySelectorAll('.sidebar .menu-item');

            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('expanded');
                sidebar.classList.toggle('collapsed');
            });

            menuItems.forEach((item) => {
                item.addEventListener('click', (e) => {
                    if (!e.target.closest('a')) return;
                    menuItems.forEach((i) => i.classList.remove('active'));
                    item.classList.add('active');
                });
            });

            // Theme toggle
            const themeSwitchCheckbox = document.getElementById('theme-switch');
            const body = document.body;

            function loadTheme() {
                const currentTheme = localStorage.getItem('theme');
                if (currentTheme === 'dark') {
                    body.classList.add('dark-theme');
                    themeSwitchCheckbox.checked = true;
                } else {
                    body.classList.remove('dark-theme');
                    themeSwitchCheckbox.checked = false;
                }
            }

            function toggleTheme() {
                body.classList.toggle('dark-theme');
                
                if (body.classList.contains('dark-theme')) {
                    localStorage.setItem('theme', 'dark');
                } else {
                    localStorage.setItem('theme', 'light');
                }
            }

            themeSwitchCheckbox.addEventListener('change', toggleTheme);
            loadTheme();

            // Language toggle
            const languageSwitch = document.getElementById('language-switch');
            const langText = document.getElementById('lang-text');
            let currentLanguage = localStorage.getItem('language') || 'en';

            // ဘာသာပြန်ချက်များ
            const translations = {
                en: {
                    // Header
                    'website-name': 'Kimberley',
                    'search-placeholder': 'Search for anything related to travel',
                    'nav-login': 'Log in',
                    'nav-register': 'Register',
                    'nav-myorders': 'My Orders',
                    'nav-contact': 'Contact customer service',
                    
                    // Orders dropdown
                    'order-flight': 'Flight tickets and related orders',
                    'order-hotel': 'Hotel bookings',
                    'order-travel': 'Travel orders',
                    'order-train': 'Train ticket orders',
                    'order-all': 'All orders',
                    'order-phone': 'Check orders via phone',
                    
                    // Contact dropdown
                    'contact-center': 'Visit Customer Center >',
                    'contact-domestic': 'Domestic: 95010 / 400-830-6666',
                    'contact-hk': 'HK: +852-3008-3295',
                    'contact-macao': 'Macao: +86-21 3406-4888',
                    'contact-taiwan': 'Taiwan: +86-21 3406-4888',
                    'contact-other': 'Other regions: +86-21 3406-4888',
                    
                    // Sidebar main
                    'menu-hotel': 'Hotel',
                    'menu-airfare': 'Airfare',
                    'menu-train': 'Train tickets',
                    'menu-travel': 'Travel',
                    'menu-tickets': 'Tickets & Events',
                    'menu-busboat': 'Bus and boat tickets',
                    'menu-car': 'Car',
                    
                    // Sidebar submenus - Hotel
                    'sub-domestic-hotels': 'Domestic hotels',
                    'sub-overseas-hotels': 'Overseas Hotels',
                    
                    // Sidebar submenus - Airfare
                    'sub-domestic-intl': 'Domestic/International,Hong Kong,Macao and Taiwan',
                    'sub-discounted-airfares': 'Discounted airfares',
                    'sub-flight-status': 'Flight status',
                    'sub-check-in': 'Check-in and seat selection',
                    'sub-refund': 'Refund and rescheduling',
                    'sub-reimbursement': 'Reimbursement vouchers',
                    'sub-airport-guide': 'Airport Guide',
                    'sub-custom-charter': 'Customized charter flights',
                    
                    // Sidebar submenus - Train
                    'sub-domestic-train': 'Domestic train tickets',
                    'sub-intl-train': 'International/Hong Kong,Macao and Taiwan',
                    
                    // Sidebar submenus - Travel
                    'sub-travel-home': 'Tourism Homepage',
                    'sub-group-tour': 'Group tour',
                    'sub-private-tour': 'Private tour',
                    'sub-independent': 'Independent travel',
                    'sub-cruise': 'Cruise ship',
                    'sub-day-trip': 'Day trip',
                    'sub-custom-travel': 'Customized travel',
                    'sub-local-tours': 'Local tours',
                    'sub-high-end': 'High-end travel',
                    'sub-theme-tour': 'Theme Tour',
                    'sub-study': 'Study Abroad',
                    'sub-visa': 'Visa',
                    'sub-insurance': 'Insurance',
                    'sub-mice': 'Corporate MICE',
                    'sub-destination': 'Destination',
                    
                    // Sidebar submenus - Bus & Boat
                    'sub-bus': 'Bus ticket',
                    'sub-boat': 'Boat ticket',
                    
                    // Sidebar submenus - Car
                    'sub-domestic-car': 'Domestic car rental',
                    'sub-overseas-car': 'Overseas car rental',
                    'sub-airport-pickup': 'Airport pick-up and drop-off station',
                    'sub-daily-car': 'Daily car rental',
                    
                    // Hover descriptions
                    'hover-hotel': 'Hotel',
                    'hover-airfare': 'Airfare',
                    'hover-train': 'Train tickets',
                    'hover-travel': 'Travel',
                    'hover-tickets': 'Tickets & Events',
                    'hover-busboat': 'Bus and boat tickets',
                    'hover-car': 'Car',
                    
                    // Main content
                    'welcome-title': 'Welcome to Kimberley Travel & Tour',
                    'welcome-text': 'Your trusted partner for all travel needs. Book flights, hotels, train tickets, and more with ease. Enjoy exclusive deals and premium services tailored just for you.',
                    
                    'feature-flight': 'Flight Booking',
                    'feature-flight-desc': 'Book domestic and international flights with best prices and flexible options.',
                    
                    'feature-hotel': 'Hotel Reservation',
                    'feature-hotel-desc': 'Find perfect accommodations worldwide with our extensive hotel network.',
                    
                    'feature-tour': 'Travel Packages',
                    'feature-tour-desc': 'Explore curated travel packages for unforgettable experiences around the globe.',
                    
                    'feature-support': '24/7 Support',
                    'feature-support-desc': 'Get assistance anytime with our round-the-clock customer service team.',
                    
                    // Footer
                    'footer-about': 'About Us',
                    'footer-about-text': 'Kimberley Travel & Tour is a leading travel service provider offering comprehensive travel solutions.',
                    'footer-contact': 'Contact Info',
                    'footer-contact-text': 'Email: info@kimberley.com<br>Phone: +95 1 123 4567'
                },
                zh: {
                    // Header
                    'website-name': '金伯利',
                    'search-placeholder': '搜索任何与旅行相关的内容',
                    'nav-login': '登录',
                    'nav-register': '注册',
                    'nav-myorders': '我的订单',
                    'nav-contact': '联系客服',
                    
                    // Orders dropdown
                    'order-flight': '机票及相关订单',
                    'order-hotel': '酒店预订',
                    'order-travel': '旅游订单',
                    'order-train': '火车票订单',
                    'order-all': '所有订单',
                    'order-phone': '通过手机查看订单',
                    
                    // Contact dropdown
                    'contact-center': '访问客户中心 >',
                    'contact-domestic': '国内: 95010 / 400-830-6666',
                    'contact-hk': '香港: +852-3008-3295',
                    'contact-macao': '澳门: +86-21 3406-4888',
                    'contact-taiwan': '台湾: +86-21 3406-4888',
                    'contact-other': '其他地区: +86-21 3406-4888',
                    
                    // Sidebar main
                    'menu-hotel': '酒店',
                    'menu-airfare': '机票',
                    'menu-train': '火车票',
                    'menu-travel': '旅游',
                    'menu-tickets': '门票·活动',
                    'menu-busboat': '汽车船票',
                    'menu-car': '用车',
                    
                    // Sidebar submenus - Hotel
                    'sub-domestic-hotels': '国内酒店',
                    'sub-overseas-hotels': '海外酒店',
                    
                    // Sidebar submenus - Airfare
                    'sub-domestic-intl': '国内/国际,香港,澳门,台湾',
                    'sub-discounted-airfares': '特价机票',
                    'sub-flight-status': '航班状态',
                    'sub-check-in': '值机和选座',
                    'sub-refund': '退款和改签',
                    'sub-reimbursement': '报销凭证',
                    'sub-airport-guide': '机场指南',
                    'sub-custom-charter': '定制包机',
                    
                    // Sidebar submenus - Train
                    'sub-domestic-train': '国内火车票',
                    'sub-intl-train': '国际/香港,澳门,台湾',
                    
                    // Sidebar submenus - Travel
                    'sub-travel-home': '旅游首页',
                    'sub-group-tour': '跟团游',
                    'sub-private-tour': '私家团',
                    'sub-independent': '自由行',
                    'sub-cruise': '邮轮',
                    'sub-day-trip': '一日游',
                    'sub-custom-travel': '定制旅游',
                    'sub-local-tours': '当地游',
                    'sub-high-end': '高端旅游',
                    'sub-theme-tour': '主题游',
                    'sub-study': '游学',
                    'sub-visa': '签证',
                    'sub-insurance': '保险',
                    'sub-mice': '企业会奖',
                    'sub-destination': '目的地',
                    
                    // Sidebar submenus - Bus & Boat
                    'sub-bus': '汽车票',
                    'sub-boat': '船票',
                    
                    // Sidebar submenus - Car
                    'sub-domestic-car': '国内租车',
                    'sub-overseas-car': '海外租车',
                    'sub-airport-pickup': '机场接送站',
                    'sub-daily-car': '日租车',
                    
                    // Hover descriptions
                    'hover-hotel': '酒店',
                    'hover-airfare': '机票',
                    'hover-train': '火车票',
                    'hover-travel': '旅游',
                    'hover-tickets': '门票·活动',
                    'hover-busboat': '汽车船票',
                    'hover-car': '用车',
                    
                    // Main content
                    'welcome-title': '欢迎来到金伯利旅游',
                    'welcome-text': '您信赖的旅行伙伴。轻松预订航班、酒店、火车票等。享受专为您定制的独家优惠和优质服务。',
                    
                    'feature-flight': '航班预订',
                    'feature-flight-desc': '以最优惠的价格和灵活的选择预订国内和国际航班。',
                    
                    'feature-hotel': '酒店预订',
                    'feature-hotel-desc': '通过我们广泛的酒店网络在全球范围内寻找完美的住宿。',
                    
                    'feature-tour': '旅游套餐',
                    'feature-tour-desc': '探索精心策划的旅游套餐，享受全球难忘的体验。',
                    
                    'feature-support': '24/7 支持',
                    'feature-support-desc': '随时获得我们全天候客户服务团队的帮助。',
                    
                    // Footer
                    'footer-about': '关于我们',
                    'footer-about-text': '金伯利旅游是一家领先的旅行服务提供商，提供全面的旅行解决方案。',
                    'footer-contact': '联系信息',
                    'footer-contact-text': '邮箱: info@kimberley.com<br>电话: +95 1 123 4567'
                }
            };

            function loadLanguage() {
                const savedLang = localStorage.getItem('language');
                if (savedLang) {
                    currentLanguage = savedLang;
                    applyLanguage(currentLanguage);
                }
            }

            function toggleLanguage() {
                currentLanguage = currentLanguage === 'en' ? 'zh' : 'en';
                localStorage.setItem('language', currentLanguage);
                applyLanguage(currentLanguage);
            }

            function applyLanguage(lang) {
                const t = translations[lang];
                
                // Update button text
                langText.textContent = lang === 'en' ? 'EN' : '中文';
                
                // Update all elements with translations
                Object.keys(t).forEach(key => {
                    const element = document.getElementById(key);
                    if (element) {
                        if (element.tagName === 'INPUT') {
                            element.placeholder = t[key];
                        } else if (element.tagName === 'SPAN' || element.tagName === 'A' || element.tagName === 'P') {
                            element.innerHTML = t[key];
                        } else {
                            element.textContent = t[key];
                        }
                    }
                });
                
                // Special handling for elements without IDs but with text content
                updateDynamicElements(lang);
            }

            function updateDynamicElements(lang) {
                const t = translations[lang];
                
                // Update dropdown toggle texts
                const myOrdersToggle = document.querySelector('#myOrdersDropdown .dropdown-toggle');
                if (myOrdersToggle) {
                    const icon = myOrdersToggle.querySelector('i');
                    myOrdersToggle.innerHTML = t['nav-myorders'] + ' ' + (icon ? icon.outerHTML : '');
                }
                
                const contactToggle = document.querySelector('#contactCustomerServiceDropdown .dropdown-toggle');
                if (contactToggle) {
                    const icon = contactToggle.querySelector('i');
                    contactToggle.innerHTML = t['nav-contact'] + ' ' + (icon ? icon.outerHTML : '');
                }
            }

            languageSwitch.addEventListener('click', toggleLanguage);
            loadLanguage();
        });