import { nanoid } from "nanoid";
import { IURLRepository } from "../../model/database/mongodb/URL/url.repository.interface";
import { GetURLByOriginalURLResponse } from "../../model/database/mongodb/URL/url.repository.props";
import { CreateURLUseCaseResponse, FormatedResponseParams } from "./createURL.useCase.props";
import { ICreateURLUseCase } from "./createURL.useCase.interface";

export class CreateURLUseCase implements ICreateURLUseCase{

    repository: IURLRepository

    constructor(connection: IURLRepository){
        this.repository = connection
    }

    async handle(originalURL: string): Promise<CreateURLUseCaseResponse | GetURLByOriginalURLResponse>{
        
        const existingURL  = await this.isInDatabase(originalURL)

        if(existingURL){
            return existingURL 
        }

        const shortURL = await this.createShortURL()

        await this.repository.create({originalURL, shortURL})

        const formattedResponse = this.formatResponse({originalURL, shortURL})

        return formattedResponse

    }

    private async isInDatabase(originalURL: string): Promise<GetURLByOriginalURLResponse>{

        const response = await this.repository.getURLByOriginalURL({originalURL})                   
        
        return response

    }

    private async createShortURL(): Promise<string>{

        const hostname = process.env.HOST
        const port = process.env.PORT_SERVER
        while(true){

            let shortURL = `http://${hostname}:${port}/api/${nanoid(7)}`

            const response = await this.repository.getURLByShortURL({shortURL})

            if(!response){
                return shortURL
            }            
        }
    } 

    private formatResponse(data:FormatedResponseParams){

        return {
            operation: 'Insert',
            count: 1,
            attributes:{
                originalURL: data.originalURL,
                shortURL: data.shortURL,
            }
        }
    }


}
