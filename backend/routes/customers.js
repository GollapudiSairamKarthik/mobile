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

// GET /api/customers - Get all customers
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

// GET /api/customers/:id - Get customer by ID
router.get('/:id', async (req, res) => {
  try {
    const customerId = req.params.id;
    console.log('Getting customer by ID:', customerId);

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

    res.status(201).json(result.rows[0]);
  } catch (error) {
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
      'UPDATE customers SET first_name = $1, last_name = $2, phone_number = $3, email = $4, updated_at = NOW() WHERE id = $5 RETURNING *',
      [first_name, last_name, phone_number, email, customerId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/customers/:id - Delete customer
router.delete('/:id', async (req, res) => {
  try {
    const customerId = req.params.id;

    // First delete all addresses for this customer
    await pool.query('DELETE FROM addresses WHERE customer_id = $1', [customerId]);

    // Then delete the customer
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
