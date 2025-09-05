import express from 'express'
import {createBlog, deleteBlogById, getAllBlogs, getBlogById, updateBlogbyId } from '../controller/blog.controller.js';
const router = express.Router();

router.get('/:blogId', getBlogById);

router.get('/', getAllBlogs);
router.delete('/:blogId', deleteBlogById);
router.post('/', createBlog);
router.put('/:blogId', updateBlogbyId);
export default router;
