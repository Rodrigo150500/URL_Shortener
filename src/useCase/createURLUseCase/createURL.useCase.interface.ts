import { GetURLByOriginalURLResponse } from "../../model/database/mongodb/URL/url.repository.props";
import { CreateURLUseCaseResponse } from "./createURL.useCase.props";

export interface ICreateURLUseCase {
    handle(originalURL: string): Promise<CreateURLUseCaseResponse | GetURLByOriginalURLResponse>    
}