import { Request, Response } from "express";
import * as jwt from "jsonwebtoken";

export const postsController = {
    createPost: (req: Request, res: Response) => {
        if(req.cookies){
            //remove the canActivate guard in order to 
            //test this functionality
            //since with the authguard we grant a token on a login or signup
            let token = req.cookies["access-token"];
            console.log(token);
            jwt.verify(token, "supersecretword", (err, decoded) => {
                if(err){
                    res.status(403).json({
                        message: "Sorry token is not valid"
                    })
                }else{
                    //safe space
                   console.log(req.body, decoded);
                }
            });
        }else{
            return res.status(403).json({
                message: "not authorized"
            })
        }
       
    }

    /*
    createPost: (req: Request, res: Response) => {
        if(!req.headers.authorization){
            //remove the canActivate guard in order to 
            //test this functionality
            //since with the authguard we grant a token on a login or signup
            return res.status(403).json({
                message: "not authorized"
            })
        }else{
            let token = req.headers.authorization.split(" ")[1];
            jwt.verify(token, "supersecretword", (err, decoded) => {
                if(err){
                    res.status(403).json({
                        message: "Sorry token is not valid"
                    })
                }else{
                    //safe space
                   console.log(req.body, decoded);
                }
            });
           
           
        }
    }
    */
}