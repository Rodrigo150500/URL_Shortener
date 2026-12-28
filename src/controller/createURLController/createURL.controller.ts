import { Request, Response } from "express"; 
import { ICreateURLUseCase } from "../../useCase/createURLUseCase/createURL.useCase.interface";

export class CreateURLController{

    useCase: ICreateURLUseCase

    constructor(useCase: ICreateURLUseCase){
        this.useCase = useCase
    }

    async handle(req: Request, res: Response){

        const {originalURL} = req.body

        const response = await this.useCase.handle(originalURL)

        return res.status(201).json(response)

    }

}