import { CreateURLController } from "../controller/createURLController/createURL.controller";
import { dbSettings } from "../model/database/mongodb/settings";
import { URLRepository } from "../model/database/mongodb/URL/url.repository";
import { CreateURLUseCase } from "../useCase/createURLUseCase/createURL.useCase";

export async function createURLComposer(){

    const connection = dbSettings.getConnection()
    const repository = new URLRepository(connection)
    const useCase = new CreateURLUseCase(repository)
    const controller = new CreateURLController(useCase)

    return controller

}