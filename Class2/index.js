import express from 'express';
import BlogRoutes from './routes/blog.route.js';
import connectToDB from './database/mongodB.js';
import { renderBlogById, renderBlogs } from './controller/blog.controller.js';
const app = express();


app.set('view engine', 'ejs');
app.use(express.json());


app.use('/api/blog', BlogRoutes);
app.get('/blog/:blogId', renderBlogById);
app.get('/blog/list', renderBlogs);

app.all('/*', (req,res) =>{
    res.status(404).send("Page Not Found");
})


app.listen(5010, () =>{
    console.log("Server is running at http://localhost:5010");
    connectToDB();
})