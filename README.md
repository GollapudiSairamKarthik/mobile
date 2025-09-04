# Customer Management Mobile App

A comprehensive customer management system built with NativeScript Angular for mobile frontend, Node.js/Express for backend API, and CockroachDB for database storage.

## Features

### Customer Management
- **Create New Customer**: Add customers with validation for name, phone, and email
- **Read Customer Details**: View complete customer profiles with addresses
- **Update Customer Information**: Modify customer details with validation
- **Delete Customer Record**: Remove customers with confirmation dialogs

### Address Management
- **Multiple Addresses**: Support for multiple addresses per customer
- **Address Types**: Home, work, billing, shipping address types
- **Primary Address**: Mark one address as primary
- **Address CRUD**: Full create, read, update, delete operations

### Search & Filter
- **Search by Name/Phone**: Find customers by name or phone number

### Navigation & UX
- **Page Navigation**: Pagination system for efficient data browsing
- **Sorting Options**: Sort by name, creation date with ASC/DESC options
- **Responsive UI**: Modern, clean interface with proper validation
- **Error Handling**: Comprehensive error messages and confirmations

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js          # CockroachDB connection
│   ├── models/
│   │   └── schema.sql           # Database schema with indexes
│   ├── routes/
│   │   ├── customers.js         # Customer CRUD + search
│   │   └── addresses.js         # Address CRUD + filtering
│   ├── scripts/
│   │   └── sample-data.sql      # Test data
│   └── server.js                # Express server
├── mobile/
│   └── src/app/
│       ├── services/
│       │   └── customer.service.ts     # API service
│       ├── home/                       # Main navigation
│       ├── items/                      # Customer list with search
│       ├── item-detail/                # Customer profile
│       ├── customer-form/              # Customer create/edit
│       ├── address-form/               # Address create/edit
│       ├── multiple-addresses/         # Multiple addresses view
│       └── address-search/             # Location-based search
└── .env                                # Environment configuration
```

## Quick Start

### 1. Backend Setup
```bash
# Install dependencies
npm install

# Set up CockroachDB and run schema
# Update .env with your database credentials

# Load sample data (optional)
# Run backend/scripts/sample-data.sql in your CockroachDB

# Start backend server
npm run dev
```

### 2. Mobile App Setup
```bash
# Navigate to mobile directory
cd mobile

# Install dependencies
npm install

# Run on Android
npm run android

# Or run on iOS (macOS only)
npm run ios
```

## Mobile App Navigation Flow

1. **Home Screen** → Choose operation type
2. **Customer List** → View all customers with search/filter
3. **Customer Profile** → View details and manage addresses
4. **Customer Form** → Create or edit customer information
5. **Address Form** → Add or edit address details
6. **Multiple Addresses** → View customers with multiple addresses
7. **Address Search** → Search by city, state, or pin code

## API Endpoints

### Customer Operations
- `GET /api/customers` - List with pagination, search, and location filters
- `GET /api/customers/:id` - Get customer with addresses
- `POST /api/customers` - Create with validation
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Address Operations
- `GET /api/addresses/customer/:id` - Get customer addresses
- `GET /api/addresses/multiple` - Customers with multiple addresses
- `GET /api/addresses/search` - Search by city/state/pincode
- `POST /api/addresses` - Create address
- `PUT /api/addresses/:id` - Update address
- `DELETE /api/addresses/:id` - Delete address

## Key Features Demonstrated

### Input Validation
- Client-side validation for all forms
- Server-side validation with express-validator
- Phone number and email format validation
- Required field validation

### Error Handling
- Comprehensive error messages
- Network error handling
- Database constraint violations
- User-friendly alerts and confirmations

### Search & Filter Capabilities
- Multi-criteria search (name, phone, location)
- Real-time filtering
- Clear filter functionality
- Pagination with search results

### Database Management
- Efficient queries with proper indexing
- Cascade delete operations
- Primary address management
- Address type categorization

## Testing the Application

1. **Start Backend**: `npm run dev`
2. **Run Mobile App**: `cd mobile && npm run android`
3. **Test CRUD Operations**:
   - Create customers with addresses
   - Search by different criteria
   - Update customer and address information
   - View multiple addresses functionality
   - Test pagination and sorting

## Environment Configuration

Update `.env` file with your CockroachDB credentials:
```env
DB_USER=your_username
DB_HOST=your_host
DB_HOST=localhost
DB_PORT=26257
DB_NAME=customer_management
DB_USER=root
DB_PASSWORD=
PORT=3000
NODE_ENV=development
```

## Production Deployment

1. **Backend**: Deploy to cloud platform (Heroku, AWS, etc.)
2. **Database**: Use CockroachDB Cloud or managed instance
3. **Mobile**: Build and distribute through app stores

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request

## License

MIT License - see LICENSE file for details
