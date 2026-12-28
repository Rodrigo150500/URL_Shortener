import type { Collection, Db } from "mongodb";
import { CreateParams, DeleteByShortURLParams, Document, GetURLByOriginalURLParams, GetURLByOriginalURLResponse, GetURLByShortURLParams, GetURLByShortURLResponse } from "./url.repository.props";
import { IURLRepository } from "./url.repository.interface";

export class URLRepository implements IURLRepository{

    connection: Collection<Document>

    constructor(connection: Db){
        this.connection = connection.collection("links")
    }

    async create(data: CreateParams): Promise<void>{
        await this.connection.insertOne({
            originalURL: data.originalURL,
            shortURL: data.shortURL,
            createdAt: new Date(),
        })
    }

    async getURLByShortURL(data: GetURLByShortURLParams):Promise<GetURLByShortURLResponse>{
        
        const response = await this.connection.findOne({
            shortURL:data.shortURL
        })

        if(!response){
            throw new Error("URL not found")
        }
        
        return response

    }

    async getURLByOriginalURL(data: GetURLByOriginalURLParams): Promise<GetURLByOriginalURLResponse>{

        const response = await this.connection.findOne({
            originalURL:data.originalURL
        })

        if(!response){
            throw new Error("URL not found")
        }
        
        return response
    }

    async deleteByShortURL(data: DeleteByShortURLParams):Promise<void>{

        await this.connection.deleteOne({
            originalURL: data.originalURL
        })
        
    }

}