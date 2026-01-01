import { Request, Response } from "express";
import db from "../DBConnect/dbConfig";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const saltRounds = 10;

const getToken = (id:string):string => {
    // Token generation logic here
    const data = {
        id
    }

    const token = jwt.sign(data, process.env.TOKEN_SECRET_KEY!, { expiresIn: '1h' });
    return token;
}

export const registerUser = async (req: Request, res: Response) => {
  // Registration logic here
  try {
      const { name, password, email,isAdmin } = req.body;

      const doesUserExits = await db.registration.findUnique({
          where: {
              email: email,
          },
      });

      const hashedPassword = await bcrypt.hash(password, saltRounds);


      if (doesUserExits) {
          return res.status(400).json({ message: "User already exists" ,data:null});
      }

      const user = await db.registration.create({
          data: {
              email: email,
              password:hashedPassword,
              name:name,
              isAdmin
          },
      })

      if(!user){
          return res.status(500).json({message:"Something went wrong"});
      }
      res.cookie("auth-cookie", getToken(user.id), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000, // 1 hour
        });
      res.status(201).json({ message: "User registered successfully", data:user });


  } catch (error) {
      res.status(500).json({ message: "Internal server error", data:null });
  }

}

export const loginUser = async(req:Request,res:Response) => {
    try {
        const { email, password } = req.body;
        
        const user = await db.registration.findUnique({
            where: {
                email: email,
            },
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" ,data:null});
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (isPasswordValid === false) {
            return res.status(401).json({ message: "Invalid credentials" ,data:null});
        }
        res.cookie("auth-cookie", getToken(user.id), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000, // 1 hour
        });
        res.status(200).json({ message: "Login successful", data:user });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
}