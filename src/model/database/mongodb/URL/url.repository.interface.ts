import { CreateParams, DeleteByShortURLParams, GetURLByShortURLParams, GetURLByShortURLResponse } from "./url.repository.props";

export interface IURLRepository{

    create(data: CreateParams): Promise<void>

    getURLByShortURL(data: GetURLByShortURLParams):Promise<GetURLByShortURLResponse>

    deleteByShortURL(data: DeleteByShortURLParams):Promise<void>      
    
}