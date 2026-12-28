import { RedirectURLController } from "../controller/redirectURLController/redirectURL.controller";
import { dbSettings } from "../model/database/mongodb/settings";
import { URLRepository } from "../model/database/mongodb/URL/url.repository";
import { RedirectURLUseCase } from "../useCase/redirectURLUseCase/redirectURL.useCase";

export async function redirectURLComposer(){
    
    const connection = dbSettings.getConnection()
    const repository = new URLRepository(connection)
    const useCase = new RedirectURLUseCase(repository)
    const controller = new RedirectURLController(useCase)

    return controller
    

}