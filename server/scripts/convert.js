const csv = require('csvtojson');
const fs = require('fs');

// Convert CSV to JSON
csv()
  .fromFile('../Medicine_Details.csv')
  .then((jsonObj) => {
    fs.writeFileSync('medicine_dataset.json', JSON.stringify(jsonObj, null, 2));
    console.log('CSV converted to JSON and saved as medicine_dataset.json');
  })
  .catch((err) => console.error(err));
