// Product Data with Real Images
const products = [
    // Electrodomésticos (15 productos)
    {
        id: "elec1",
        name: "Refrigeradora Samsung 300L",
        price: 4500,
        image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Refrigeradora Samsung con tecnología No Frost, capacidad 300 litros, eficiencia energética A+"
    },
    {
        id: "elec2", 
        name: "Lavadora LG 12kg",
        price: 3200,
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Lavadora automática LG con carga frontal, 12kg de capacidad, 14 programas de lavado"
    },
    {
        id: "elec3",
        name: "Microondas Panasonic 1.2 cu ft",
        price: 890,
        image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400&h=400&fit=crop",
        category: "electrodomesticos", 
        description: "Microondas Panasonic con grill, 1.2 pies cúbicos, 1000W de potencia"
    },
    {
        id: "elec4",
        name: "Televisor Smart TV 55\"",
        price: 3800,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Smart TV 55 pulgadas 4K UHD, Android TV, HDR, WiFi integrado"
    },
    {
        id: "elec5",
        name: "Aire Acondicionado Split 12000 BTU",
        price: 2800,
        image: "https://images.unsplash.com/photo-1631545954491-2c6b2be7c88e?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Aire acondicionado Split 12000 BTU, frío/calor, control remoto, instalación incluida"
    },
    {
        id: "elec6",
        name: "Cocina a Gas 4 Hornillas",
        price: 1200,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Cocina a gas de 4 hornillas con horno, encendido automático, acero inoxidable"
    },
    {
        id: "elec7",
        name: "Aspiradora Robot",
        price: 1800,
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Aspiradora robot inteligente con WiFi, mapeo láser, autodescarga"
    },
    {
        id: "elec8",
        name: "Batidora KitchenAid",
        price: 2200,
        image: "https://images.unsplash.com/photo-1556909924-f443022e56d8?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Batidora planetaria KitchenAid, 5 litros, múltiples accesorios incluidos"
    },
    {
        id: "elec9",
        name: "Cafetera Express",
        price: 850,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Cafetera express automática, molinillo integrado, espumador de leche"
    },
    {
        id: "elec10",
        name: "Plancha de Vapor",
        price: 350,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Plancha de vapor profesional, suela de cerámica, sistema antical"
    },
    {
        id: "elec11",
        name: "Ventilador de Techo",
        price: 480,
        image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Ventilador de techo con luz LED, control remoto, 5 velocidades"
    },
    {
        id: "elec12",
        name: "Tostadora 4 Rebanadas",
        price: 280,
        image: "https://images.unsplash.com/photo-1556909144-f2ad2a0cfd78?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Tostadora automática para 4 rebanadas, 7 niveles de tostado"
    },
    {
        id: "elec13",
        name: "Licuadora Industrial",
        price: 650,
        image: "https://images.unsplash.com/photo-1585515656692-93de2b6bb1d3?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Licuadora industrial 2 litros, motor de alta potencia, cuchillas de acero"
    },
    {
        id: "elec14",
        name: "Freidora de Aire",
        price: 920,
        image: "https://images.unsplash.com/photo-1594736797933-d0300e7b1b83?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Freidora de aire 5.5L, cocción sin aceite, pantalla digital"
    },
    {
        id: "elec15",
        name: "Procesadora de Alimentos",
        price: 780,
        image: "https://images.unsplash.com/photo-1556909192-1ec33ceeb0ad?w=400&h=400&fit=crop",
        category: "electrodomesticos",
        description: "Procesadora de alimentos multifuncional, 12 tazas, múltiples discos"
    },

    // Ropa (15 productos)
    {
        id: "ropa1",
        name: "Camisa Formal Hombre",
        price: 280,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Camisa formal de algodón 100%, corte slim, ideal para oficina"
    },
    {
        id: "ropa2",
        name: "Vestido Casual Mujer",
        price: 320,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Vestido casual de verano, tela fresca, diseño moderno"
    },
    {
        id: "ropa3",
        name: "Jeans Clásico",
        price: 420,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Jeans clásico de mezclilla, corte regular, alta durabilidad"
    },
    {
        id: "ropa4",
        name: "Chaqueta de Cuero",
        price: 850,
        originalPrice: 1000,
        discount: 15,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Chaqueta de cuero genuino, forro interno, estilo motociclista"
    },
    {
        id: "ropa5",
        name: "Blusa Elegante",
        price: 240,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Blusa elegante de seda, manga larga, perfecta para eventos"
    },
    {
        id: "ropa6",
        name: "Pantalón Deportivo",
        price: 180,
        image: "https://images.unsplash.com/photo-1506629905853-bae65e75c667?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Pantalón deportivo de algodón, cómodo para ejercicio y descanso"
    },
    {
        id: "ropa7",
        name: "Suéter de Lana",
        price: 380,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Suéter de lana merino, tejido artesanal, muy abrigador"
    },
    {
        id: "ropa8",
        name: "Falda Plisada",
        price: 220,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d74?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Falda plisada midi, tela de alta calidad, estilo vintage"
    },
    {
        id: "ropa9",
        name: "Polo Deportivo",
        price: 150,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Polo deportivo transpirable, tecnología Dry-Fit, varios colores"
    },
    {
        id: "ropa10",
        name: "Abrigo de Invierno",
        price: 680,
        originalPrice: 800,
        discount: 15,
        image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Abrigo de invierno con plumas, resistente al agua, muy cálido"
    },
    {
        id: "ropa11",
        name: "Camiseta Básica",
        price: 85,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Camiseta básica de algodón orgánico, fit perfecto, colores variados"
    },
    {
        id: "ropa12",
        name: "Short de Verano",
        price: 160,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Short de verano ligero, tela transpirable, cintura ajustable"
    },
    {
        id: "ropa13",
        name: "Pijama de Seda",
        price: 450,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Pijama de seda natural, suave al tacto, diseño elegante"
    },
    {
        id: "ropa14",
        name: "Corbata de Seda",
        price: 120,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Corbata de seda italiana, diseños exclusivos, ideal para ejecutivos"
    },
    {
        id: "ropa15",
        name: "Zapatos de Vestir",
        price: 520,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
        category: "ropa",
        description: "Zapatos de vestir de cuero, suela de goma, muy cómodos"
    },

    // Víveres (15 productos)
    {
        id: "viv1",
        name: "Arroz Premium 5kg",
        price: 45,
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Arroz premium extra largo, grano selecto, 5 kilogramos"
    },
    {
        id: "viv2",
        name: "Aceite de Oliva Extra Virgen",
        price: 85,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Aceite de oliva extra virgen, primera extracción en frío, 500ml"
    },
    {
        id: "viv3",
        name: "Pasta Italiana 500g",
        price: 25,
        image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Pasta italiana spaghetti, trigo durum, cocción perfecta"
    },
    {
        id: "viv4",
        name: "Café Gourmet 250g",
        price: 65,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Café gourmet de altura, tostado medio, aroma intenso"
    },
    {
        id: "viv5",
        name: "Azúcar Refinada 2kg",
        price: 18,
        image: "https://images.unsplash.com/photo-1555992457-806bcadb89bb?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Azúcar refinada blanca, pureza garantizada, 2 kilogramos"
    },
    {
        id: "viv6",
        name: "Harina de Trigo 1kg",
        price: 12,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Harina de trigo especial para panadería, sin aditivos"
    },
    {
        id: "viv7",
        name: "Sal Marina 500g",
        price: 15,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Sal marina natural, rica en minerales, cristales puros"
    },
    {
        id: "viv8",
        name: "Atún en Lata 170g",
        price: 22,
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Atún en lata en agua, alto contenido proteico, omega 3"
    },
    {
        id: "viv9",
        name: "Leche Entera 1L",
        price: 18,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Leche entera pasteurizada, rica en calcio y vitaminas"
    },
    {
        id: "viv10",
        name: "Huevos Orgánicos x12",
        price: 35,
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Huevos orgánicos de gallinas libres, omega 3 natural"
    },
    {
        id: "viv11",
        name: "Quinua Real 500g",
        price: 42,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Quinua real boliviana, súper alimento, proteína completa"
    },
    {
        id: "viv12",
        name: "Frijoles Negros 1kg",
        price: 28,
        image: "https://images.unsplash.com/photo-1602708073080-1e7e12de97b9?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Frijoles negros secos, alta fibra, origen orgánico"
    },
    {
        id: "viv13",
        name: "Miel Natural 350g",
        price: 55,
        image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Miel natural pura de abeja, propiedades medicinales"
    },
    {
        id: "viv14",
        name: "Avena Integral 800g",
        price: 32,
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Avena integral en hojuelas, fibra natural, desayuno saludable"
    },
    {
        id: "viv15",
        name: "Yogurt Natural 1L",
        price: 24,
        image: "https://images.unsplash.com/photo-1571212515416-95b2735ff5d4?w=400&h=400&fit=crop",
        category: "viveres",
        description: "Yogurt natural sin azúcar, probióticos vivos, cremoso"
    },

    // Limpieza (15 productos)
    {
        id: "limp1",
        name: "Detergente Líquido 3L",
        price: 65,
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Detergente líquido concentrado, ropa blanca y color, 3 litros"
    },
    {
        id: "limp2",
        name: "Suavizante Aromático 2L",
        price: 45,
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Suavizante aromático, fragancia duradera, cuida las fibras"
    },
    {
        id: "limp3",
        name: "Desinfectante Multiusos 1L",
        price: 35,
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Desinfectante multiusos, elimina 99.9% gérmenes y bacterias"
    },
    {
        id: "limp4",
        name: "Lavavajillas Concentrado 750ml",
        price: 28,
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Lavavajillas concentrado, corta grasa, aroma cítrico"
    },
    {
        id: "limp5",
        name: "Papel Higiénico 12 Rollos",
        price: 85,
        image: "https://images.unsplash.com/photo-1602572059009-5290eea4a0ac?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Papel higiénico triple hoja, suave y resistente, 12 rollos"
    },
    {
        id: "limp6",
        name: "Toallas de Papel 6 Rollos",
        price: 55,
        image: "https://images.unsplash.com/photo-1582560475093-ba66015e9394?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Toallas de papel absorvente, multiuso, extra absorbente"
    },
    {
        id: "limp7",
        name: "Limpiador de Pisos 2L",
        price: 42,
        image: "https://images.unsplash.com/photo-1558618047-6c8b3c3a1c8c?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Limpiador de pisos aromático, no deja residuos, brillo natural"
    },
    {
        id: "limp8",
        name: "Esponjas de Cocina x6",
        price: 18,
        image: "https://images.unsplash.com/photo-1574745755848-9c7e62b61bb1?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Esponjas de cocina antibacterial, doble cara, pack de 6"
    },
    {
        id: "limp9",
        name: "Guantes de Latex x100",
        price: 95,
        image: "https://images.unsplash.com/photo-1603503364272-6e28e046b37a?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Guantes desechables de latex, resistentes, caja de 100"
    },
    {
        id: "limp10",
        name: "Escoba con Recogedor",
        price: 38,
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Escoba con recogedor, cerdas sintéticas, mango ergonómico"
    },
    {
        id: "limp11",
        name: "Trapero Microfibra",
        price: 65,
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Trapero de microfibra con balde exprimidor, sistema giratorio"
    },
    {
        id: "limp12",
        name: "Cloro Blanqueador 2L",
        price: 22,
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Cloro blanqueador concentrado, desinfecta y blanquea"
    },
    {
        id: "limp13",
        name: "Ambientador Spray 400ml",
        price: 32,
        image: "https://images.unsplash.com/photo-1562140841-4d86f50d4d54?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Ambientador en spray, fragancias variadas, larga duración"
    },
    {
        id: "limp14",
        name: "Bolsas de Basura x50",
        price: 48,
        image: "https://images.unsplash.com/photo-1580123427242-9c803cef76e9?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Bolsas de basura resistentes, 90x120cm, paquete de 50"
    },
    {
        id: "limp15",
        name: "Limpiador de Vidrios 750ml",
        price: 25,
        image: "https://images.unsplash.com/photo-1558618047-6c8b3c3a1c8c?w=400&h=400&fit=crop",
        category: "limpieza",
        description: "Limpiador de vidrios profesional, sin rayas, brillo cristalino"
    }
];

// Categories data
const categories = [
    {
        id: "electrodomesticos",
        name: "Electrodomésticos",
        icon: "🏠",
        description: "Equipos para tu hogar",
        image: "https://images.unsplash.com/photo-1556185781-a47769abb7ee?w=600&h=400&fit=crop"
    },
    {
        id: "ropa",
        name: "Ropa",
        icon: "👕",
        description: "Moda para toda la familia",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
    },
    {
        id: "viveres",
        name: "Víveres",
        icon: "🛒",
        description: "Alimentos y bebidas",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop"
    },
    {
        id: "limpieza",
        name: "Limpieza",
        icon: "🧽",
        description: "Productos de limpieza",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
    }
];

// Get special offers (products with discounts)
const specialOffers = products.filter(product => product.discount);

// Global state
let currentUser = null;
let cart = [];
let currentSection = 'home';

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load user session
    loadUserSession();
    
    // Load cart from localStorage
    loadCart();
    
    // Render initial content
    renderCategories();
    renderFeaturedOffers();
    renderAllProducts();
    renderOffersSection();
    
    // Update cart display
    updateCartDisplay();
    
    // Show home section by default
    showSection('home');
}

// Authentication Functions
function loadUserSession() {
    const savedUser = localStorage.getItem('pedidosExpressUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthDisplay();
    }
}

function updateAuthDisplay() {
    const authSection = document.getElementById('authSection');
    const userMenu = document.getElementById('userMenu');
    
    if (currentUser) {
        authSection.style.display = 'none';
        userMenu.style.display = 'flex';
        document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
    } else {
        authSection.style.display = 'block';
        userMenu.style.display = 'none';
    }
}

function showLoginModal() {
    openModal('loginModal');
}

function showRegisterModal() {
    closeModal('loginModal');
    openModal('registerModal');
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('modalOverlay');
    
    modal.classList.add('open');
    overlay.classList.add('open');
    
    // Clear form errors
    clearFormErrors(modalId);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('modalOverlay');
    
    modal.classList.remove('open');
    overlay.classList.remove('open');
    
    // Clear form data
    const form = modal.querySelector('form');
    if (form) {
        form.reset();
        clearFormErrors(modalId);
    }
}

function clearFormErrors(modalId) {
    const modal = document.getElementById(modalId);
    const errorElements = modal.querySelectorAll('.error-message');
    errorElements.forEach(error => error.textContent = '');
}

// Validation functions
function validateName(name) {
    const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
    return nameRegex.test(name.trim());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // Minimum 8 characters, at least one lowercase, one uppercase, one number and one symbol
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
}

function register(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    
    let isValid = true;
    
    // Validate name (only letters)
    if (!validateName(name)) {
        document.getElementById('registerNameError').textContent = 'El nombre solo debe contener letras';
        isValid = false;
    } else if (name.length < 2) {
        document.getElementById('registerNameError').textContent = 'El nombre debe tener al menos 2 caracteres';
        isValid = false;
    } else {
        document.getElementById('registerNameError').textContent = '';
    }
    
    // Validate email
    if (!validateEmail(email)) {
        document.getElementById('registerEmailError').textContent = 'Por favor ingresa un correo electrónico válido';
        isValid = false;
    } else {
        document.getElementById('registerEmailError').textContent = '';
    }
    
    // Validate password
    if (!validatePassword(password)) {
        document.getElementById('registerPasswordError').textContent = 'La contraseña debe tener mínimo 8 caracteres, una minúscula, una mayúscula, un número y un símbolo';
        isValid = false;
    } else {
        document.getElementById('registerPasswordError').textContent = '';
    }
    
    if (isValid) {
        // Simulate user registration
        const user = {
            id: Date.now().toString(),
            name: name,
            email: email,
            password: password // In real app, this would be hashed
        };
        
        // Save user to localStorage (simulate database)
        const users = JSON.parse(localStorage.getItem('pedidosExpressUsers') || '[]');
        
        // Check if email already exists
        if (users.find(u => u.email === email)) {
            document.getElementById('registerEmailError').textContent = 'Este correo ya está registrado';
            return;
        }
        
        users.push(user);
        localStorage.setItem('pedidosExpressUsers', JSON.stringify(users));
        
        // Log in the user
        currentUser = user;
        localStorage.setItem('pedidosExpressUser', JSON.stringify(user));
        updateAuthDisplay();
        
        closeModal('registerModal');
        
        Swal.fire({
            icon: 'success',
            title: '¡Registro exitoso!',
            text: `Bienvenido ${user.name}`,
            timer: 2000,
            showConfirmButton: false
        });
    }
}

function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    let isValid = true;
    
    // Validate email
    if (!validateEmail(email)) {
        document.getElementById('loginEmailError').textContent = 'Por favor ingresa un correo electrónico válido';
        isValid = false;
    } else {
        document.getElementById('loginEmailError').textContent = '';
    }
    
    // Validate password
    if (!password) {
        document.getElementById('loginPasswordError').textContent = 'Por favor ingresa tu contraseña';
        isValid = false;
    } else {
        document.getElementById('loginPasswordError').textContent = '';
    }
    
    if (isValid) {
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('pedidosExpressUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = user;
            localStorage.setItem('pedidosExpressUser', JSON.stringify(user));
            updateAuthDisplay();
            closeModal('loginModal');
            
            Swal.fire({
                icon: 'success',
                title: '¡Bienvenido!',
                text: `Hola ${user.name}`,
                timer: 2000,
                showConfirmButton: false
            });
        } else {
            document.getElementById('loginEmailError').textContent = 'Correo o contraseña incorrectos';
        }
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('pedidosExpressUser');
    updateAuthDisplay();
    
    Swal.fire({
        icon: 'info',
        title: 'Sesión cerrada',
        text: 'Has cerrado sesión exitosamente',
        timer: 2000,
        showConfirmButton: false
    });
}

// Navigation Functions
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show target section
    const targetSection = document.getElementById(sectionName + 'Section');
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
        
        // Update navigation active state
        updateNavigation(sectionName);
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function updateNavigation(activeSection) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Add active class based on section
        if ((activeSection === 'home' && link.textContent.includes('Inicio')) ||
            (activeSection === 'products' && link.textContent.includes('Productos')) ||
            (activeSection === 'offers' && link.textContent.includes('Ofertas')) ||
            (activeSection === 'contact' && link.textContent.includes('Contacto'))) {
            link.classList.add('active');
        }
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('open');
}

// Search Functions
function searchProducts() {
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        performSearch(query);
    }
}

function searchProductsMobile() {
    const query = document.getElementById('mobileSearchInput').value.trim();
    if (query) {
        performSearch(query);
        toggleMobileMenu();
    }
}

function performSearch(query) {
    showSection('products');
    
    // Set search value and filter
    document.getElementById('searchInput').value = query;
    document.getElementById('mobileSearchInput').value = query;
    
    // Filter and display products
    filterProducts();
}

// Product Rendering Functions
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.id}')">
            <img src="${category.image}" alt="${category.name}">
            <div class="category-overlay">
                <div class="category-icon">${category.icon}</div>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        </div>
    `).join('');
}

function renderFeaturedOffers() {
    const featuredOffersGrid = document.getElementById('featuredOffersGrid');
    const featuredProducts = specialOffers.slice(0, 4);
    
    featuredOffersGrid.innerHTML = featuredProducts.map(product => 
        createProductCard(product)
    ).join('');
}

function renderAllProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => 
        createProductCard(product)
    ).join('');
}

function renderOffersSection() {
    const offersGrid = document.getElementById('offersGrid');
    offersGrid.innerHTML = specialOffers.map(product => 
        createProductCard(product)
    ).join('');
}

function createProductCard(product) {
    const discountBadge = product.discount ? 
        `<div class="discount-badge">-${product.discount}%</div>` : '';
    
    const originalPriceDisplay = product.originalPrice ? 
        `<span class="original-price">Bs ${product.originalPrice.toFixed(2)}</span>` : '';
    
    const priceClass = product.discount ? 'discounted' : '';
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${discountBadge}
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <span class="rating-text">(4.5)</span>
                </div>
                <div class="product-footer">
                    <div class="product-prices">
                        <span class="product-price ${priceClass}">Bs ${product.price.toFixed(2)}</span>
                        ${originalPriceDisplay}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Filter Functions
function filterByCategory(categoryId) {
    showSection('products');
    document.getElementById('categoryFilter').value = categoryId;
    filterProducts();
}

function filterProducts() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase().trim();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    let filteredProducts = [...products];
    
    // Apply search filter
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery)
        );
    }
    
    // Apply category filter
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product =>
            product.category === categoryFilter
        );
    }
    
    // Apply sorting
    switch (sortFilter) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        // default: keep original order
    }
    
    // Render filtered products
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = filteredProducts.map(product => 
        createProductCard(product)
    ).join('');
}

// Cart Functions
function loadCart() {
    const savedCart = localStorage.getItem('pedidosExpressCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveCart() {
    localStorage.setItem('pedidosExpressCart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartDisplay();
    
    Swal.fire({
        icon: 'success',
        title: '¡Agregado al carrito!',
        text: `${product.name} se agregó al carrito`,
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
    });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    renderCartItems();
    
    Swal.fire({
        icon: 'info',
        title: 'Producto eliminado',
        text: 'El producto se eliminó del carrito',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
    });
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartDisplay();
        renderCartItems();
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        emptyCart.style.display = 'block';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        emptyCart.style.display = 'none';
        cartFooter.style.display = 'block';
        renderCartItems();
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-header">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">Bs ${item.price.toFixed(2)}</span>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <div class="cart-item-footer">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <span class="cart-item-total">Bs ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    const isOpen = cartSidebar.classList.contains('open');
    
    if (isOpen) {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    } else {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
        updateCartDisplay();
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Carrito vacío',
            text: 'Agrega algunos productos antes de proceder al pago'
        });
        return;
    }
    
    if (!currentUser) {
        Swal.fire({
            icon: 'info',
            title: 'Inicia sesión',
            text: 'Debes iniciar sesión para proceder al pago',
            showCancelButton: true,
            confirmButtonText: 'Iniciar Sesión',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                toggleCart();
                showLoginModal();
            }
        });
        return;
    }
    
    toggleCart();
    showCheckoutModal();
}

// Checkout Functions
function showCheckoutModal() {
    openModal('checkoutModal');
    renderCheckoutItems();
    populateDeliveryInfo();
}

function renderCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-details">Cantidad: ${item.quantity} × Bs ${item.price.toFixed(2)}</div>
            </div>
            <div class="checkout-item-total">Bs ${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    checkoutTotal.textContent = totalPrice.toFixed(2);
}

function populateDeliveryInfo() {
    if (currentUser) {
        document.getElementById('deliveryName').value = currentUser.name;
    }
}

function toggleInvoiceFields() {
    const needInvoice = document.getElementById('needInvoice').checked;
    const invoiceFields = document.getElementById('invoiceFields');
    
    invoiceFields.style.display = needInvoice ? 'block' : 'none';
    
    // Clear invoice fields if not needed
    if (!needInvoice) {
        document.getElementById('invoiceNit').value = '';
        document.getElementById('invoiceName').value = '';
    }
}

function processOrder(event) {
    event.preventDefault();
    
    // Validate all fields
    if (!validateCheckoutForm()) {
        return;
    }
    
    const formData = getCheckoutFormData();
    const orderNumber = generateOrderNumber();
    
    // Create order object
    const order = {
        orderNumber,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        customer: formData,
        date: new Date().toISOString(),
        status: 'pendiente'
    };
    
    // Save order to localStorage
    saveOrder(order);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();
    
    // Close modal
    closeModal('checkoutModal');
    
    // Show success message with order details
    showOrderConfirmation(order);
}

function validateCheckoutForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('#checkoutModal .error-message').forEach(error => {
        error.textContent = '';
    });
    
    // Validate delivery name
    const deliveryName = document.getElementById('deliveryName').value.trim();
    if (!validateName(deliveryName)) {
        document.getElementById('deliveryNameError').textContent = 'El nombre solo debe contener letras';
        isValid = false;
    }
    
    // Validate phone
    const deliveryPhone = document.getElementById('deliveryPhone').value.trim();
    if (!deliveryPhone) {
        document.getElementById('deliveryPhoneError').textContent = 'El teléfono es obligatorio';
        isValid = false;
    }
    
    // Validate address
    const deliveryAddress = document.getElementById('deliveryAddress').value.trim();
    if (!deliveryAddress) {
        document.getElementById('deliveryAddressError').textContent = 'La dirección es obligatoria';
        isValid = false;
    }
    
    // Validate payment method
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        document.getElementById('paymentMethodError').textContent = 'Selecciona un método de pago';
        isValid = false;
    }
    
    // Validate invoice fields if needed
    const needInvoice = document.getElementById('needInvoice').checked;
    if (needInvoice) {
        const invoiceNit = document.getElementById('invoiceNit').value.trim();
        const invoiceName = document.getElementById('invoiceName').value.trim();
        
        if (!invoiceNit) {
            document.getElementById('invoiceNitError').textContent = 'El NIT es obligatorio';
            isValid = false;
        }
        
        if (!invoiceName) {
            document.getElementById('invoiceNameError').textContent = 'La razón social es obligatoria';
            isValid = false;
        }
    }
    
    return isValid;
}

function getCheckoutFormData() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const needInvoice = document.getElementById('needInvoice').checked;
    
    return {
        deliveryName: document.getElementById('deliveryName').value.trim(),
        deliveryPhone: document.getElementById('deliveryPhone').value.trim(),
        deliveryAddress: document.getElementById('deliveryAddress').value.trim(),
        paymentMethod,
        needInvoice,
        invoiceNit: needInvoice ? document.getElementById('invoiceNit').value.trim() : '',
        invoiceName: needInvoice ? document.getElementById('invoiceName').value.trim() : ''
    };
}

function generateOrderNumber() {
    return 'PE' + Date.now().toString().slice(-8);
}

function saveOrder(order) {
    const orders = JSON.parse(localStorage.getItem('pedidosExpressOrders') || '[]');
    orders.push(order);
    localStorage.setItem('pedidosExpressOrders', JSON.stringify(orders));
}

function showOrderConfirmation(order) {
    const paymentInstructions = getPaymentInstructions(order.customer.paymentMethod);
    const invoiceSection = order.customer.needInvoice ? 
        `<div style="margin-top: 15px; padding: 10px; background: #f0f9ff; border-radius: 8px;">
            <strong>📄 Datos de Facturación:</strong><br>
            NIT: ${order.customer.invoiceNit}<br>
            Razón Social: ${order.customer.invoiceName}
        </div>` : '';
    
    const itemsList = order.items.map(item => 
        `<div style="display: flex; align-items: center; gap: 10px; margin: 5px 0;">
            <img src="${item.image}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;">
            <div style="flex: 1;">
                <strong>${item.name}</strong><br>
                <small>${item.quantity} × Bs ${item.price.toFixed(2)} = Bs ${(item.price * item.quantity).toFixed(2)}</small>
            </div>
        </div>`
    ).join('');
    
    Swal.fire({
        icon: 'success',
        title: '¡Pedido Realizado!',
        html: `
            <div style="text-align: left;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <strong style="font-size: 18px; color: #059669;">Número de Pedido: ${order.orderNumber}</strong>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <strong>📦 Productos:</strong>
                    <div style="max-height: 150px; overflow-y: auto; margin-top: 10px;">
                        ${itemsList}
                    </div>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <strong>📍 Entrega:</strong><br>
                    ${order.customer.deliveryName}<br>
                    ${order.customer.deliveryAddress}<br>
                    📞 ${order.customer.deliveryPhone}
                </div>
                
                <div style="margin-bottom: 15px;">
                    <strong>💰 Total: Bs ${order.total.toFixed(2)}</strong><br>
                    Método de pago: ${getPaymentMethodName(order.customer.paymentMethod)}
                </div>
                
                ${invoiceSection}
                
                <div style="margin-top: 15px; padding: 10px; background: #fef3c7; border-radius: 8px;">
                    <strong>💳 Instrucciones de Pago:</strong><br>
                    ${paymentInstructions}
                </div>
                
                <div style="margin-top: 15px; text-align: center; font-size: 14px; color: #6b7280;">
                    📱 Te contactaremos pronto para confirmar tu pedido
                </div>
            </div>
        `,
        confirmButtonText: 'Entendido',
        customClass: {
            popup: 'swal-wide'
        }
    });
}

function getPaymentMethodName(method) {
    const methods = {
        'tigo': 'Tigo Money',
        'qr': 'Código QR',
        'whatsapp': 'WhatsApp'
    };
    return methods[method] || method;
}

function getPaymentInstructions(paymentMethod) {
    const instructions = {
        'tigo': 'Realiza la transferencia a: <strong>*777# - 77777777</strong><br>Envía el comprobante por WhatsApp: +591 7 77777777',
        'qr': 'Escanea nuestro código QR para realizar el pago<br>Envía el comprobante por WhatsApp: +591 7 77777777',
        'whatsapp': 'Contáctanos por WhatsApp: <strong>+591 7 77777777</strong><br>Te ayudaremos con el proceso de pago'
    };
    
    return instructions[paymentMethod] || 'Te contactaremos para coordinar el pago';
}

// Event listeners for modal overlay clicks
document.getElementById('modalOverlay').addEventListener('click', function() {
    const openModals = document.querySelectorAll('.modal.open');
    openModals.forEach(modal => {
        modal.classList.remove('open');
    });
    this.classList.remove('open');
});

// Allow Enter key to search
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchProducts();
    }
});

document.getElementById('mobileSearchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchProductsMobile();
    }
});

// Add custom SweetAlert styles
const style = document.createElement('style');
style.textContent = `
    .swal-wide {
        width: 90% !important;
        max-width: 600px !important;
    }
    .swal2-html-container {
        max-height: 400px !important;
        overflow-y: auto !important;
    }
`;
document.head.appendChild(style);
