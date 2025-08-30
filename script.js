// Datos de productos de ejemplo
let products = [
    {
        id: 1,
        name: "Torno CNC Industrial",
        category: "maquinaria",
        description: "Torno de control numérico de alta precisión para fabricación industrial. Incluye sistema de refrigeración y herramientas de corte.",
        price: 45000,
        image: "fas fa-cog",
        hasMultipleImages: true,
        images: [
            {
                base64: "https://via.placeholder.com/400x300/007bff/ffffff?text=Torno+CNC+Vista+Frontal",
                name: "Torno CNC - Vista Frontal"
            },
            {
                base64: "https://via.placeholder.com/400x300/28a745/ffffff?text=Torno+CNC+Vista+Lateral",
                name: "Torno CNC - Vista Lateral"
            },
            {
                base64: "https://via.placeholder.com/400x300/ff9800/ffffff?text=Torno+CNC+Vista+Superior",
                name: "Torno CNC - Vista Superior"
            }
        ],
        specifications: {
            "Capacidad": "500mm x 1000mm",
            "Precisión": "±0.01mm",
            "Potencia": "15kW",
            "Peso": "2500kg"
        },
        stock: 3
    },
    {
        id: 2,
        name: "Fresadora Universal",
        category: "maquinaria",
        description: "Fresadora de 5 ejes con mesa de trabajo amplia y sistema de control avanzado para operaciones complejas.",
        price: 32000,
        image: "fas fa-cogs",
        hasMultipleImages: true,
        images: [
            {
                base64: "https://via.placeholder.com/400x300/dc3545/ffffff?text=Fresadora+Vista+Principal",
                name: "Fresadora - Vista Principal"
            },
            {
                base64: "https://via.placeholder.com/400x300/17a2b8/ffffff?text=Fresadora+Mesa+de+Trabajo",
                name: "Fresadora - Mesa de Trabajo"
            }
        ],
        specifications: {
            "Mesa": "1200mm x 300mm",
            "Ejes": "5 ejes controlados",
            "Velocidad": "6000 RPM",
            "Peso": "1800kg"
        },
        stock: 2
    },
    {
        id: 3,
        name: "Taladro de Columna",
        category: "maquinaria",
        description: "Taladro industrial de columna con mesa ajustable y sistema de transmisión por engranajes.",
        price: 8500,
        image: "fas fa-drill",
        specifications: {
            "Capacidad": "32mm",
            "Altura": "1200mm",
            "Potencia": "2.2kW",
            "Peso": "450kg"
        },
        stock: 5
    },
    {
        id: 4,
        name: "Set de Herramientas Profesionales",
        category: "herramientas",
        description: "Set completo de herramientas de mano para mecánica industrial, incluye 150 piezas de alta calidad.",
        price: 1200,
        image: "fas fa-tools",
        specifications: {
            "Piezas": "150 herramientas",
            "Material": "Acero cromado",
            "Estuche": "Maletín resistente",
            "Garantía": "2 años"
        },
        stock: 25
    },
    {
        id: 5,
        name: "Compresor de Aire Industrial",
        category: "equipos",
        description: "Compresor de aire de dos etapas con tanque de 500 litros y motor de 10HP para uso industrial intensivo.",
        price: 8500,
        image: "fas fa-wind",
        specifications: {
            "Capacidad": "500 litros",
            "Potencia": "10HP",
            "Presión": "150 PSI",
            "Consumo": "7.5kW"
        },
        stock: 4
    },
    {
        id: 6,
        name: "Soldadora TIG Inverter",
        category: "equipos",
        description: "Soldadora TIG de alta frecuencia con control digital y múltiples funciones para soldadura de precisión.",
        price: 2800,
        image: "fas fa-fire",
        hasMultipleImages: true,
        images: [
            {
                base64: "https://via.placeholder.com/400x300/fd7e14/ffffff?text=Soldadora+TIG+Principal",
                name: "Soldadora - Vista Principal"
            },
            {
                base64: "https://via.placeholder.com/400x300/e83e8c/ffffff?text=Soldadora+Panel+Control",
                name: "Soldadora - Panel de Control"
            },
            {
                base64: "https://via.placeholder.com/400x300/6c757d/ffffff?text=Soldadora+Accesorios",
                name: "Soldadora - Accesorios"
            }
        ],
        specifications: {
            "Corriente": "200A",
            "Frecuencia": "50-60Hz",
            "Peso": "8kg",
            "Garantía": "3 años"
        },
        stock: 8
    },
    {
        id: 7,
        name: "Bomba Hidráulica Industrial",
        category: "equipos",
        description: "Bomba hidráulica de engranajes con alta eficiencia y bajo nivel de ruido para sistemas hidráulicos.",
        price: 1800,
        image: "fas fa-tint",
        specifications: {
            "Flujo": "50 L/min",
            "Presión": "250 bar",
            "Potencia": "5.5kW",
            "Peso": "45kg"
        },
        stock: 12
    },
    {
        id: 8,
        name: "Rodamientos de Precisión",
        category: "repuestos",
        description: "Set de rodamientos de bolas de alta precisión para aplicaciones industriales críticas.",
        price: 450,
        image: "fas fa-circle",
        specifications: {
            "Tipo": "Rodamiento de bolas",
            "Precisión": "P5",
            "Material": "Acero inoxidable",
            "Cantidad": "10 unidades"
        },
        stock: 50
    }
];

// Variables globales
let filteredProducts = [...products];
let currentCategory = 'todos';

// Elementos del DOM
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('productModal');
const modalBody = document.querySelector('.modal-body');
const closeModal = document.querySelector('.close');

// Función de prueba para búsqueda
function testSearch() {
    console.log('=== PRUEBA DE BÚSQUEDA ===');
    
    console.log('Estado actual:');
    console.log('- searchInput:', searchInput);
    console.log('- products:', products);
    console.log('- filteredProducts:', filteredProducts);
    console.log('- productsGrid:', productsGrid);
    
    // Probar búsqueda
    if (searchInput) {
        searchInput.value = 'torno';
        console.log('Simulando búsqueda de "torno"');
        handleSearch();
    } else {
        console.error('searchInput no disponible');
    }
    
    console.log('=== FIN DE PRUEBA ===');
}

// Función de prueba para modal
function testModal() {
    console.log('=== PRUEBA DE MODAL ===');
    
    if (products.length > 0) {
        const firstProduct = products[0];
        console.log('Abriendo modal para:', firstProduct);
        viewProduct(firstProduct.id);
    } else {
        console.error('No hay productos para probar');
    }
    
    console.log('=== FIN DE PRUEBA ===');
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== INICIALIZANDO CATÁLOGO ===');
    
    console.log('Elementos del DOM:');
    console.log('- productsGrid:', document.getElementById('productsGrid'));
    console.log('- searchInput:', document.getElementById('searchInput'));
    console.log('- productModal:', document.getElementById('productModal'));
    
    initializeProducts();
    setupEventListeners();
    loadProductsFromStorage();
    
    console.log('=== INICIALIZACIÓN COMPLETADA ===');
});

// Configurar event listeners
function setupEventListeners() {
    console.log('Configurando event listeners');
    
    // Búsqueda
    if (searchInput) {
        console.log('Configurando búsqueda en:', searchInput);
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch();
            }
        });
        console.log('Event listeners de búsqueda configurados');
    } else {
        console.error('searchInput no encontrado para configurar event listeners');
    }
    
    // Filtros de categoría
    filterButtons.forEach(button => {
        button.addEventListener('click', handleCategoryFilter);
    });
    
    // Modal
    closeModal.addEventListener('click', closeProductModal);
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });
    

    
    // Navegación móvil
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
    
    // Smooth scrolling para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicializar productos
function initializeProducts() {
    console.log('Inicializando productos');
    
    // Cargar productos del localStorage o usar los de ejemplo
    const savedProducts = localStorage.getItem('catalogProducts');
    if (savedProducts) {
        console.log('Productos encontrados en localStorage');
        products = JSON.parse(savedProducts);
        filteredProducts = [...products];
        console.log('Productos cargados:', products.length);
    } else {
        console.log('Usando productos de ejemplo');
        console.log('Productos disponibles:', products.length);
    }
    
    renderProducts();
}



// Renderizar productos
function renderProducts() {
    console.log('Renderizando productos');
    console.log('productsGrid:', productsGrid);
    console.log('filteredProducts:', filteredProducts);
    
    if (!productsGrid) {
        console.error('productsGrid no encontrado');
        return;
    }
    
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        console.log('No hay productos para mostrar');
        productsGrid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta ajustar los filtros o la búsqueda</p>
            </div>
        `;
        return;
    }
    
    console.log(`Renderizando ${filteredProducts.length} productos`);
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    console.log('Productos renderizados correctamente');
}

// Crear tarjeta de producto
function createProductCard(product) {
    console.log('Creando tarjeta para producto:', product);
    
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Determinar qué imagen mostrar
    let imageContent = '';
    if (product.hasMultipleImages && product.images && product.images.length > 0) {
        // Mostrar la primera imagen como principal, con indicador de múltiples imágenes
        imageContent = `
            <div class="product-image multiple-images">
                <img src="${product.images[0].base64}" alt="${product.name}" class="product-custom-image">
                <div class="image-counter">+${product.images.length - 1}</div>
            </div>
        `;
    } else if (product.hasCustomImage) {
        imageContent = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="product-custom-image">
            </div>
        `;
    } else {
        imageContent = `
            <div class="product-image">
                <i class="${product.image}"></i>
            </div>
        `;
    }
    
    card.innerHTML = `
        ${imageContent}
        <div class="product-info">
            <div class="product-category">${product.category.toUpperCase()}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-actions">
                ${product.hasMultipleImages && product.images && product.images.length > 0 ? `
                    <button class="btn btn-primary btn-small" onclick="openImageZoomFromCard(${product.id})">
                        <i class="fas fa-eye"></i> Ver Detalles
                    </button>
                ` : `
                    <button class="btn btn-primary btn-small" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i> Ver Detalles
                    </button>
                `}
            </div>
        </div>
    `;
    
    console.log('Tarjeta creada correctamente');
    return card;
}

// Manejar búsqueda
function handleSearch() {
    console.log('Búsqueda iniciada');
    
    if (!searchInput) {
        console.error('searchInput no encontrado');
        return;
    }
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    console.log('Término de búsqueda:', searchTerm);
    
    // Verificar si se escribió "abrir" para acceso administrativo
    if (searchTerm === 'abrir' || searchTerm === 'admin' || searchTerm === 'administrador') {
        showNotification('Acceso administrativo detectado. Abriendo panel...', 'info');
        setTimeout(() => {
            showAuthModal();
        }, 1000);
        return;
    }
    
    if (searchTerm === '') {
        console.log('Búsqueda vacía, mostrando todos los productos');
        filteredProducts = products.filter(product => 
            currentCategory === 'todos' || product.category === currentCategory
        );
    } else {
        console.log('Filtrando productos por término:', searchTerm);
        filteredProducts = products.filter(product => 
            (currentCategory === 'todos' || product.category === currentCategory) &&
            (product.name.toLowerCase().includes(searchTerm) ||
             product.description.toLowerCase().includes(searchTerm) ||
             product.category.toLowerCase().includes(searchTerm))
        );
    }
    
    console.log('Productos filtrados:', filteredProducts.length);
    renderProducts();
}



// Ver producto en modal
function viewProduct(productId) {
    console.log('Abriendo modal para producto ID:', productId);
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Producto no encontrado con ID:', productId);
        return;
    }
    
    console.log('Producto encontrado:', product);
    
    // Crear contenido de imágenes
    let imageContent = '';
    if (product.hasMultipleImages && product.images && product.images.length > 0) {
        // Galería de múltiples imágenes
        imageContent = `
            <div class="image-gallery">
                <div class="gallery-thumbnails">
                    ${product.images.map((img, index) => `
                        <div class="gallery-thumbnail ${index === 0 ? 'active' : ''}" onclick="showImage(${index})">
                            <img src="${img.base64}" alt="${img.name}" title="${img.name}">
                        </div>
                    `).join('')}
                </div>
                                        <div class="main-image-container">
                            <img src="${product.images[0].base64}" alt="${product.name}" id="mainProductImage" class="main-product-image" onclick="openImageZoom()">
                            <div class="image-info">
                                <span class="image-name">${product.images[0].name}</span>
                                <span class="image-counter">1 / ${product.images.length}</span>
                            </div>
                        </div>
                ${product.images.length > 1 ? `
                    <div class="image-navigation">
                        <button class="nav-btn prev" onclick="changeImage(-1)">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="nav-btn next" onclick="changeImage(1)">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    } else if (product.hasCustomImage) {
        imageContent = `
            <div class="modal-image">
                <img src="${product.image}" alt="${product.name}" class="product-modal-custom-image">
            </div>
        `;
    } else {
        imageContent = `
            <div class="modal-image">
                <i class="${product.image}"></i>
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="product-modal">
            <div class="product-modal-header">
                <h2>${product.name}</h2>
                <span class="product-category">${product.category.toUpperCase()}</span>
            </div>
            <div class="product-modal-content">
                ${imageContent}
                <div class="product-modal-details">
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-specifications">
                        <h4>Especificaciones Técnicas:</h4>
                        <ul>
                            ${Object.entries(product.specifications).map(([key, value]) => 
                                `<li><strong>${key}:</strong> ${value}</li>`
                            ).join('')}
                        </ul>
                    </div>
                    
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="closeProductModal()">
                            <i class="fas fa-times"></i> Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Guardar referencia a las imágenes del producto actual
    window.currentProductImages = product.hasMultipleImages ? product.images : null;
    window.currentImageIndex = 0;
    
    console.log('Modal configurado, mostrando...');
    console.log('productModal:', productModal);
    
    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    console.log('Modal mostrado correctamente');
}

// Cerrar modal
function closeProductModal() {
    productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Limpiar variables globales
    window.currentProductImages = null;
    window.currentImageIndex = 0;
}

// Funciones para el modal de imagen ampliada
function openImageZoom() {
    if (!window.currentProductImages || window.currentImageIndex === undefined) return;
    
    const currentImage = window.currentProductImages[window.currentImageIndex];
    const imageZoomModal = document.getElementById('imageZoomModal');
    const imageZoomImage = document.getElementById('imageZoomImage');
    const imageZoomInfo = document.getElementById('imageZoomInfo');
    const imageZoomNav = document.getElementById('imageZoomNav');
    
    // Configurar imagen ampliada
    imageZoomImage.src = currentImage.base64;
    imageZoomInfo.innerHTML = `
        <strong>${currentImage.name}</strong><br>
        <small>${window.currentImageIndex + 1} / ${window.currentProductImages.length}</small>
    `;
    
    // Configurar navegación si hay múltiples imágenes
    if (window.currentProductImages.length > 1) {
        imageZoomNav.innerHTML = `
            <button class="nav-btn" onclick="changeZoomImage(-1)">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button class="nav-btn" onclick="changeZoomImage(1)">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
    } else {
        imageZoomNav.innerHTML = '';
    }
    
    // Mostrar modal
    imageZoomModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Función para abrir modal de imagen ampliada desde la tarjeta del producto
function openImageZoomFromCard(productId) {
    console.log('Abriendo modal de imagen ampliada para producto ID:', productId);
    
    const product = products.find(p => p.id === productId);
    if (!product || !product.hasMultipleImages || !product.images || product.images.length === 0) {
        console.error('Producto no encontrado o sin múltiples imágenes');
        return;
    }
    
    // Configurar variables globales para el modal
    window.currentProductImages = product.images;
    window.currentImageIndex = 0;
    
    // Abrir el modal de imagen ampliada
    openImageZoom();
}

function closeImageZoom() {
    const imageZoomModal = document.getElementById('imageZoomModal');
    imageZoomModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function changeZoomImage(direction) {
    if (!window.currentProductImages) return;
    
    let newIndex = window.currentImageIndex + direction;
    
    if (newIndex < 0) {
        newIndex = window.currentProductImages.length - 1;
    } else if (newIndex >= window.currentProductImages.length) {
        newIndex = 0;
    }
    
    // Cambiar imagen en el modal ampliado
    window.currentImageIndex = newIndex;
    const currentImage = window.currentProductImages[newIndex];
    const imageZoomImage = document.getElementById('imageZoomImage');
    const imageZoomInfo = document.getElementById('imageZoomInfo');
    
    imageZoomImage.src = currentImage.base64;
    imageZoomInfo.innerHTML = `
        <strong>${currentImage.name}</strong><br>
        <small>${newIndex + 1} / ${window.currentProductImages.length}</small>
    `;
    
    // Actualizar también la imagen en el modal principal
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        mainImage.src = currentImage.base64;
    }
    
    // Actualizar galería activa
    const galleryThumbnails = document.querySelectorAll('.gallery-thumbnail');
    galleryThumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === newIndex);
    });
    
    // Actualizar contador en el modal principal
    const imageCounter = document.querySelector('.image-counter');
    const imageName = document.querySelector('.image-name');
    
    if (imageCounter) {
        imageCounter.textContent = `${newIndex + 1} / ${window.currentProductImages.length}`;
    }
    
    if (imageName) {
        imageName.textContent = currentImage.name;
    }
}

// Cerrar modal de imagen ampliada al hacer clic fuera
document.addEventListener('click', function(event) {
    const imageZoomModal = document.getElementById('imageZoomModal');
    if (event.target === imageZoomModal) {
        closeImageZoom();
    }
});

// Cerrar modal de imagen ampliada con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeImageZoom();
    }
});

// Funciones para navegar entre imágenes
function showImage(index) {
    if (!window.currentProductImages || index < 0 || index >= window.currentProductImages.length) return;
    
    window.currentImageIndex = index;
    const mainImage = document.getElementById('mainProductImage');
    const imageCounter = document.querySelector('.image-counter');
    const imageName = document.querySelector('.image-name');
    
    if (mainImage) {
        mainImage.src = window.currentProductImages[index].base64;
    }
    
    if (imageCounter) {
        imageCounter.textContent = `${index + 1} / ${window.currentProductImages.length}`;
    }
    
    if (imageName) {
        imageName.textContent = window.currentProductImages[index].name;
    }
    
    // Actualizar galería activa
    const galleryThumbnails = document.querySelectorAll('.gallery-thumbnail');
    galleryThumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

function changeImage(direction) {
    if (!window.currentProductImages) return;
    
    let newIndex = window.currentImageIndex + direction;
    
    if (newIndex < 0) {
        newIndex = window.currentProductImages.length - 1;
    } else if (newIndex >= window.currentProductImages.length) {
        newIndex = 0;
    }
    
    showImage(newIndex);
}







// Mostrar notificación
function showNotification(message, type = 'info') {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos de la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        maxWidth: '300px',
        animation: 'slideInRight 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Cargar productos desde localStorage
function loadProductsFromStorage() {
    const savedProducts = localStorage.getItem('catalogProducts');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
        filteredProducts = [...products];
        renderProducts();
    }
}

// Guardar productos en localStorage
function saveProductsToStorage() {
    localStorage.setItem('catalogProducts', JSON.stringify(products));
}

// Funciones para el panel de administrador
function addProduct(productData) {
    const newProduct = {
        id: Date.now(),
        ...productData,
        specifications: productData.specifications || {},
        stock: parseInt(productData.stock) || 0
    };
    
    products.push(newProduct);
    filteredProducts = [...products];
    renderProducts();
    saveProductsToStorage();
    
    // Actualizar contadores y estadísticas
    updateCategoryCounts();
    updateProductCounter();
    
    showNotification('Producto agregado correctamente', 'success');
}

function updateProduct(productId, productData) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
        products[index] = { ...products[index], ...productData };
        filteredProducts = [...products];
        renderProducts();
        saveProductsToStorage();
        
        showNotification('Producto actualizado correctamente', 'success');
    }
}

function deleteProduct(productId) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        products = products.filter(p => p.id !== productId);
        filteredProducts = filteredProducts.filter(p => p.id !== productId);
        renderProducts();
        saveProductsToStorage();
        
        showNotification('Producto eliminado correctamente', 'success');
    }
}

// Animaciones CSS adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .product-modal {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }
    
    .product-modal-header {
        border-bottom: 2px solid var(--primary-color);
        padding-bottom: 1rem;
    }
    
    .product-modal-content {
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 2rem;
    }
    
    .product-modal-image {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 8rem;
        color: var(--primary-color);
        background: var(--secondary-bg);
        border-radius: 12px;
        padding: 2rem;
        overflow: hidden;
        position: relative;
    }
    
    .product-modal-custom-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 12px;
    }
    
    .product-specifications {
        margin: 1.5rem 0;
    }
    
    .product-specifications ul {
        list-style: none;
        padding: 0;
    }
    
    .product-specifications li {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--border-color);
    }
    
    .product-stock {
        font-size: 1.1rem;
        color: #666;
        margin-bottom: 1rem;
    }
    
    .no-products {
        text-align: center;
        padding: 3rem;
        grid-column: 1 / -1;
    }
    
    .no-products h3 {
        margin-bottom: 1rem;
        color: #666;
    }
    
    .no-products p {
        color: #999;
    }
    
    @media (max-width: 768px) {
        .product-modal-content {
            grid-template-columns: 1fr;
        }
        
        .product-modal-image {
            font-size: 4rem;
        }
        
        .product-modal-custom-image {
            max-height: 200px;
        }
    }
`;

document.head.appendChild(style);

// ===== SISTEMA DE ACCESO SECRETO AL ADMIN =====

// Contraseña del admin (primera capa de seguridad - acceso secreto)
const ADMIN_PASSWORD = "1990";

// Variables para el modal de autenticación
let authModal, authForm, adminPasswordInput, authClose, authCancel;

// Inicializar sistema de acceso secreto
function initializeSecretAccess() {
    // Obtener elementos del modal de autenticación
    authModal = document.getElementById('authModal');
    authForm = document.getElementById('authForm');
    adminPasswordInput = document.getElementById('adminPassword');
    authClose = document.querySelector('.auth-close');
    authCancel = document.querySelector('.auth-cancel');
    
    // Configurar event listeners
    if (authForm) {
        authForm.addEventListener('submit', handleAuthSubmit);
    }
    
    if (authClose) {
        authClose.addEventListener('click', closeAuthModal);
    }
    
    if (authCancel) {
        authCancel.addEventListener('click', closeAuthModal);
    }
    
    // Cerrar modal al hacer clic fuera
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                closeAuthModal();
            }
        });
    }
    
    // Configurar combinación de teclas secreta (Ctrl + Shift + A)
    document.addEventListener('keydown', handleSecretKeyCombination);
    
    // Verificar si ya se accedió al admin y mostrar el botón
    checkAdminAccess();
}

// Manejar combinación de teclas secreta
function handleSecretKeyCombination(e) {
    // Ctrl + Shift + A
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        showAuthModal();
    }
}

// Mostrar modal de autenticación
function showAuthModal() {
    if (authModal) {
        authModal.style.display = 'block';
        adminPasswordInput.focus();
        
        // Limpiar campo de contraseña
        adminPasswordInput.value = '';
        
        // Agregar clase para animación
        setTimeout(() => {
            authModal.classList.add('show');
        }, 10);
    }
}

// Cerrar modal de autenticación
function closeAuthModal() {
    if (authModal) {
        authModal.classList.remove('show');
        setTimeout(() => {
            authModal.style.display = 'none';
        }, 300);
    }
}

// Verificar si ya se accedió al admin
function checkAdminAccess() {
    const hasAccessedAdmin = localStorage.getItem('adminAccessed');
    const adminLink = document.querySelector('.admin-link');
    
    if (hasAccessedAdmin === 'true' && adminLink) {
        // Mostrar el botón de admin
        adminLink.classList.add('visible');
        
        // Agregar event listener para el botón visible
        adminLink.addEventListener('click', (e) => {
            e.preventDefault();
            showAuthModal();
        });
    } else if (adminLink) {
        // Ocultar enlace admin si no se ha accedido
        adminLink.classList.remove('visible');
    }
}

// Marcar que se accedió al admin
function markAdminAccessed() {
    const wasFirstTime = !localStorage.getItem('adminAccessed');
    localStorage.setItem('adminAccessed', 'true');
    
    if (wasFirstTime) {
        showNotification('Panel de administrador habilitado. El botón estará visible en futuras visitas.', 'success');
    }
    
    checkAdminAccess();
}

// Resetear acceso al admin
function resetAdminAccess() {
    if (confirm('¿Estás seguro de que quieres ocultar el botón de administrador? Podrás volver a acceder usando Ctrl + Shift + A.')) {
        localStorage.removeItem('adminAccessed');
        checkAdminAccess();
        closeAuthModal();
        showNotification('Botón de administrador ocultado. Usa Ctrl + Shift + A para volver a acceder.', 'info');
    }
}

// Manejar envío del formulario de autenticación
function handleAuthSubmit(e) {
    e.preventDefault();
    
    const password = adminPasswordInput.value.trim();
    
    if (password === ADMIN_PASSWORD) {
        // Contraseña correcta - marcar acceso y redirigir
        markAdminAccessed();
        showNotification('Acceso autorizado. Redirigiendo...', 'success');
        setTimeout(() => {
            window.location.href = 'admin-access.html';
        }, 1500);
    } else {
        // Contraseña incorrecta
        showNotification('Contraseña incorrecta. Intente nuevamente.', 'error');
        adminPasswordInput.value = '';
        adminPasswordInput.focus();
        
        // Agregar efecto de shake
        authForm.classList.add('shake');
        setTimeout(() => {
            authForm.classList.remove('shake');
        }, 500);
    }
}

// Agregar efecto de shake para contraseña incorrecta
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .shake {
        animation: shake 0.5s ease-in-out;
    }
    
    .auth-modal.show {
        animation: fadeIn 0.3s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }
`;

document.head.appendChild(shakeStyle);

// Inicializar sistema de acceso secreto cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initializeSecretAccess();
}); 