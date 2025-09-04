// Mock database for testing without CockroachDB
let customers = [
  {
    id: '1',
    first_name: 'Rajesh',
    last_name: 'Kumar',
    phone_number: '+919876543210',
    email: 'rajesh.kumar@tcs.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '1',
        customer_id: '1',
        address_line1: '12-3-456, Banjara Hills',
        address_line2: 'Road No. 12',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500034',
        address_type: 'home',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '2',
        customer_id: '1',
        address_line1: 'HITEC City, Madhapur',
        address_line2: 'Tower 3, Floor 15',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500081',
        address_type: 'work',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '2',
    first_name: 'Priya',
    last_name: 'Sharma',
    phone_number: '+919123456789',
    email: 'priya.sharma@infosys.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '3',
        customer_id: '2',
        address_line1: '45-67-89, Jubilee Hills',
        address_line2: '',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500033',
        address_type: 'home',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '3',
    first_name: 'Arjun',
    last_name: 'Reddy',
    phone_number: '+919988776655',
    email: 'arjun.reddy@microsoft.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '4',
        customer_id: '3',
        address_line1: 'Financial District, Gachibowli',
        address_line2: 'Building A, Floor 8',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500032',
        address_type: 'work',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '5',
        customer_id: '3',
        address_line1: '78-90-123, Kondapur',
        address_line2: 'Aparna Sarovar Grande',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500084',
        address_type: 'home',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '6',
        customer_id: '3',
        address_line1: 'Araku Valley Resort',
        address_line2: 'Hill Station',
        city: 'Araku',
        state: 'Andhra Pradesh',
        pin_code: '531149',
        address_type: 'other',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '4',
    first_name: 'Lakshmi',
    last_name: 'Devi',
    phone_number: '+919876512345',
    email: 'lakshmi.devi@apollo.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '7',
        customer_id: '4',
        address_line1: 'Apollo Hospitals, Jubilee Hills',
        address_line2: 'Medical Complex',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500033',
        address_type: 'work',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '8',
        customer_id: '4',
        address_line1: '23-45-67, Kukatpally',
        address_line2: 'KPHB Colony',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500072',
        address_type: 'home',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '5',
    first_name: 'Vikram',
    last_name: 'Singh',
    phone_number: '+919654321098',
    email: 'vikram.singh@startup.in',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '9',
        customer_id: '5',
        address_line1: 'T-Hub, IIIT Campus',
        address_line2: 'Startup Incubator',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500032',
        address_type: 'work',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '6',
    first_name: 'Anitha',
    last_name: 'Rao',
    phone_number: '+919876598765',
    email: 'anitha.rao@design.in',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '10',
        customer_id: '6',
        address_line1: '34-56-78, Film Nagar',
        address_line2: 'Creative Hub',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500096',
        address_type: 'home',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '11',
        customer_id: '6',
        address_line1: 'Ramoji Film City',
        address_line2: 'Studio Complex',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '501512',
        address_type: 'work',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '7',
    first_name: 'Suresh',
    last_name: 'Babu',
    phone_number: '+919123987654',
    email: 'suresh.babu@sbi.co.in',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '12',
        customer_id: '7',
        address_line1: 'State Bank of India, Abids',
        address_line2: 'Main Branch',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500001',
        address_type: 'work',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  },
  {
    id: '8',
    first_name: 'Kavitha',
    last_name: 'Reddy',
    phone_number: '+919876501234',
    email: 'kavitha.reddy@osmania.edu',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    addresses: [
      {
        id: '13',
        customer_id: '8',
        address_line1: 'Osmania University Campus',
        address_line2: 'Arts College, Room 205',
        city: 'Hyderabad',
        state: 'Telangana',
        pin_code: '500007',
        address_type: 'work',
        is_primary: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '14',
        customer_id: '8',
        address_line1: '56-78-90, Secunderabad',
        address_line2: 'Paradise Circle',
        city: 'Secunderabad',
        state: 'Telangana',
        pin_code: '500003',
        address_type: 'home',
        is_primary: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  }
];

let nextCustomerId = 9;
let nextAddressId = 15;

const mockDb = {
  query: async (sql, params = []) => {
    console.log('Mock DB Query:', sql, params);
    
    // Health check or simple queries
    if (sql.includes('SELECT 1')) {
      return { rows: [{ result: 1 }] };
    }
    
    // Get all customers (simple query)
    if (sql.includes('SELECT * FROM customers ORDER BY first_name')) {
      console.log('Mock DB: Getting all customers, total:', customers.length);
      const result = customers.map(customer => ({
        ...customer,
        address_count: customer.addresses.length,
        address_status: customer.addresses.length === 1 ? 'Only One Address' : 'Multiple Addresses'
      }));
      console.log('Mock DB: Returning customers:', result);
      return { rows: result };
    }
    
    // Get customers with pagination
    if (sql.includes('SELECT DISTINCT c.*') && sql.includes('FROM customers c')) {
      console.log('Mock DB: Getting customers with params:', params);
      
      let result = customers.map(customer => ({
        ...customer,
        address_count: customer.addresses.length,
        address_status: customer.addresses.length === 1 ? 'Only One Address' : 'Multiple Addresses'
      }));
      
      // Apply search filter if provided
      const searchTerm = params.find(p => typeof p === 'string' && p.length > 2 && !p.includes('@'));
      if (searchTerm) {
        result = result.filter(customer => 
          customer.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.phone_number.includes(searchTerm) ||
          (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }
      
      // Check if filtering for multiple addresses
      const multipleAddressesFilter = params.includes('true') || sql.includes('multiple_addresses');
      if (multipleAddressesFilter) {
        result = result.filter(customer => customer.addresses.length > 1);
      }
      
      console.log('Mock DB: Returning', result.length, 'customers');
      return { rows: result };
    }
    
    // Count customers
    if (sql.includes('COUNT(DISTINCT c.id)')) {
      return { rows: [{ count: customers.length.toString() }] };
    }
    
    // Get customer by ID
    if (sql.includes('SELECT * FROM customers WHERE id = $1')) {
      const customerId = params[0];
      const customer = customers.find(c => c.id === customerId);
      if (customer) {
        const customerWithAddressCount = {
          ...customer,
          address_count: customer.addresses.length
        };
        return { rows: [customerWithAddressCount] };
      }
      return { rows: [] };
    }
    
    // Get addresses for customer
    if (sql.includes('SELECT * FROM addresses WHERE customer_id = $1')) {
      const customerId = params[0];
      const customer = customers.find(c => c.id === customerId);
      const addresses = customer ? customer.addresses.map(addr => ({
        ...addr,
        customer_name: `${customer.first_name} ${customer.last_name}`
      })) : [];
      return { rows: addresses };
    }
    
    // Get addresses with search filters
    if (sql.includes('SELECT a.*, c.first_name, c.last_name') && sql.includes('FROM addresses a')) {
      let filteredAddresses = [];
      customers.forEach(customer => {
        customer.addresses.forEach(address => {
          filteredAddresses.push({
            ...address,
            customer_name: `${customer.first_name} ${customer.last_name}`
          });
        });
      });
      
      // Apply filters if any
      const cityFilter = params.find(p => typeof p === 'string' && p.length > 0 && !p.includes('@'));
      if (cityFilter) {
        filteredAddresses = filteredAddresses.filter(addr => 
          addr.city.toLowerCase().includes(cityFilter.toLowerCase()) ||
          addr.state.toLowerCase().includes(cityFilter.toLowerCase()) ||
          addr.pin_code.includes(cityFilter)
        );
      }
      
      return { rows: filteredAddresses };
    }
    
    // Create customer
    if (sql.includes('INSERT INTO customers')) {
      const [first_name, last_name, phone_number, email] = params;
      const newCustomer = {
        id: nextCustomerId.toString(),
        first_name,
        last_name,
        phone_number,
        email,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        addresses: []
      };
      customers.push(newCustomer);
      nextCustomerId++;
      return { rows: [newCustomer] };
    }
    
    // Update customer
    if (sql.includes('UPDATE customers SET')) {
      const customerId = params[4];
      const customerIndex = customers.findIndex(c => c.id === customerId);
      if (customerIndex !== -1) {
        customers[customerIndex] = {
          ...customers[customerIndex],
          first_name: params[0],
          last_name: params[1],
          phone_number: params[2],
          email: params[3],
          updated_at: new Date().toISOString()
        };
        return { rows: [customers[customerIndex]] };
      }
      return { rows: [] };
    }
    
    // Delete customer
    if (sql.includes('DELETE FROM customers WHERE id = $1')) {
      const customerId = params[0];
      const customerIndex = customers.findIndex(c => c.id === customerId);
      if (customerIndex !== -1) {
        const deletedCustomer = customers.splice(customerIndex, 1)[0];
        return { rows: [deletedCustomer] };
      }
      return { rows: [] };
    }
    
    // Default response
    return { rows: [] };
  }
};

module.exports = mockDb;
