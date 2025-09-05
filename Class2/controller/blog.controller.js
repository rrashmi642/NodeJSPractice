import fs from 'fs';
import Blog from '../model/blog.model.js';

export const getAllBlogs = async(req, res) =>{
    try{
        const blogData = await Blog.find();
        res.status(200).send(blogData); 
    }
// const blogData=fs.readFileSync('./mocks/blog.mock.json');
// try{
// res.status(200).send(JSON.parse(blogData));
// }
catch(e){
    res.status(500).send(e.message);
}

}

export const getBlogById =async(req ,res) =>{
    try{
        const blogId=req.params.blogId;
        const blogData = await Blog.findById(blogId);
        res.status(200).send(blogData);
    }
    catch(e){
        res.status(500).send(e.message);
    }
    
// const blogId = req.params.blogId;
// try{
//     const blogData=fs.readFileSync('./mocks/blog.mock.json');
//     const blogDataById = JSON.parse(blogData).find(blog => blog.id == blogId);
//     console.log(blogData, )
//     res.send(blogDataById);
// }
// catch(e){
//     res.status(500).send(e.message);
// }
}

export const deleteBlogById = async(req, res) =>{
    const blogId = req.params.blogId;
try{
    const data = await Blog.deleteOne({_id: blogId});
    res.status(200).send(data); 
}
    
    // try{
    //     const blogData= JSON.parse(fs.readFileSync('./mocks/blog.mock.json'));
    //     const index = blogData.findIndex(blog => blog.id == blogId);
    //     if (index === -1) {
    //         return res.status(404).send("Blog not found");
    //     }
    //     blogData.splice(index,1);
    //    fs.writeFileSync("./mocks/blog.mock.json", JSON.stringify(blogData));
    //     res.status(200).send("Blog deleted by id"+blogId+ "successfully");

    // }
    catch(e){
        res.status(500).send(e.message);
    }
}


export const createBlog = async (req, res) =>{
try{const newBlogData = req.body;
    const data = await Blog.create(newBlogData);
    console.log(data);
    res.status(200).send(data);}
    catch(e){
         res.status(500).send(e.message);
    }
    // try{
    //     const newBlogData= req.body;
    //     console.log(newBlogData);
    // let blogData= JSON.parse(fs.readFileSync('./mocks/blog.mock.json'));
    //  blogData = [...blogData,newBlogData];
    //  fs.writeFileSync('./mocks/blog.mock.json', JSON.stringify(blogData));
    //   res.status(200).send("blog created successfully");
    // }
    // catch(e){
    // res.status(500).send(e.message);
    // }
}

export const updateBlogbyId = async(req, res) =>{
try{
    const blogId = req.params.blogId;
    const newBlogData = req.body;
    const data = await Blog.updateOne({_id: blogId}, {$set: newBlogData});
    res.status(200).send(data);
}

    // try{
    //     let blogData= JSON.parse(fs.readFileSync('./mocks/blog.mock.json'));
    //     const blogIndexDataById = blogData.findIndex(blog => blog.id == blogId);
    //     blogData(blogIndexDataById) = {...blogData[blogIndexDataById], ...newBlogData};
    //     fs.writeFileSync('./mocks/blog.mock.json', JSON.stringify(blogData));
    //     res.status(200).send("Blog updated successfully");
    // }
    catch(e){
            res.status(500).send(e.message);

    }

}
export const renderBlogs = async(req, res) =>{
    try{
        const blogs = await Blog.find();
        res.render('blogList', { blogs });

    }
    catch(e){
        res.status(500).send(e.message);
    }
}

export const renderBlogById = async(req, res) =>{
    try{
        const blogId = req.params.blogId;
        const blog = await Blog.findById(blogId);
        res.render('blogDetail', { blogs: [blog] });
    }
    catch(e){
        res.status(500).send(e.message);
    }
}