import { Request, Response } from "express";
import db from "../DBConnect/dbConfig";

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const result = await db.category.findMany();
    return res
      .status(200)
      .json({ message: "Data Fetched Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", data: null });
  }
};

export const addCategory = async (req: Request, res: Response) => {
  try {
    const { category } = req.body;

    const doesCategoryExist = await db.category.findUnique({
        where:{
            categoryName:category,
            AND:{
                isDeleted:false
            }
        }
    })

    if(doesCategoryExist){
        return res.status(409).json({"message":"Category Already Exits",data:null})
    }

    const result = await db.category.create({
      data: {
        categoryName: category,
        isDeleted: false,
      },
    });

    return res
      .status(200)
      .json({ message: "Category Added Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", data: null });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id, categoryName } = req.body;

    const doesCategoryExist = await db.category.findUnique({
        where:{
            categoryName:categoryName,
            AND:{
                isDeleted:false
            }
        }
    })

    if(doesCategoryExist){
        return res.status(409).json({"message":"The Category you are updating with name already exists.",data:null})
    }

    const result = await db.category.update({
      data: {
        categoryName: categoryName,
      },
      where: {
        id: id,
      },
    });

    return res
      .status(200)
      .json({ message: "Category Updated Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", data: null });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const result = await db.category.delete({
      where: {
        id: id,
      },
    });
    return res
      .status(200)
      .json({ message: "Deleted Successfully", data: result });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", data: null });
  }
};
