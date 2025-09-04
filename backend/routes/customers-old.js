const express = require('express');
const { body, validationResult, query } = require('express-validator');
// Use mock database for testing
const pool = require('../config/mock-database');

const router = express.Router();

// Validation rules for customer creation/update
const customerValidation = [
  body('first_name').trim().isLength({ min: 1, max: 100 }).withMessage('First name is required and must be less than 100 characters'),
  body('last_name').trim().isLength({ min: 1, max: 100 }).withMessage('Last name is required and must be less than 100 characters'),
  body('phone_number').isMobilePhone().withMessage('Valid phone number is required'),
  body('email').optional().isEmail().withMessage('Valid email is required')
];

// GET /api/customers - Get all customers with pagination and search
router.get('/', async (req, res) => {
  try {
    console.log('Getting all customers');
    const result = await pool.query('SELECT * FROM customers ORDER BY first_name');
    console.log('Customers result:', result);
    
    res.json({
      rows: result.rows,
      customers: result.rows
    });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search;
    const city = req.query.city;
    const state = req.query.state;
    const pinCode = req.query.pin_code;
    const sortBy = req.query.sort_by || 'created_at';
    const sortOrder = req.query.sort_order || 'DESC';

    let query = `
      SELECT DISTINCT c.*, 
             COUNT(a.id) as address_count,
             CASE WHEN COUNT(a.id) = 1 THEN 'Only One Address' ELSE 'Multiple Addresses' END as address_status
      FROM customers c
      LEFT JOIN addresses a ON c.id = a.customer_id
    `;
    
    let whereConditions = [];
    let queryParams = [];
    let paramIndex = 1;

    if (search) {
      whereConditions.push(`(c.first_name ILIKE $${paramIndex} OR c.last_name ILIKE $${paramIndex} OR c.phone_number ILIKE $${paramIndex})`);
      queryParams.push(`%${search}%`);
      paramIndex++;
    }

    if (city) {
      whereConditions.push(`a.city ILIKE $${paramIndex}`);
      queryParams.push(`%${city}%`);
      paramIndex++;
    }

    if (state) {
      whereConditions.push(`a.state ILIKE $${paramIndex}`);
      queryParams.push(`%${state}%`);
      paramIndex++;
    }

    if (pinCode) {
      whereConditions.push(`a.pin_code ILIKE $${paramIndex}`);
      queryParams.push(`%${pinCode}%`);
      paramIndex++;
    }

    if (whereConditions.length > 0) {
      query += ` WHERE ${whereConditions.join(' AND ')}`;
    }

    query += ` GROUP BY c.id ORDER BY c.${sortBy} ${sortOrder} LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    queryParams.push(limit, offset);

    const result = await pool.query(query, queryParams);

    // Get total count for pagination
    let countQuery = `SELECT COUNT(DISTINCT c.id) FROM customers c LEFT JOIN addresses a ON c.id = a.customer_id`;
    if (whereConditions.length > 0) {
      countQuery += ` WHERE ${whereConditions.join(' AND ')}`;
    }
    
    const countResult = await pool.query(countQuery, queryParams.slice(0, -2));
    const totalCount = parseInt(countResult.rows[0].count);

    res.json({
      customers: result.rows,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(totalCount / limit),
        total_count: totalCount,
        limit: limit
      }
    });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/customers/:id - Get customer by ID with addresses
router.get('/:id', async (req, res) => {
  try {
    const customerId = req.params.id;
    console.log('Getting customer by ID:', customerId);

    // Get customer details
    const customerResult = await pool.query('SELECT * FROM customers WHERE id = $1', [customerId]);
    console.log('Customer result:', customerResult);
    
    if (customerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const customer = customerResult.rows[0];
    res.json(customer);
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/customers - Create new customer
router.post('/', customerValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { first_name, last_name, phone_number, email } = req.body;

    const result = await pool.query(
      'INSERT INTO customers (first_name, last_name, phone_number, email) VALUES ($1, $2, $3, $4) RETURNING *',
      [first_name, last_name, phone_number, email]
    );

    res.status(201).json({
      message: 'Customer created successfully',
      customer: result.rows[0]
    });
  } catch (error) {
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({ error: 'Phone number already exists' });
    }
    console.error('Error creating customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/customers/:id - Update customer
router.put('/:id', customerValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const customerId = req.params.id;
    const { first_name, last_name, phone_number, email } = req.body;

    const result = await pool.query(
      'UPDATE customers SET first_name = $1, last_name = $2, phone_number = $3, email = $4 WHERE id = $5 RETURNING *',
      [first_name, last_name, phone_number, email, customerId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({
      message: 'Customer updated successfully',
      customer: result.rows[0]
    });
  } catch (error) {
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({ error: 'Phone number already exists' });
    }
    console.error('Error updating customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/customers/:id - Delete customer
router.delete('/:id', async (req, res) => {
  try {
    const customerId = req.params.id;

    const result = await pool.query('DELETE FROM customers WHERE id = $1 RETURNING *', [customerId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
