import { CreateParams, DeleteByShortURLParams, GetURLByOriginalURLParams, GetURLByOriginalURLResponse, GetURLByShortURLParams, GetURLByShortURLResponse } from "./url.repository.props";

export interface IURLRepository{

    create(data: CreateParams): Promise<void>

    getURLByShortURL(data: GetURLByShortURLParams):Promise<GetURLByShortURLResponse>

    getURLByOriginalURL(data: GetURLByOriginalURLParams): Promise<GetURLByOriginalURLResponse>
    
    deleteByShortURL(data: DeleteByShortURLParams):Promise<void>      
    
}