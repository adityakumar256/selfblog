const Blog = require("../models/blog");

// Create Blog
const create = async (req, res) => {
  try {
    const { name, contents } = req.body;

    const newBlog = new Blog({
      name,
      contents,
    });

    await newBlog.save();

    res.status(201).json({
      message: "Blog created successfully",
      data: newBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const allblog=async(req,res)=>{
try{
const blogdata=await Blog.find();
return res.status(200).json(blogdata);
}
catch(error){
console.log(error);
}
};



module.exports = {
  create,
  allblog
};