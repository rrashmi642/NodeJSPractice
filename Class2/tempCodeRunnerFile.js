import express from 'express';
const app = express();

app.all('*', (req,res) =>{
    res.status(404).send("Page Not Found");
})

app.listen(5010, () =>{
    console.log("Server is running at http://localhost:5010");
})