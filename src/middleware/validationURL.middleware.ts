import { Request, Response, NextFunction } from "express";

export function validationURL(
    req: Request,
    res: Response,
    next: NextFunction
){
    try {
        const {originalURL} = req.body

        if(!originalURL || typeof originalURL !== "string"){
            return res.status(400).json({
                message:"Invalid URL"
            })
        }

        const parsed = new URL(originalURL)

        if(!["http:", "https:"].includes(parsed.protocol)){
            
            return res.status(400).json({
                message: "Invalid URL protocol"
        });   
        }

    } catch (error) {
        return res.status(400).json({
            message: "Invalid URL format"
        });    
    }

    next()

}
