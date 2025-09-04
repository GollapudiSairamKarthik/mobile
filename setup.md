# Complete Setup Guide for Customer Management System

## Prerequisites Installation

### 1. Install Node.js
Download and install Node.js v16+ from https://nodejs.org/

### 2. Install NativeScript CLI
```bash
npm install -g @nativescript/cli
```

### 3. Install CockroachDB
- **Option A - Local Installation**: Download from https://www.cockroachlabs.com/get-cockroachdb/
- **Option B - Cloud**: Use CockroachDB Cloud (recommended for testing)

## Database Setup

### 1. Start CockroachDB (Local)
```bash
cockroach start-single-node --insecure --listen-addr=localhost:26257
```

### 2. Create Database
```bash
cockroach sql --insecure --host=localhost:26257 -e "CREATE DATABASE customer_management;"
```

### 3. Run Schema
```bash
cockroach sql --insecure --host=localhost:26257 --database=customer_management < backend/models/schema.sql
```

### 4. Load Sample Data (Optional)
```bash
cockroach sql --insecure --host=localhost:26257 --database=customer_management < backend/scripts/sample-data.sql
```

## Application Setup

### 1. Install Backend Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update with your database credentials:
```env
DB_USER=root
DB_HOST=localhost
DB_NAME=customer_management
DB_PASSWORD=
DB_PORT=26257
PORT=3000
NODE_ENV=development
```

### 3. Start Backend Server
```bash
npm run dev
```
Server will start on http://localhost:3000

### 4. Setup Mobile App
```bash
cd mobile
npm install
```

### 5. Run Mobile App
```bash
# For Android
npm run android

# For iOS (macOS only)
npm run ios
```

## Testing All CRUD Operations

### Customer Operations
1. **Create Customer**: Home → Create New Customer
2. **View Customer**: Customer List → Tap customer
3. **Update Customer**: Customer Profile → Edit button
4. **Delete Customer**: Customer Profile → Delete button

### Address Operations
1. **Add Address**: Customer Profile → Add Address
2. **Edit Address**: Customer Profile → Edit button on address
3. **Delete Address**: Customer Profile → Delete button on address
4. **Multiple Addresses**: Home → Multiple Addresses

### Search Operations
1. **Search Customers**: Customer List → Use search fields
2. **Search by Location**: Home → Search by Location
3. **Filter by City/State/Pin**: Use filter fields in search screens

### Pagination & Navigation
1. **Page Navigation**: Use Previous/Next buttons
2. **Sorting**: Use Sort button to change order
3. **Clear Filters**: Use Clear Filters button

## Troubleshooting

### Common Issues
1. **Database Connection**: Ensure CockroachDB is running and credentials are correct
2. **Mobile Build**: Ensure Android SDK or Xcode is properly configured
3. **Network**: Backend must be accessible from mobile device/emulator

### API Testing
Test backend endpoints directly:
```bash
# Get all customers
curl http://localhost:3000/api/customers

# Health check
curl http://localhost:3000/health
```

## Features Implemented

✅ **Customer CRUD**: Create, Read, Update, Delete customers
✅ **Address Management**: Multiple addresses per customer
✅ **Search & Filter**: By name, phone, city, state, pin code
✅ **Pagination**: Efficient data browsing
✅ **Validation**: Input validation and error handling
✅ **Navigation**: Intuitive mobile navigation flow
✅ **Primary Address**: Mark and manage primary addresses
✅ **Address Types**: Home, work, billing, shipping categories
