import {Request, Response, NextFunction} from 'express'
import { AppErrors } from '../errors/app.errors'

export function errorHandler(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
){

    if(error instanceof AppErrors){
        return res.status(error.statusCode).json({
            error: error.name,
            message: error.message
        })
    }

    return res.status(500).json({
        error: "InternalServerError",
        message: "Internal server error"
    });


}