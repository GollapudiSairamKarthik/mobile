const express = require('express');
const { body, validationResult, query } = require('express-validator');
// Use mock database for testing
const pool = require('../config/mock-database');

const router = express.Router();

// Validation rules for address creation/update
const addressValidation = [
  body('customer_id').isUUID().withMessage('Valid customer ID is required'),
  body('address_line1').trim().isLength({ min: 1, max: 255 }).withMessage('Address line 1 is required'),
  body('address_line2').optional().isLength({ max: 255 }).withMessage('Address line 2 must be less than 255 characters'),
  body('city').trim().isLength({ min: 1, max: 100 }).withMessage('City is required'),
  body('state').trim().isLength({ min: 1, max: 100 }).withMessage('State is required'),
  body('pin_code').trim().isLength({ min: 1, max: 10 }).withMessage('Pin code is required'),
  body('address_type').optional().isIn(['home', 'work', 'billing', 'shipping']).withMessage('Invalid address type'),
  body('is_primary').optional().isBoolean().withMessage('is_primary must be a boolean')
];

// GET /api/addresses/customer/:customerId - Get all addresses for a customer
router.get('/customer/:customerId', async (req, res) => {
  try {
    const customerId = req.params.customerId;

    const result = await pool.query(
      'SELECT * FROM addresses WHERE customer_id = $1 ORDER BY is_primary DESC, created_at ASC',
      [customerId]
    );

    res.json({
      addresses: result.rows,
      count: result.rows.length,
      status: result.rows.length === 1 ? 'Only One Address' : 'Multiple Addresses'
    });
  } catch (error) {
    console.error('Error fetching addresses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/addresses/multiple - Get customers with multiple addresses
router.get('/multiple', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const query = `
      SELECT c.id, c.first_name, c.last_name, c.phone_number,
             COUNT(a.id) as address_count,
             array_agg(
               json_build_object(
                 'id', a.id,
                 'address_line1', a.address_line1,
                 'address_line2', a.address_line2,
                 'city', a.city,
                 'state', a.state,
                 'pin_code', a.pin_code,
                 'address_type', a.address_type,
                 'is_primary', a.is_primary
               ) ORDER BY a.is_primary DESC, a.created_at ASC
             ) as addresses
      FROM customers c
      INNER JOIN addresses a ON c.id = a.customer_id
      GROUP BY c.id, c.first_name, c.last_name, c.phone_number
      HAVING COUNT(a.id) > 1
      ORDER BY c.first_name, c.last_name
      LIMIT $1 OFFSET $2
    `;

    const result = await pool.query(query, [limit, offset]);

    // Get total count
    const countQuery = `
      SELECT COUNT(DISTINCT c.id) as total
      FROM customers c
      INNER JOIN addresses a ON c.id = a.customer_id
      GROUP BY c.id
      HAVING COUNT(a.id) > 1
    `;
    const countResult = await pool.query(countQuery);
    const totalCount = countResult.rows.length;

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
    console.error('Error fetching customers with multiple addresses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/addresses/search - Search addresses by city, state, or pin code
router.get('/search', [
  query('city').optional().isString().withMessage('City must be a string'),
  query('state').optional().isString().withMessage('State must be a string'),
  query('pin_code').optional().isString().withMessage('Pin code must be a string'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { city, state, pin_code } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    if (!city && !state && !pin_code) {
      return res.status(400).json({ error: 'At least one search parameter (city, state, or pin_code) is required' });
    }

    let whereConditions = [];
    let queryParams = [];
    let paramIndex = 1;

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

    if (pin_code) {
      whereConditions.push(`a.pin_code ILIKE $${paramIndex}`);
      queryParams.push(`%${pin_code}%`);
      paramIndex++;
    }

    const query = `
      SELECT a.*, c.first_name, c.last_name, c.phone_number
      FROM addresses a
      INNER JOIN customers c ON a.customer_id = c.id
      WHERE ${whereConditions.join(' AND ')}
      ORDER BY c.first_name, c.last_name, a.is_primary DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    queryParams.push(limit, offset);
    const result = await pool.query(query, queryParams);

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM addresses a
      INNER JOIN customers c ON a.customer_id = c.id
      WHERE ${whereConditions.join(' AND ')}
    `;
    const countResult = await pool.query(countQuery, queryParams.slice(0, -2));
    const totalCount = parseInt(countResult.rows[0].total);

    res.json({
      addresses: result.rows,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(totalCount / limit),
        total_count: totalCount,
        limit: limit
      }
    });
  } catch (error) {
    console.error('Error searching addresses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/addresses - Create new address
router.post('/', addressValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { customer_id, address_line1, address_line2, city, state, pin_code, address_type, is_primary } = req.body;

    // Check if customer exists
    const customerCheck = await pool.query('SELECT id FROM customers WHERE id = $1', [customer_id]);
    if (customerCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // If this is set as primary, unset other primary addresses for this customer
    if (is_primary) {
      await pool.query('UPDATE addresses SET is_primary = false WHERE customer_id = $1', [customer_id]);
    }

    const result = await pool.query(
      `INSERT INTO addresses (customer_id, address_line1, address_line2, city, state, pin_code, address_type, is_primary) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [customer_id, address_line1, address_line2, city, state, pin_code, address_type || 'home', is_primary || false]
    );

    res.status(201).json({
      message: 'Address created successfully',
      address: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating address:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/addresses/:id - Update address
router.put('/:id', addressValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const addressId = req.params.id;
    const { customer_id, address_line1, address_line2, city, state, pin_code, address_type, is_primary } = req.body;

    // Check if address exists
    const addressCheck = await pool.query('SELECT customer_id FROM addresses WHERE id = $1', [addressId]);
    if (addressCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Address not found' });
    }

    // If this is set as primary, unset other primary addresses for this customer
    if (is_primary) {
      await pool.query('UPDATE addresses SET is_primary = false WHERE customer_id = $1 AND id != $2', [customer_id, addressId]);
    }

    const result = await pool.query(
      `UPDATE addresses SET customer_id = $1, address_line1 = $2, address_line2 = $3, city = $4, state = $5, 
       pin_code = $6, address_type = $7, is_primary = $8 WHERE id = $9 RETURNING *`,
      [customer_id, address_line1, address_line2, city, state, pin_code, address_type, is_primary, addressId]
    );

    res.json({
      message: 'Address updated successfully',
      address: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating address:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/addresses/:id - Delete address
router.delete('/:id', async (req, res) => {
  try {
    const addressId = req.params.id;

    const result = await pool.query('DELETE FROM addresses WHERE id = $1 RETURNING *', [addressId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Address not found' });
    }

    res.json({ message: 'Address deleted successfully' });
  } catch (error) {
    console.error('Error deleting address:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
