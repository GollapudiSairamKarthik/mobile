// Mobile App JavaScript
const API_BASE_URL = 'http://localhost:3004/api';

// App State
let currentScreen = 'home';
let currentPage = 1;
let customers = [];
let currentCustomerId = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadCustomers();
});

// Navigation Functions
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
}

function goHome() {
    showScreen('home-screen');
}

function showCustomers() {
    showScreen('customers-screen');
    loadCustomers();
}

function showCreateCustomer() {
    showScreen('customer-form-screen');
    document.getElementById('form-title').textContent = 'Add Customer';
    document.getElementById('customer-form').reset();
    currentCustomerId = null;
}

function showCustomerDetail(customerId) {
    currentCustomerId = customerId;
    showScreen('customer-detail-screen');
    loadCustomerDetail(customerId);
}

function showEditCustomer(customerId) {
    currentCustomerId = customerId;
    showScreen('customer-form-screen');
    document.getElementById('form-title').textContent = 'Edit Customer';
    loadCustomerForEdit(customerId);
}

function showMultipleAddresses() {
    showScreen('multiple-addresses-screen');
    loadMultipleAddresses();
}

function showAddressSearch() {
    showScreen('address-search-screen');
    searchAddresses();
}

// API Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    showLoading(true);
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            mode: 'cors'
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        console.log('API Call:', `${API_BASE_URL}${endpoint}`, options);
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        console.log('API Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error response:', errorText);
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        
        const result = await response.json();
        console.log('API Result:', result);
        return result;
    } catch (error) {
        console.error('API Call failed:', error);
        showToast('Error: ' + error.message, 'error');
        throw error;
    } finally {
        showLoading(false);
    }
}

// Customer Functions
async function loadCustomers() {
    try {
        const searchTerm = document.getElementById('search-input')?.value || '';
        const params = new URLSearchParams({
            page: currentPage,
            limit: 10
        });
        
        if (searchTerm) {
            params.append('search', searchTerm);
        }
        
        const response = await apiCall(`/customers?${params}`);
        console.log('Customers response:', response);
        
        // Handle different response formats
        customers = response.rows || response.customers || [];
        displayCustomers(customers);
        updatePagination(response);
    } catch (error) {
        console.error('Error loading customers:', error);
        const container = document.getElementById('customers-list');
        if (container) {
            container.innerHTML = '<div class="no-results">Error loading customers. Please try again.</div>';
        }
    }
}

function displayCustomers(customerList) {
    const container = document.getElementById('customers-list');
    if (!container) return;
    
    if (customerList.length === 0) {
        container.innerHTML = '<div class="no-results">No customers found</div>';
        return;
    }
    
    container.innerHTML = customerList.map(customer => `
        <div class="customer-item" onclick="showCustomerDetail('${customer.id}')">
            <div class="customer-name">${customer.first_name} ${customer.last_name}</div>
            <div class="customer-details">
                📞 ${customer.phone_number}<br>
                📧 ${customer.email || 'No email'}<br>
                🏠 ${customer.address_count || customer.addresses?.length || 0} address(es)
            </div>
        </div>
    `).join('');
}

async function loadCustomerDetail(customerId) {
    try {
        console.log('Loading customer detail for ID:', customerId);
        
        if (!customerId || customerId === 'undefined' || customerId === 'null') {
            throw new Error('Invalid customer ID');
        }
        
        const customerResponse = await apiCall(`/customers/${customerId}`);
        console.log('Customer response:', customerResponse);
        
        const customer = customerResponse.rows ? customerResponse.rows[0] : 
                        customerResponse.customers ? customerResponse.customers[0] : 
                        customerResponse;
        
        if (!customer || !customer.first_name) {
            throw new Error('Customer not found');
        }
        
        const addressesResponse = await apiCall(`/addresses?customer_id=${customerId}`);
        console.log('Addresses response:', addressesResponse);
        
        const addresses = addressesResponse.rows || addressesResponse.addresses || [];
        
        const container = document.getElementById('customer-detail-content');
        container.innerHTML = `
            <div class="customer-detail-header">
                <div class="customer-detail-name">${customer.first_name} ${customer.last_name}</div>
                <div class="customer-detail-info">
                    📞 ${customer.phone_number}<br>
                    📧 ${customer.email || 'No email'}
                </div>
            </div>
            
            <div class="addresses-section">
                <h3>Addresses (${addresses.length || 0})</h3>
                <div id="customer-addresses">
                    ${addresses.map(address => `
                        <div class="address-item">
                            <div class="address-details">
                                ${address.address_line1}<br>
                                ${address.address_line2 ? address.address_line2 + '<br>' : ''}
                                ${address.city}, ${address.state} ${address.pin_code}
                                <span class="address-type ${address.is_primary ? 'primary-badge' : ''}">${address.address_type}${address.is_primary ? ' (Primary)' : ''}</span>
                            </div>
                        </div>
                    `).join('') || '<div>No addresses found</div>'}
                </div>
            </div>
            
            <div class="action-buttons">
                <button onclick="showEditCustomer('${customerId}')" class="btn-primary btn-edit">Edit Customer</button>
                <button onclick="deleteCustomer('${customerId}')" class="btn-primary btn-delete">Delete Customer</button>
                <button onclick="showCustomers()" class="btn-secondary">Back to List</button>
            </div>
        `;
    } catch (error) {
        console.error('Error loading customer detail:', error);
        const container = document.getElementById('customer-detail-content');
        container.innerHTML = `
            <div class="customer-detail-header">
                <div class="customer-detail-name">Error Loading Customer</div>
                <div class="customer-detail-info">
                    ${error.message || 'Unable to load customer details. Please try again.'}
                </div>
            </div>
            <div class="action-buttons">
                <button onclick="showCustomers()" class="btn-secondary">Back to List</button>
            </div>
        `;
    }
}

async function loadCustomerForEdit(customerId) {
    try {
        const customerResponse = await apiCall(`/customers/${customerId}`);
        const customer = customerResponse.rows ? customerResponse.rows[0] : 
                        customerResponse.customers ? customerResponse.customers[0] : 
                        customerResponse;
        
        if (!customer || !customer.first_name) {
            throw new Error('Customer not found');
        }
        
        document.getElementById('first_name').value = customer.first_name;
        document.getElementById('last_name').value = customer.last_name;
        document.getElementById('phone_number').value = customer.phone_number;
        document.getElementById('email').value = customer.email || '';
    } catch (error) {
        console.error('Error loading customer for edit:', error);
        showToast('Error loading customer data');
    }
}

async function saveCustomer(event) {
    event.preventDefault();
    
    const formData = {
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value,
        phone_number: document.getElementById('phone_number').value,
        email: document.getElementById('email').value
    };
    
    try {
        if (currentCustomerId) {
            // Update existing customer
            await apiCall(`/customers/${currentCustomerId}`, 'PUT', formData);
            showToast('Customer updated successfully!');
        } else {
            // Create new customer
            await apiCall('/customers', 'POST', formData);
            showToast('Customer created successfully!');
        }
        
        showCustomers();
    } catch (error) {
        console.error('Error saving customer:', error);
    }
}

async function deleteCustomer(customerId) {
    if (!confirm('Are you sure you want to delete this customer?')) {
        return;
    }
    
    try {
        await apiCall(`/customers/${customerId}`, 'DELETE');
        showToast('Customer deleted successfully!');
        showCustomers();
    } catch (error) {
        console.error('Error deleting customer:', error);
    }
}

// Address Functions
async function loadMultipleAddresses() {
    try {
        const response = await apiCall('/customers');
        const container = document.getElementById('multiple-addresses-list');
        
        // Filter customers with multiple addresses on the frontend
        const multipleAddressCustomers = response.customers?.filter(customer => 
            customer.address_count > 1 || customer.addresses?.length > 1
        ) || [];
        
        if (multipleAddressCustomers.length === 0) {
            container.innerHTML = '<div class="no-results">No customers with multiple addresses found</div>';
            return;
        }
        
        container.innerHTML = multipleAddressCustomers.map(customer => `
            <div class="customer-item" onclick="showCustomerDetail('${customer.id}')">
                <div class="customer-name">${customer.first_name} ${customer.last_name}</div>
                <div class="customer-details">
                    📞 ${customer.phone_number}<br>
                    🏠 ${customer.address_count || customer.addresses?.length || 0} addresses
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading multiple addresses:', error);
        const container = document.getElementById('multiple-addresses-list');
        container.innerHTML = '<div class="no-results">Error loading customers</div>';
    }
}

async function searchAddresses() {
    try {
        const city = document.getElementById('city-filter')?.value || '';
        const state = document.getElementById('state-filter')?.value || '';
        const pincode = document.getElementById('pincode-filter')?.value || '';
        
        // Use the customers endpoint and filter addresses on frontend
        const response = await apiCall('/customers');
        const container = document.getElementById('addresses-list');
        
        let allAddresses = [];
        if (response.customers) {
            response.customers.forEach(customer => {
                if (customer.addresses) {
                    customer.addresses.forEach(address => {
                        allAddresses.push({
                            ...address,
                            customer_name: `${customer.first_name} ${customer.last_name}`,
                            customer_id: customer.id
                        });
                    });
                }
            });
        }
        
        // Apply filters
        if (city || state || pincode) {
            allAddresses = allAddresses.filter(address => {
                const cityMatch = !city || address.city.toLowerCase().includes(city.toLowerCase());
                const stateMatch = !state || address.state.toLowerCase().includes(state.toLowerCase());
                const pincodeMatch = !pincode || address.pin_code.includes(pincode);
                return cityMatch && stateMatch && pincodeMatch;
            });
        }
        
        if (allAddresses.length === 0) {
            container.innerHTML = '<div class="no-results">No addresses found</div>';
            return;
        }
        
        container.innerHTML = allAddresses.map(address => `
            <div class="address-item" onclick="showCustomerDetail('${address.customer_id}')">
                <div class="address-details">
                    <strong>${address.customer_name}</strong><br>
                    ${address.address_line1}<br>
                    ${address.address_line2 ? address.address_line2 + '<br>' : ''}
                    ${address.city}, ${address.state} ${address.pin_code}
                    <span class="address-type ${address.is_primary ? 'primary-badge' : ''}">${address.address_type}${address.is_primary ? ' (Primary)' : ''}</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error searching addresses:', error);
        const container = document.getElementById('addresses-list');
        container.innerHTML = '<div class="no-results">Error loading addresses</div>';
    }
}

function clearFilters() {
    document.getElementById('city-filter').value = '';
    document.getElementById('state-filter').value = '';
    document.getElementById('pincode-filter').value = '';
    searchAddresses();
}

// Search Functions
function searchCustomers() {
    currentPage = 1;
    loadCustomers();
}

// Pagination Functions
function updatePagination(response) {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const pageInfo = document.getElementById('page-info');
    
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = !response.customers || response.customers.length < 10;
    if (pageInfo) pageInfo.textContent = `Page ${currentPage}`;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        loadCustomers();
    }
}

function nextPage() {
    currentPage++;
    loadCustomers();
}

// UI Helper Functions
function showLoading(show) {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.classList.toggle('hidden', !show);
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
}
