import { NotFoundError } from "../../errors/notFound.error";
import { IURLRepository } from "../../model/database/mongodb/URL/url.repository.interface";
import { IRedirectURLUseCase } from "./redirectURL.useCase.interface";

export class RedirectURLUseCase implements IRedirectURLUseCase{

    repository: IURLRepository
    
    host: string
    port: string

    constructor(repository: IURLRepository){
        this.repository = repository
        this.host = process.env.HOST!
        this.port = process.env.PORT_SERVER!

    }

    async handle(shortURL: string): Promise<string>{

        const formattedShortURL = `http://${this.host}:${this.port}/api/${shortURL}`
        
        const urlData = await this.getOriginalURL(formattedShortURL)

        const originalURL = urlData.originalURL

        return originalURL

    }

    private async getOriginalURL(shortURL: string){

        const response = await this.repository.getURLByShortURL({shortURL})
        
        if(!response){
            throw new NotFoundError("Not found")
        }
        return response

    }

}