import { Request, Response } from "express";
import { IRedirectURLUseCase } from "../../useCase/redirectURLUseCase/redirectURL.useCase.interface";

export class RedirectURLController{

    useCase: IRedirectURLUseCase

    constructor(useCase: IRedirectURLUseCase){
        this.useCase = useCase
    }

    async handle(req: Request<any>, res: Response){

        const {shortURL} = req.params
        
        const originalURL = await this.useCase.handle(shortURL)

        return res.redirect(302, originalURL)

    }

}