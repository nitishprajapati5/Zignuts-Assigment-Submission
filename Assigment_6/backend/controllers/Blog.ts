import { Request, Response } from "express";
import db from "../DBConnect/dbConfig";

export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, slug, categoryId, description, publishDate } = req.body;
    const thumbnail = req.files && (req.files as any).thumbnail?.[0];
    const featuredImage = req.files && (req.files as any).featuredImage?.[0];

    console.log(thumbnail);

    const doesSlugExists = await db.blog.findUnique({
      where:{
        slug:slug,
        isDeleted:false
      }
    })

    if(doesSlugExists){
      return res.status(409).json({"message":"Title Exist Already.Please rewrite Title",data:null})
    }


    const blogData = await db.blog.create({
      data: {
        title,
        slug,
        categoryId,
        description,
        publishDate: new Date(req.body.publishDate),
        thumbnail: thumbnail?.filename || null,
        featuredImage: featuredImage?.filename || null,
      },
    });

    

    return res.status(201).json({
      message: "Blog Create Successfully",
      data: blogData,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", data: null });
  }
};

export const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const result = await db.blog.findMany({
      where: {
        isDeleted: false,
      },
      include: {
        category: true,
      }
    });
    return res
      .status(200)
      .json({ message: "All Blogs Fetched Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", data: null });
  }
};

export const getBlogBasedonId = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const result = await db.blog.findFirst({
      where: {
        slug: id,
        AND: {
          isDeleted: false,
        },
      },
    });
    return res
      .status(200)
      .json({ message: "Fetched Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", data: null });
  }
};

export const searchBlogBasedOnTitle = async(req:Request,res:Response) => {
  try {
    const {q} = req.query

    console.log(q)

    const result = await db.blog.findMany({
      where:{
        title:{
          contains:q?.toString() || "",
          mode:"insensitive"
        }

      }
    })

    return res.status(200).json({"message":"Query Searched Successfully",data:result})
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", data: null });    
  }
}
