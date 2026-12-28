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

    async getURLByShortURL(data: GetURLByShortURLParams):Promise<GetURLByShortURLResponse | null>{
        
        const response = await this.connection.findOne({
            shortURL:data.shortURL
        })

        return response

    }

    async getURLByOriginalURL(data: GetURLByOriginalURLParams): Promise<GetURLByOriginalURLResponse| null>{

        const response = await this.connection.findOne({
            originalURL:data.originalURL
        })
        
        return response
    }

    async deleteByShortURL(data: DeleteByShortURLParams):Promise<void>{

        await this.connection.deleteOne({
            originalURL: data.originalURL
        })
        
    }

}