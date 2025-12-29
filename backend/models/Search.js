const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },
    searchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
searchSchema.index({ searchedAt: -1 });

const Search = mongoose.model('Search', searchSchema);

module.exports = Search;
