import { Request, Response } from "express";
import * as jwt from "jsonwebtoken";

export const authController = {
    signup: async(req: Request, res: Response) => {
        //create your user here
        if(req.body.email == "aldocaava@hotmail.com" && req.body.password == "123456"){
            let token =  jwt.sign({user: req.body.email}, "supersecretword", {expiresIn: "2h"});
            res.status(200).send({
                token
            })
        }else{
            //send unathorized status
            return res.sendStatus(401);
            
        }
    },
    login: async(req: Request, res: Response) => {
        //search for the user inside your database
        if(req.body.email == "aldocaava@hotmail.com" && req.body.password == "123456"){
            let token =  jwt.sign({user: req.body.email}, "supersecretword", {expiresIn: "2h"});
            res.status(200).send({
                token
            })
        }else{
            //send unathorized status
            return res.sendStatus(401);
           
        }
    }
}