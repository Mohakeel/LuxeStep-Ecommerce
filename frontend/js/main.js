// LuxeStep - Main JavaScript File
// API Configuration
const API_URL = 'http://localhost:5001/api';

// Get auth token from localStorage
const getAuthToken = () => localStorage.getItem('luxestep_token');

// Set auth token
const setAuthToken = (token) => localStorage.setItem('luxestep_token', token);

// Remove auth token
const removeAuthToken = () => localStorage.removeItem('luxestep_token');

// Get user data from localStorage
const getUserData = () => {
  const userData = localStorage.getItem('luxestep_user');
  return userData ? JSON.parse(userData) : null;
};

// Set user data
const setUserData = (user) => localStorage.setItem('luxestep_user', JSON.stringify(user));

// Remove user data
const removeUserData = () => localStorage.removeItem('luxestep_user');

// Check if user is logged in
const isLoggedIn = () => !!getAuthToken();

// Check if user is admin
const isAdmin = () => {
  const user = getUserData();
  return user && user.isAdmin;
};

// API Request Helper
async function apiRequest(endpoint, options = {}) {
  const token = getAuthToken();
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers
    }
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
}

// Show toast notification
function showToast(message, type = 'info') {
  // Remove existing toasts
  const existingToasts = document.querySelectorAll('.toast');
  existingToasts.forEach(toast => toast.remove());

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? 'fa-check-circle' : 
               type === 'error' ? 'fa-exclamation-circle' : 
               'fa-info-circle';
  
  toast.innerHTML = `
    <i class="fas ${icon}"></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Show loading overlay
function showLoading() {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.id = 'loadingOverlay';
  overlay.innerHTML = '<div class="loading-spinner"></div>';
  document.body.appendChild(overlay);
}

// Hide loading overlay
function hideLoading() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.remove();
  }
}

// Format currency (LKR)
function formatCurrency(amount) {
  return `Rs. ${parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
}

// Calculate discount percentage
function calculateDiscount(originalPrice, discountPrice) {
  if (!discountPrice || discountPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

// Create product card HTML
function createProductCard(product) {
  const currentPrice = product.discount_price || product.price;
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const discountPercentage = hasDiscount ? calculateDiscount(product.price, product.discount_price) : 0;
  
  const primaryImage = product.primary_image || product.all_images?.[0] || 'https://via.placeholder.com/400?text=No+Image';
  
  // Stock status
  const stockQuantity = product.stock_quantity || 0;
  const stockStatus = getStockStatus(stockQuantity);
  
  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${primaryImage}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400?text=No+Image'">
        ${product.is_new_arrival ? '<span class="product-badge new">New</span>' : ''}
        ${hasDiscount ? `<span class="product-badge sale">-${discountPercentage}%</span>` : ''}
        ${stockQuantity === 0 ? '<span class="product-badge out-of-stock">Out of Stock</span>' : ''}
        <div class="product-wishlist" onclick="toggleWishlist(${product.id}, event)">
          <i class="far fa-heart"></i>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand_name || 'Brand'}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${generateStars(product.rating || 0)}</span>
          <span>(${product.review_count || 0})</span>
        </div>
        <div class="product-stock">
          <span class="stock-indicator ${stockStatus.class}">
            <i class="fas ${stockStatus.icon}"></i>
            ${stockStatus.text}
          </span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatCurrency(currentPrice)}</span>
          ${hasDiscount ? `
            <span class="original-price">${formatCurrency(product.price)}</span>
            <span class="discount-percentage">-${discountPercentage}%</span>
          ` : ''}
        </div>
        <div class="product-actions">
          <button class="btn-add-cart ${stockQuantity === 0 ? 'disabled' : ''}" 
                  onclick="addToCart(${product.id}, event)" 
                  ${stockQuantity === 0 ? 'disabled' : ''}>
            <i class="fas fa-shopping-cart"></i> 
            ${stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  `;
}

// Get stock status information
function getStockStatus(stockQuantity) {
  if (stockQuantity === 0) {
    return {
      class: 'out-of-stock',
      icon: 'fa-times-circle',
      text: 'Out of Stock'
    };
  } else if (stockQuantity < 5) {
    return {
      class: 'low-stock',
      icon: 'fa-exclamation-triangle',
      text: `Only ${stockQuantity} left`
    };
  } else if (stockQuantity < 10) {
    return {
      class: 'medium-stock',
      icon: 'fa-check-circle',
      text: `${stockQuantity} in stock`
    };
  } else {
    return {
      class: 'in-stock',
      icon: 'fa-check-circle',
      text: 'In Stock'
    };
  }
}

// Generate star rating HTML
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  let stars = '';
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }
  
  return stars;
}

// Add product to cart
async function addToCart(productId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (!isLoggedIn()) {
    showToast('Please login to add items to cart', 'error');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return;
  }

  try {
    showLoading();
    const data = await apiRequest('/cart', {
      method: 'POST',
      body: JSON.stringify({
        productId,
        quantity: 1
      })
    });

    hideLoading();
    
    if (data.success) {
      showToast('Product added to cart!', 'success');
      updateCartBadge();
    }
  } catch (error) {
    hideLoading();
    showToast(error.message || 'Failed to add to cart', 'error');
  }
}

// Toggle wishlist
async function toggleWishlist(productId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (!isLoggedIn()) {
    showToast('Please login to add items to wishlist', 'error');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return;
  }

  // Get wishlist from localStorage
  let wishlist = JSON.parse(localStorage.getItem('luxestep_wishlist') || '[]');
  
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist!', 'success');
  }
  
  localStorage.setItem('luxestep_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  
  // Update heart icon
  const heartIcon = event.target.closest('.product-wishlist').querySelector('i');
  if (heartIcon) {
    heartIcon.className = wishlist.includes(productId) ? 'fas fa-heart' : 'far fa-heart';
  }
}

// Update cart badge
async function updateCartBadge() {
  if (!isLoggedIn()) {
    document.getElementById('cartBadge').textContent = '0';
    return;
  }

  try {
    const data = await apiRequest('/cart');
    if (data.success) {
      const itemCount = data.cart.items?.length || 0;
      document.getElementById('cartBadge').textContent = itemCount;
    }
  } catch (error) {
    console.error('Error updating cart badge:', error);
  }
}

// Update wishlist badge
function updateWishlistBadge() {
  const wishlist = JSON.parse(localStorage.getItem('luxestep_wishlist') || '[]');
  document.getElementById('wishlistBadge').textContent = wishlist.length;
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
document.getElementById('mobileMenuToggle')?.addEventListener('click', () => {
  const menu = document.getElementById('navbarMenu');
  menu.classList.toggle('active');
});

// User icon click handler
document.getElementById('userIcon')?.addEventListener('click', () => {
  if (isLoggedIn()) {
    window.location.href = 'profile.html';
  } else {
    window.location.href = 'login.html';
  }
});

// Cart icon click handler
document.getElementById('cartIcon')?.addEventListener('click', () => {
  window.location.href = 'cart.html';
});

// Wishlist icon click handler
document.getElementById('wishlistIcon')?.addEventListener('click', () => {
  window.location.href = 'wishlist.html';
});

// Search icon click handler
document.getElementById('searchIcon')?.addEventListener('click', () => {
  toggleSearchModal();
});

// Toggle search modal
function toggleSearchModal() {
  // Remove existing modal if present
  const existingModal = document.getElementById('searchModal');
  if (existingModal) {
    existingModal.remove();
  }
  
  // Create search modal
  const searchModal = document.createElement('div');
  searchModal.id = 'searchModal';
  searchModal.innerHTML = `
    <div class="search-overlay" onclick="closeSearchModal()"></div>
    <div class="search-modal-content">
      <div class="search-header">
        <h3>Search Products</h3>
        <button class="close-search" onclick="closeSearchModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="search-input-container">
        <input type="text" id="searchInput" placeholder="Search for shoes, bags, accessories..." autocomplete="off">
        <button class="search-btn" onclick="performSearch()">
          <i class="fas fa-search"></i>
        </button>
      </div>
      <div class="search-suggestions" id="searchSuggestions">
        <div class="suggestion-item" onclick="searchSuggestion('Nike Air Jordan')">Popular: Nike Air Jordan</div>
        <div class="suggestion-item" onclick="searchSuggestion('Adidas Ultraboost')">Popular: Adidas Ultraboost</div>
        <div class="suggestion-item" onclick="searchSuggestion('Designer Handbags')">Popular: Designer Handbags</div>
        <div class="suggestion-item" onclick="searchSuggestion('Running Shoes')">Popular: Running Shoes</div>
      </div>
    </div>
  `;
  
  // Add CSS styles if not already added
  if (!document.getElementById('searchModalStyles')) {
    const searchStyles = document.createElement('style');
    searchStyles.id = 'searchModalStyles';
    searchStyles.textContent = `
      #searchModal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding-top: 100px;
        box-sizing: border-box;
      }
      
      .search-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(5px);
      }
      
      .search-modal-content {
        position: relative;
        background: white;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        width: 90%;
        max-width: 600px;
        animation: slideDown 0.3s ease;
        z-index: 100000;
      }
      
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-30px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      
      .search-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 25px 15px;
        border-bottom: 1px solid #f0f0f0;
      }
      
      .search-header h3 {
        margin: 0;
        color: #333;
        font-size: 1.2rem;
        font-weight: 600;
      }
      
      .close-search {
        background: none;
        border: none;
        font-size: 1.2rem;
        color: #666;
        padding: 8px;
        border-radius: 50%;
        transition: all 0.2s ease;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .close-search:hover {
        background: #f5f5f5;
        color: #333;
      }
      
      .search-input-container {
        padding: 20px 25px;
        display: flex;
        gap: 10px;
      }
      
      .search-input-container input {
        flex: 1;
        padding: 15px 20px;
        border: 2px solid #e0e0e0;
        border-radius: 25px;
        font-size: 1rem;
        outline: none;
        transition: border-color 0.2s ease;
        font-family: inherit;
      }
      
      .search-input-container input:focus {
        border-color: #9b5de5;
        box-shadow: 0 0 0 3px rgba(155, 93, 229, 0.1);
      }
      
      .search-btn {
        background: linear-gradient(135deg, #9b5de5 0%, #f15bb5 100%);
        color: white;
        border: none;
        padding: 15px 20px;
        border-radius: 25px;
        transition: transform 0.2s ease;
        font-size: 1rem;
        min-width: 60px;
      }
      
      .search-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(155, 93, 229, 0.3);
      }
      
      .search-suggestions {
        padding: 0 25px 25px;
      }
      
      .suggestion-item {
        padding: 12px 15px;
        color: #666;
        border-radius: 8px;
        margin-bottom: 5px;
        transition: all 0.2s ease;
        font-size: 0.95rem;
      }
      
      .suggestion-item:hover {
        background: #f8f9ff;
        color: #9b5de5;
        transform: translateX(5px);
      }
      
      @media (max-width: 768px) {
        #searchModal {
          padding: 20px;
          align-items: center;
        }
        
        .search-modal-content {
          width: 100%;
          max-width: none;
        }
        
        .search-input-container {
          flex-direction: column;
        }
        
        .search-btn {
          width: 100%;
        }
      }
    `;
    document.head.appendChild(searchStyles);
  }
  
  document.body.appendChild(searchModal);
  
  // Focus on input after modal opens
  setTimeout(() => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.focus();
    }
  }, 150);
  
  // Handle Enter key in search input
  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  });
}

// Close search modal
function closeSearchModal() {
  const searchModal = document.getElementById('searchModal');
  if (searchModal) {
    searchModal.style.animation = 'slideUp 0.2s ease';
    setTimeout(() => {
      searchModal.remove();
    }, 200);
  }
}

// Search suggestion click handler
function searchSuggestion(term) {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.value = term;
    performSearch();
  }
}

// Perform search
function performSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchTerm = searchInput ? searchInput.value.trim() : '';
  if (searchTerm) {
    closeSearchModal();
    window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
  }
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearchModal();
  }
});

// Logout function
function logout() {
  removeAuthToken();
  removeUserData();
  showToast('Logged out successfully', 'success');
  setTimeout(() => window.location.href = 'index.html', 1000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  // Update badges
  if (isLoggedIn()) {
    updateCartBadge();
    // Add admin menu if user is admin
    addAdminMenuIfNeeded();
  }
  updateWishlistBadge();
  
  // Add click handler to product cards
  document.addEventListener('click', (e) => {
    const productCard = e.target.closest('.product-card');
    if (productCard && !e.target.closest('.btn-add-cart') && !e.target.closest('.product-wishlist')) {
      const productId = productCard.dataset.productId;
      // Navigate to product details page
      window.location.href = `product-details.html?id=${productId}`;
    }
  });
});

// Add admin menu if user is admin
function addAdminMenuIfNeeded() {
  if (isAdmin()) {
    const navbar = document.getElementById('navbarMenu');
    if (navbar && !document.getElementById('adminMenu')) {
      // Create admin dropdown menu
      const adminMenu = document.createElement('li');
      adminMenu.className = 'has-dropdown';
      adminMenu.id = 'adminMenu';
      adminMenu.innerHTML = `
        <a href="#" style="color: #9B5DE5; font-weight: 600;">
          <i class="fas fa-cog"></i> Admin <i class="fas fa-chevron-down"></i>
        </a>
        <ul class="dropdown-menu">
          <li><a href="admin-add-product.html"><i class="fas fa-plus"></i> Add Product</a></li>
          <li><a href="admin-products.html"><i class="fas fa-box"></i> Manage Products</a></li>
          <li><a href="orders.html?admin=true"><i class="fas fa-list"></i> View Orders</a></li>
          <li><a href="#" onclick="viewDashboard()"><i class="fas fa-chart-bar"></i> Dashboard</a></li>
        </ul>
      `;
      
      // Insert before the About link
      const aboutLink = navbar.querySelector('li a[href="about.html"]')?.parentElement;
      if (aboutLink) {
        navbar.insertBefore(adminMenu, aboutLink);
      } else {
        navbar.appendChild(adminMenu);
      }
      
      // Show admin indicator in user icon
      const userIcon = document.getElementById('userIcon');
      if (userIcon && !userIcon.querySelector('.admin-badge')) {
        const adminBadge = document.createElement('span');
        adminBadge.className = 'admin-badge';
        adminBadge.style.cssText = `
          position: absolute;
          top: -2px;
          right: -2px;
          background: #9B5DE5;
          color: white;
          font-size: 8px;
          padding: 2px 4px;
          border-radius: 6px;
          font-weight: bold;
        `;
        adminBadge.textContent = 'A';
        adminBadge.title = 'Admin User';
        userIcon.style.position = 'relative';
        userIcon.appendChild(adminBadge);
      }
    }
  }
}

// View dashboard function
function viewDashboard() {
  showToast('Dashboard feature coming soon!', 'info');
}

// Export functions for use in other files
window.luxestep = {
  apiRequest,
  showToast,
  showLoading,
  hideLoading,
  formatCurrency,
  createProductCard,
  getStockStatus,
  addToCart,
  toggleWishlist,
  updateCartBadge,
  updateWishlistBadge,
  isLoggedIn,
  isAdmin,
  getAuthToken,
  setAuthToken,
  getUserData,
  setUserData,
  logout,
  addAdminMenuIfNeeded
};
