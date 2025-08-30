// Variables globales del admin
let adminProducts = [];
let currentEditingProduct = null;
let activityLog = [];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
    setupAdminEventListeners();
});

// Inicializar panel de administrador
function initializeAdmin() {
    loadProductsFromStorage();
    updateDashboard();
    renderProductsTable();
    loadActivityLog();
}

// Configurar event listeners del admin
function setupAdminEventListeners() {
    // Búsqueda
    const adminSearchInput = document.getElementById('adminSearchInput');
    
    if (adminSearchInput) {
        adminSearchInput.addEventListener('input', handleAdminSearch);
    }
    
    // Formulario de producto
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductFormSubmit);
    }
    
    // Formulario de edición
    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditFormSubmit);
    }
}

// Cargar productos desde localStorage
function loadProductsFromStorage() {
    const savedProducts = localStorage.getItem('catalogProducts');
    if (savedProducts) {
        adminProducts = JSON.parse(savedProducts);
    } else {
        // Si no hay productos guardados, usar los de ejemplo del script principal
        adminProducts = [
            {
                id: 1,
                name: "Torno CNC Industrial",
                category: "general",
                description: "Torno de control numérico de alta precisión para fabricación industrial. Incluye sistema de refrigeración y herramientas de corte.",
                price: 45000,
                image: "fas fa-cog",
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
                category: "general",
                description: "Fresadora de 5 ejes con mesa de trabajo amplia y sistema de control avanzado para operaciones complejas.",
                price: 32000,
                image: "fas fa-cogs",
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
                category: "general",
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
            }
        ];
        saveProductsToStorage();
    }
}

// Guardar productos en localStorage
function saveProductsToStorage() {
    console.log('Guardando productos en localStorage:', adminProducts);
    localStorage.setItem('catalogProducts', JSON.stringify(adminProducts));
    
    // Verificar que se guardó correctamente
    const saved = localStorage.getItem('catalogProducts');
    console.log('Productos guardados:', saved ? JSON.parse(saved) : 'null');
}

// Mostrar sección específica
function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Actualizar navegación activa
        document.querySelectorAll('.admin-nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Marcar como activo el enlace correspondiente
        const activeLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // Actualizar contenido según la sección
    if (sectionId === 'dashboard') {
        updateDashboard();
    } else if (sectionId === 'products') {
        renderProductsTable();
    }
}

// Actualizar dashboard
function updateDashboard() {
    updateDashboardStats();
    updateRecentActivity();
}

// Actualizar estadísticas del dashboard
function updateDashboardStats() {
    const totalProducts = adminProducts.length;
    
    document.getElementById('totalProducts').textContent = totalProducts;
}

// Actualizar actividad reciente
function updateRecentActivity() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const recentActivities = activityLog.slice(-5).reverse();
    
    if (recentActivities.length === 0) {
        activityList.innerHTML = '<p class="no-activity">No hay actividad reciente</p>';
        return;
    }
    
    const activityHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${formatTime(activity.timestamp)}</div>
            </div>
        </div>
    `).join('');
    
    activityList.innerHTML = activityHTML;
}

// Agregar actividad al log
function addActivity(text, icon = 'info-circle') {
    const activity = {
        text,
        icon,
        timestamp: new Date()
    };
    
    activityLog.push(activity);
    
    // Mantener solo las últimas 50 actividades
    if (activityLog.length > 50) {
        activityLog = activityLog.slice(-50);
    }
    
    // Guardar en localStorage
    localStorage.setItem('adminActivityLog', JSON.stringify(activityLog));
    
    // Actualizar dashboard si está visible
    if (document.getElementById('dashboard').classList.contains('active')) {
        updateRecentActivity();
    }
}

// Cargar log de actividad
function loadActivityLog() {
    const savedLog = localStorage.getItem('adminActivityLog');
    if (savedLog) {
        activityLog = JSON.parse(savedLog);
    }
}

// Formatear tiempo
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) { // Menos de 1 minuto
        return 'Hace un momento';
    } else if (diff < 3600000) { // Menos de 1 hora
        const minutes = Math.floor(diff / 60000);
        return `Hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
    } else if (diff < 86400000) { // Menos de 1 día
        const hours = Math.floor(diff / 3600000);
        return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    } else {
        return date.toLocaleDateString('es-ES');
    }
}

// Renderizar tabla de productos
function renderProductsTable() {
    console.log('Renderizando tabla de productos');
    console.log('Productos disponibles:', adminProducts);
    
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) {
        console.error('No se encontró el tbody de la tabla');
        return;
    }
    
    tableBody.innerHTML = '';
    
    if (adminProducts.length === 0) {
        console.log('No hay productos para mostrar');
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="no-products-cell">
                    <div class="no-products-message">
                        <i class="fas fa-box-open"></i>
                        <p>No hay productos en el catálogo</p>
                        <button class="btn btn-primary" onclick="showSection('add-product')">
                            <i class="fas fa-plus"></i> Agregar Primer Producto
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    console.log(`Renderizando ${adminProducts.length} productos`);
    
    adminProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td class="product-image-cell">
                <i class="${product.image}"></i>
            </td>
            <td>${product.name}</td>
    
            <td class="product-actions-cell">
                <button class="btn btn-secondary btn-small" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    console.log('Tabla renderizada correctamente');
}

// Manejar búsqueda del admin
function handleAdminSearch() {
    const searchTerm = document.getElementById('adminSearchInput').value.toLowerCase().trim();
    
    filterAdminProducts(searchTerm);
}

// Filtrar productos del admin
function filterAdminProducts(searchTerm) {
    let filtered = adminProducts;
    
    // Aplicar búsqueda
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderFilteredProductsTable(filtered);
}

// Renderizar tabla de productos filtrados
function renderFilteredProductsTable(filteredProducts) {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        tableBody.innerHTML = `
            <tr>
                            <td colspan="4" class="no-products-cell">
                <div class="no-products-message">
                    <i class="fas fa-search"></i>
                    <p>No se encontraron productos que coincidan con la búsqueda</p>
                </div>
            </td>
            </tr>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td class="product-image-cell">
                <i class="${product.image}"></i>
            </td>
            <td>${product.name}</td>
    
            <td class="product-actions-cell">
                <button class="btn btn-secondary btn-small" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Manejar envío del formulario de producto
async function handleProductFormSubmit(e) {
    e.preventDefault();
    
    console.log('Formulario enviado');
    
    const formData = new FormData(e.target);
    const productData = {
        name: formData.get('name'),
        category: 'general', // Categoría por defecto
        description: formData.get('description'),
        image: 'fas fa-cog' // Valor por defecto para iconos
    };
    
    console.log('Datos del formulario:', productData);
    
    // Manejar múltiples imágenes si se seleccionaron
    const allImages = getAllProductImages();
    if (allImages.length > 0) {
        try {
            // Mostrar indicador de carga
            showAdminNotification(`Procesando ${allImages.length} imagen(es)...`, 'info');
            
            // Guardar las imágenes en el producto
            productData.images = allImages;
            productData.hasMultipleImages = true;
            
            // La primera imagen será la principal
            productData.image = allImages[0].base64;
            productData.hasCustomImage = true;
            
            showAdminNotification(`${allImages.length} imagen(es) procesadas correctamente`, 'success');
        } catch (error) {
            showAdminNotification(`Error al procesar las imágenes: ${error.message}`, 'error');
            return;
        }
    }
    
    // Recopilar especificaciones
    const specifications = {};
    const specRows = document.querySelectorAll('.specification-row');
    specRows.forEach(row => {
        const nameInput = row.querySelector('.spec-name');
        const valueInput = row.querySelector('.spec-value');
        if (nameInput.value.trim() && valueInput.value.trim()) {
            specifications[nameInput.value.trim()] = valueInput.value.trim();
        }
    });
    
    productData.specifications = specifications;
    
    // Validar datos
    if (!validateProductData(productData)) {
        console.log('Validación fallida');
        return;
    }
    
    console.log('Datos validados, agregando producto...');
    
    // Agregar producto
    addNewProduct(productData);
    
    // Limpiar formulario
    e.target.reset();
    resetSpecifications();
    
    // Mostrar mensaje de éxito
    showAdminNotification('Producto agregado correctamente', 'success');
    
    // Volver a la lista de productos
    showSection('products');
}

// Validar datos del producto
function validateProductData(productData) {
    console.log('Validando datos:', productData);
    
    if (!productData.name || productData.name.trim().length < 3) {
        console.log('Nombre inválido:', productData.name);
        showAdminNotification('El nombre del producto debe tener al menos 3 caracteres', 'error');
        return false;
    }
    
    if (!productData.description || productData.description.trim().length < 10) {
        console.log('Descripción inválida:', productData.description);
        showAdminNotification('La descripción debe tener al menos 10 caracteres', 'error');
        return false;
    }
    
    console.log('Datos válidos');
    return true;
}

// Agregar nuevo producto
function addNewProduct(productData) {
    const newProduct = {
        id: Date.now(),
        name: productData.name,
        category: productData.category || 'general',
        description: productData.description,
        image: productData.image || 'fas fa-cog',
        specifications: productData.specifications || {},
        price: 0, // Precio por defecto
        stock: 0, // Stock por defecto
        createdAt: new Date().toISOString()
    };
    
    // Agregar imágenes si existen
    if (productData.images && productData.images.length > 0) {
        newProduct.images = productData.images;
        newProduct.hasMultipleImages = true;
    }
    
    if (productData.hasCustomImage) {
        newProduct.hasCustomImage = true;
    }
    
    adminProducts.push(newProduct);
    saveProductsToStorage();
    
    // Agregar actividad
    addActivity(`Producto "${productData.name}" agregado al catálogo`, 'plus-circle');
    
    // Actualizar dashboard y tabla
    updateDashboard();
    renderProductsTable();
    
    console.log('Producto agregado:', newProduct);
    console.log('Total de productos:', adminProducts.length);
}

// Editar producto
function editProduct(productId) {
    const product = adminProducts.find(p => p.id === productId);
    if (!product) return;
    
    currentEditingProduct = product;
    
    // Llenar formulario de edición
    document.getElementById('editName').value = product.name;

    document.getElementById('editDescription').value = product.description;
    
    // Mostrar modal
    document.getElementById('editModal').style.display = 'block';
}

// Manejar envío del formulario de edición
function handleEditFormSubmit(e) {
    e.preventDefault();
    
    if (!currentEditingProduct) return;
    
    const formData = new FormData(e.target);
    const updatedData = {
        name: formData.get('name'),
        category: 'general', // Categoría por defecto
        description: formData.get('description')
    };
    
    // Validar datos
    if (!validateProductData(updatedData)) {
        return;
    }
    
    // Actualizar producto
    const index = adminProducts.findIndex(p => p.id === currentEditingProduct.id);
    if (index !== -1) {
        adminProducts[index] = { ...adminProducts[index], ...updatedData };
        saveProductsToStorage();
        
        // Agregar actividad
        addActivity(`Producto "${updatedData.name}" actualizado`, 'edit');
        
        // Actualizar dashboard y tabla
        updateDashboard();
        renderProductsTable();
        
        // Cerrar modal
        closeEditModal();
        
        // Mostrar mensaje de éxito
        showAdminNotification('Producto actualizado correctamente', 'success');
    }
}

// Cerrar modal de edición
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditingProduct = null;
}

// Eliminar producto
function deleteProduct(productId) {
    const product = adminProducts.find(p => p.id === productId);
    if (!product) return;
    
    showConfirmModal(
        'Eliminar Producto',
        `¿Estás seguro de que quieres eliminar "${product.name}"? Esta acción no se puede deshacer.`,
        () => {
            adminProducts = adminProducts.filter(p => p.id !== productId);
            saveProductsToStorage();
            
            // Agregar actividad
            addActivity(`Producto "${product.name}" eliminado del catálogo`, 'trash');
            
            // Actualizar dashboard y tabla
            updateDashboard();
            renderProductsTable();
            
            // Cerrar modal
            closeConfirmModal();
            
            // Mostrar mensaje de éxito
            showAdminNotification('Producto eliminado correctamente', 'success');
        }
    );
}

// Mostrar modal de confirmación
function showConfirmModal(title, message, onConfirm) {
    document.getElementById('confirmModalTitle').textContent = title;
    document.getElementById('confirmModalMessage').textContent = message;
    
    const confirmButton = document.getElementById('confirmModalButton');
    confirmButton.onclick = onConfirm;
    
    document.getElementById('confirmModal').style.display = 'block';
}

// Cerrar modal de confirmación
function closeConfirmModal() {
    document.getElementById('confirmModal').style.display = 'none';
}

// Agregar especificación
function addSpecification() {
    const container = document.getElementById('specificationsContainer');
    const newRow = document.createElement('div');
    newRow.className = 'specification-row';
    newRow.innerHTML = `
        <input type="text" placeholder="Nombre de la especificación" class="spec-name">
        <input type="text" placeholder="Valor" class="spec-value">
        <button type="button" class="btn btn-secondary btn-small" onclick="removeSpecification(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(newRow);
}

// Remover especificación
function removeSpecification(button) {
    button.parentElement.remove();
}

// Resetear especificaciones
function resetSpecifications() {
    const container = document.getElementById('specificationsContainer');
    container.innerHTML = `
        <div class="specification-row">
            <input type="text" placeholder="Nombre de la especificación" class="spec-name">
            <input type="text" placeholder="Valor" class="spec-value">
            <button type="button" class="btn btn-secondary btn-small" onclick="removeSpecification(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
}

// Resetear formulario
function resetForm() {
    document.getElementById('productForm').reset();
    resetSpecifications();
}

// Mostrar notificación del admin
function showAdminNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `admin-notification admin-notification-${type}`;
    
    // Determinar el icono según el tipo
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    else if (type === 'error') icon = 'exclamation-circle';
    else if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Estilos de la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : type === 'warning' ? '#ff9800' : '#2196f3',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        maxWidth: '400px',
        animation: 'slideInRight 0.3s ease',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remover después del tiempo correspondiente
    const duration = type === 'error' ? 8000 : type === 'warning' ? 6000 : 4000;
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Estilos adicionales para el admin
const adminStyles = document.createElement('style');
adminStyles.textContent = `
    .chart-bars {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .chart-bar {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .chart-label {
        min-width: 100px;
        font-weight: 500;
        color: var(--text-color);
    }
    
    .chart-bar-container {
        flex: 1;
        height: 20px;
        background: var(--border-color);
        border-radius: 10px;
        overflow: hidden;
    }
    
    .chart-bar-fill {
        height: 100%;
        transition: width 0.5s ease;
    }
    
    .chart-value {
        min-width: 40px;
        text-align: right;
        font-weight: 600;
        color: var(--text-color);
    }
    

    
    .stock-badge {
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .stock-badge.in-stock {
        background: #e8f5e8;
        color: #388e3c;
    }
    
    .stock-badge.out-of-stock {
        background: #ffebee;
        color: #d32f2f;
    }
    
    .no-products-cell {
        text-align: center;
        padding: 3rem !important;
    }
    
    .no-products-message {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
    }
    
    .no-products-message i {
        font-size: 3rem;
        color: #ccc;
    }
    
    .no-products-message p {
        color: #666;
        font-size: 1.1rem;
    }
    
    .no-activity {
        text-align: center;
        color: #666;
        font-style: italic;
    }
    
    .activity-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
    }
    
    .activity-icon {
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-color);
        font-size: 1rem;
    }
    
    .activity-content {
        flex: 1;
    }
    
    .activity-text {
        font-weight: 500;
        margin-bottom: 0.25rem;
    }
    
    .activity-time {
        font-size: 0.85rem;
        color: #666;
    }
    
    .admin-nav-link.active {
        background: var(--primary-color);
        color: var(--text-color);
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;

// ===== FUNCIONES DE MANEJO DE IMÁGENES =====

// Función para previsualizar imagen
function previewImage(input) {
    const preview = document.getElementById('imagePreview');
    const file = input.files[0];
    
    if (file) {
        // Validar tamaño del archivo (5MB máximo)
        if (file.size > 5 * 1024 * 1024) {
            showAdminNotification('La imagen es demasiado grande. Máximo 5MB.', 'error');
            input.value = '';
            resetImagePreview();
            return;
        }
        
        // Validar tipo de archivo
        if (!file.type.startsWith('image/')) {
            showAdminNotification('Por favor selecciona un archivo de imagen válido.', 'error');
            input.value = '';
            resetImagePreview();
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            // Verificar que la imagen se cargó correctamente
            const img = new Image();
            img.onload = function() {
                preview.innerHTML = `<img src="${e.target.result}" alt="Vista previa">`;
                preview.classList.add('has-image');
            };
            img.onerror = function() {
                showAdminNotification('Error al cargar la imagen. Verifica que el archivo no esté corrupto.', 'error');
                input.value = '';
                resetImagePreview();
            };
            img.src = e.target.result;
        };
        reader.onerror = function() {
            showAdminNotification('Error al leer el archivo de imagen.', 'error');
            input.value = '';
            resetImagePreview();
        };
        reader.readAsDataURL(file);
    } else {
        resetImagePreview();
    }
}

// Función para resetear la vista previa de imagen
function resetImagePreview() {
    const preview = document.getElementById('imagePreview');
    if (preview) {
        preview.innerHTML = `
            <i class="fas fa-image"></i>
            <span>Vista previa de la imagen</span>
        `;
        preview.classList.remove('has-image');
    }
}

// Función para convertir imagen a base64 de forma asíncrona con manejo de errores
function convertImageToBase64(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error('No se proporcionó archivo'));
            return;
        }
        
        // Validar tipo de archivo
        if (!file.type.startsWith('image/')) {
            reject(new Error('El archivo no es una imagen válida'));
            return;
        }
        
        // Validar tamaño
        if (file.size > 5 * 1024 * 1024) {
            reject(new Error('La imagen es demasiado grande. Máximo 5MB.'));
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            // Verificar que la imagen se puede cargar correctamente
            const img = new Image();
            img.onload = function() {
                resolve(e.target.result);
            };
            img.onerror = function() {
                reject(new Error('Error al procesar la imagen. Verifica que el archivo no esté corrupto.'));
            };
            img.src = e.target.result;
        };
        reader.onerror = function() {
            reject(new Error('Error al leer el archivo de imagen.'));
        };
        reader.readAsDataURL(file);
    });
}

// Función para manejar la subida de imagen (mantenida para compatibilidad)
function handleImageUpload(file) {
    // Para simplificar, convertimos directamente a base64
    // En producción, esto debería subirse a un servidor
    return convertImageToBase64(file);
}

// Función para validar imagen antes de enviar
function validateImageFile(file) {
    if (!file) {
        return { valid: true, message: null };
    }
    
    // Validar tipo
    if (!file.type.startsWith('image/')) {
        return { valid: false, message: 'Por favor selecciona un archivo de imagen válido.' };
    }
    
    // Validar tamaño
    if (file.size > 5 * 1024 * 1024) {
        return { valid: false, message: 'La imagen es demasiado grande. Máximo 5MB.' };
    }
    
    return { valid: true, message: null };
}

// Función para resetear el formulario incluyendo las imágenes
function resetForm() {
    const form = document.getElementById('productForm');
    if (form) {
        form.reset();
    }
    resetSpecifications();
    clearAllImages();
    
    // Limpiar arrays de imágenes
    productImages = [];
    imageCounter = 0;
}

// Sistema de múltiples imágenes
let imageCounter = 0;
let productImages = [];

// Inicializar sistema de múltiples imágenes
function initializeMultipleImages() {
    // Agregar el primer uploader de imagen
    addImageUploader();
}

// Agregar un nuevo uploader de imagen
function addImageUploader() {
    imageCounter++;
    const imageId = `image_${imageCounter}`;
    
    const imagesGrid = document.getElementById('imagesGrid');
    if (!imagesGrid) return;
    
    const imageItem = document.createElement('div');
    imageItem.className = 'image-item';
    imageItem.id = `imageItem_${imageId}`;
    
    imageItem.innerHTML = `
        <input type="file" id="${imageId}" accept="image/*" onchange="handleImageSelect(this)" style="display: none;">
        <div class="image-preview" id="preview_${imageId}">
            <i class="fas fa-image"></i>
            <span>Haz clic o arrastra una imagen aquí</span>
        </div>
        <div class="image-actions">
            <button type="button" class="image-action-btn" onclick="removeImageItem('${imageId}')" title="Eliminar imagen">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    imagesGrid.appendChild(imageItem);
    
    // Inicializar drag and drop para este elemento
    initializeDragAndDrop(imageItem, imageId);
    
    return imageId;
}

// Inicializar drag and drop para un elemento específico
function initializeDragAndDrop(container, imageId) {
    if (!container) return;
    
    // Prevenir comportamiento por defecto del navegador
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        container.addEventListener(eventName, preventDefaults, false);
    });
    
    // Resaltar área de drop
    ['dragenter', 'dragover'].forEach(eventName => {
        container.addEventListener(eventName, (e) => highlight(e, container), false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        container.addEventListener(eventName, (e) => unhighlight(e, container), false);
    });
    
    // Manejar archivo soltado
    container.addEventListener('drop', (e) => handleDrop(e, imageId), false);
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    function highlight(e, element) {
        element.classList.add('dragover');
    }
    
    function unhighlight(e, element) {
        element.classList.remove('dragover');
    }
    
    function handleDrop(e, id) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length > 0) {
            const input = document.getElementById(id);
            if (input) {
                input.files = files;
                handleImageSelect(input);
            }
        }
    }
}

// Manejar selección de imagen
function handleImageSelect(input) {
    const file = input.files[0];
    const imageId = input.id;
    const preview = document.getElementById(`preview_${imageId}`);
    const imageItem = document.getElementById(`imageItem_${imageId}`);
    
    if (file) {
        // Validar archivo
        const validation = validateImageFile(file);
        if (!validation.valid) {
            showAdminNotification(validation.message, 'error');
            input.value = '';
            return;
        }
        
        // Mostrar vista previa
        const reader = new FileReader();
        reader.onload = function(e) {
            // Verificar que la imagen se puede cargar
            const img = new Image();
            img.onload = function() {
                preview.innerHTML = `<img src="${e.target.result}" alt="Vista previa">`;
                imageItem.classList.add('has-image');
                
                // Guardar la imagen en el array de imágenes del producto
                const imageData = {
                    id: imageId,
                    file: file,
                    base64: e.target.result,
                    name: file.name
                };
                
                // Actualizar o agregar la imagen al array
                const existingIndex = productImages.findIndex(img => img.id === imageId);
                if (existingIndex >= 0) {
                    productImages[existingIndex] = imageData;
                } else {
                    productImages.push(imageData);
                }
            };
            img.onerror = function() {
                showAdminNotification('Error al cargar la imagen. Verifica que el archivo no esté corrupto.', 'error');
                input.value = '';
                resetImagePreview(preview, imageItem);
            };
            img.src = e.target.result;
        };
        reader.onerror = function() {
            showAdminNotification('Error al leer el archivo de imagen.', 'error');
            input.value = '';
            resetImagePreview(preview, imageItem);
        };
        reader.readAsDataURL(file);
    } else {
        resetImagePreview(preview, imageItem);
    }
}

// Resetear vista previa de imagen
function resetImagePreview(preview, imageItem) {
    if (preview && imageItem) {
        preview.innerHTML = `
            <i class="fas fa-image"></i>
            <span>Haz clic o arrastra una imagen aquí</span>
        `;
        imageItem.classList.remove('has-image');
    }
}

// Eliminar elemento de imagen
function removeImageItem(imageId) {
    const imageItem = document.getElementById(`imageItem_${imageId}`);
    if (imageItem) {
        imageItem.remove();
        
        // Remover la imagen del array
        productImages = productImages.filter(img => img.id !== imageId);
        
        showAdminNotification('Imagen eliminada', 'info');
    }
}

// Obtener todas las imágenes del producto
function getAllProductImages() {
    return productImages.map(img => ({
        base64: img.base64,
        name: img.name
    }));
}

// Limpiar todas las imágenes
function clearAllImages() {
    productImages = [];
    imageCounter = 0;
    const imagesGrid = document.getElementById('imagesGrid');
    if (imagesGrid) {
        imagesGrid.innerHTML = '';
    }
}

// Inicializar drag and drop para el campo de imagen (mantenido para compatibilidad)
function initializeImageUpload() {
    // Esta función se mantiene para compatibilidad con el sistema anterior
    console.log('Sistema de múltiples imágenes inicializado');
}

document.head.appendChild(adminStyles);

// Función de prueba para agregar producto
function testAddProduct() {
    console.log('=== PRUEBA DE AGREGAR PRODUCTO ===');
    
    const testProduct = {
        name: 'Producto de Prueba',
        category: 'general',
        description: 'Este es un producto de prueba para verificar que el sistema funcione correctamente.',
        image: 'fas fa-cog',
        specifications: {
            'Tipo': 'Prueba',
            'Estado': 'Activo'
        }
    };
    
    console.log('Producto de prueba:', testProduct);
    
    // Validar datos
    if (!validateProductData(testProduct)) {
        console.log('Validación fallida');
        return;
    }
    
    console.log('Datos validados, agregando producto...');
    
    // Agregar producto
    addNewProduct(testProduct);
    
    console.log('=== FIN DE PRUEBA ===');
}

// Inicializar funcionalidades cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el sistema de múltiples imágenes
    initializeMultipleImages();
}); 