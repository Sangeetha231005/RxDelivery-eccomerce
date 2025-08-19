const csv = require('csvtojson');
const mongoose = require('mongoose');
const path = require('path');
const Medicine = require('../models/Medicine');
require('dotenv').config();

// 🔗 Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// 🔄 Import data from CSV
const importData = async () => {
  try {
    // ✅ Convert CSV to JSON using absolute path
    const medicines = await csv().fromFile(path.join(__dirname, '../medicine_dataset_with_price.csv'));

    // 🔄 Clean and map data to match schema keys
    const cleanedData = medicines.map(med => ({
      Medicine_Name: med['Medicine Name'],
      Composition: med['Composition'],
      Uses: med['Uses'],
      Side_effects: med['Side_effects'],
      Image_URL: med['Image URL'],
      Manufacturer: med['Manufacturer'],
      Excellent_Review_Percent: med['Excellent Review %'],
      Average_Review_Percent: med['Average Review %'],
      Poor_Review_Percent: med['Poor Review %'],
      price: parseInt(med['price']) || 0 // ensures price is Number, defaults to 0 if NaN
    }));

    // 🗑️ Delete existing data
    await Medicine.deleteMany({});
    console.log('🗑️ Old medicines removed');

    // 💾 Insert new data
    await Medicine.insertMany(cleanedData);
    console.log('✅ Medicines imported successfully with prices');

    process.exit();
  } catch (err) {
    console.error('❌ Import error:', err);
    process.exit(1);
  }
};

importData();
