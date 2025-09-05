const path = require('path');
const { isAbsolute } = require('path/posix');
console.log("filename", __filename);
console.log("dirname", __dirname);

console.log("isAbsolute", path.isAbsolute(__filename));
console.log("seperator", path.sep);
console.log("delimiter", path.delimiter);
console.log("path", process.env.path);
console.log("reative path", path.relative(__filename, "D:\SCALER_WEBDEV\JavaScript\NodeJS\Class1\.readme"));