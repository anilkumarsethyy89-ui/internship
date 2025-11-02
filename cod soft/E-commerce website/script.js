// Constants
const STORAGE_KEYS = {
    CART: 'cart',
    LOGGED_IN: 'isLoggedIn',
    THEME: 'theme'
};

const SELECTORS = {
    SEARCH_BAR: 'search-bar',
    DARK_MODE_TOGGLE: 'dark-mode-toggle',
    PRODUCTS_GRID: 'products-grid',
    PAGINATION: 'pagination',
    CART_COUNT: 'cart-count',
    CART_TOTAL: 'cart-total',
    CART_ITEMS: 'cart-items',
    CATEGORY_FILTER: 'category-filter',
    LOGIN_BTN: 'login-btn',
    LOGOUT_BTN: 'logout-btn',
    CART_BTN: 'cart-btn',
    CLEAR_CART_BTN: 'clear-cart-btn',
    CHECKOUT_BTN: 'checkout-btn',
    BACK_TO_PRODUCTS: 'back-to-products',
    BACK_TO_CART: 'back-to-cart',
    CHECKOUT_FORM: 'checkout-form',
    PRODUCTS_SECTION: 'products-section',
    CART_SECTION: 'cart-section',
    CHECKOUT_SECTION: 'checkout-section'
};

const ITEMS_PER_PAGE = 8;

// Simulated product data (in production, fetch from Node.js API connected to MongoDB)
const products = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'electronics', image: 'https://via.placeholder.com/280x180?text=Laptop' },
    { id: 2, name: 'T-Shirt', price: 19.99, category: 'clothing', image: 'https://via.placeholder.com/280x180?text=T-Shirt' },
    { id: 3, name: 'Book', price: 9.99, category: 'books', image: 'https://via.placeholder.com/280x180?text=Book' },
    { id: 4, name: 'Phone', price: 599.99, category: 'electronics', image: 'https://via.placeholder.com/280x180?text=Phone' },
    { id: 5, name: 'Headphones', price: 149.99, category: 'electronics', image: 'https://via.placeholder.com/280x180?text=Headphones' },
    { id: 6, name: 'Jeans', price: 49.99, category: 'clothing', image: 'https://via.placeholder.com/280x180?text=Jeans' },
    { id: 7, name: 'Novel', price: 14.99, category: 'books', image: 'https://via.placeholder.com/280x180?text=Novel' },
    { id: 8, name: 'Tablet', price: 299.99, category: 'electronics', image: 'https://via.placeholder.com/280x180?text=Tablet' },
    { id: 9, name: 'Sweater', price: 39.99, category: 'clothing', image: 'https://via.placeholder.com/280x180?text=Sweater' },
    { id: 10, name: 'Cookbook', price: 24.99, category: 'books', image: 'https://via.placeholder.com/280x180?text=Cookbook' }
];

// State
let cart = [];
let isLoggedIn = false;
let currentPage = 1;
let filteredProducts = [...products];
let searchQuery = '';
let categoryFilter = 'all';

// Utility functions
function debounce(func, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
    };
}

function safeLocalStorageGet(key, defaultValue = null) {
    try {
        return localStorage.getItem(key) || defaultValue;
    } catch (e) {
        console.warn('localStorage access failed:', e);
        return defaultValue;
    }
}

function safeLocalStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        console.warn('localStorage access failed:', e);
    }
}

// Note: The provided code appears to be a partial frontend script for an e-commerce application.
// - It includes constants, selectors, product data, state variables, and utility functions.
// - The code was truncated at "function safe", which I interpreted as an incomplete "safeLocalStorageSet" function (a common counterpart to safeLocalStorageGet for setting localStorage safely).
// - I added the missing safeLocalStorageSet function to complete the utility functions.
// - No other syntax errors or logical issues were present in the provided snippet.
// - In a full application, this would need additional code for DOM manipulation, event listeners, rendering functions, etc., but since only this portion was provided, I've corrected and completed it accordingly.
// - If this is not what you meant by "correct the code" or if there are specific errors/issues you're encountering, please provide more details!