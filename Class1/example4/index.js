const express = require('express');

const app = express();

app.get('*', (req, res) =>{
    res.send(`
     <html>
        <body>
            <h1> 
                Response from server
            </h1>
        </body>
    </html>`
);
});
app.listen(5005,()=>{
console.log('server is runnning at 5005')
});
