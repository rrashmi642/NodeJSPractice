const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write(`
    <html>
        <body>
            <h1> 
                HOME PAGE
            </h1>
        </body>
    </html>`);

    res.end();
  }if (req.url === "/contact") {
    res.write(`
    <html>
        <body>
            <h1> 
                CONTACT PAGE
            </h1>
        </body>
    </html>`);
    res.end();
  }

  if (req.url === "/products") {
    res.write(`
    <html>
        <body>
            <h1> 
                PRODUCT new 222PAGE
            </h1>
        </body>
    </html>`);
    res.end();
  } else if (req.url === "/api/products") {
    const products = [
      {
        id: 1,
        title: "product1",
      },
      {
        id: 2,
        title: "product2",
      },
      {
        id: 3,
        title: "product3",
      },
    ];
    try{
        // throw new Error('Something wnt wrong');
        res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(products));
    res.end();
    }
    catch{
        res.statusCode = 500;
        res.write(e.message);
        res.end();
    }
 }
});

server.listen(5003, () => {
  console.log("server is running at http://localhost:5003");
});
