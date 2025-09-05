const fs = require('fs');
const reademofiledata=fs.readFileSync('./demo.txt');
console.log(reademofiledata.toString());

fs.appendFileSync('./demo.txt', '\n Rashmi Appended');
const reademofiledata2= fs.readFileSync('./demo.txt');
console.log(reademofiledata2);

fs.mkdirSync('./dist');
fs.writeFileSync('./dist/index.html', `
    <html>
      <body>
          <h1> 
             DEMO PAGE
          </h1>
      </body>

    </html>
    `);