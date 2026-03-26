const fs = require('fs');
const pdf = require('pdf-parse');
let buf = fs.readFileSync('C:\\Users\\A C E R _ RYZEN\\Downloads\\Changes in website_03_2026.pdf');
pdf(buf).then(data => console.log(data.text)).catch(console.error);
