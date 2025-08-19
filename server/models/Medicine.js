const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  Medicine_Name: String,
  Composition: String,
  Uses: String,
  Side_effects: String,
  Image_URL: String,
  Manufacturer: String,
  Excellent_Review_Percent: String,
  Average_Review_Percent: String,
  Poor_Review_Percent: String,
  Price: Number
});

module.exports = mongoose.model('Medicine', medicineSchema);
