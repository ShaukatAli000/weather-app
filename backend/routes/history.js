const express = require('express');
const Search = require('../models/Search');
const router = express.Router();

/**
 * GET /api/history
 * Returns the last 10 searched cities
 */
router.get('/', async (req, res) => {
  try {
    const searches = await Search.find()
      .sort({ searchedAt: -1 })
      .limit(10)
      .select('city searchedAt')
      .lean();

    const history = searches.map((search) => ({
      city: search.city,
      searchedAt: search.searchedAt,
    }));

    res.json({ history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch search history',
    });
  }
});

module.exports = router;
