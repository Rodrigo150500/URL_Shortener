import { describe, test, expect, beforeEach, afterEach } from "vitest";
import { ICreateURLUseCase } from "./createURL.useCase.interface";
import { IURLRepository } from "../../model/database/mongodb/URL/url.repository.interface";
import { dbSettings } from "../../model/database/mongodb/settings";
import { URLRepository } from "../../model/database/mongodb/URL/url.repository";
import { CreateURLUseCase } from "./createURL.useCase";
import { createURLShortSuccessfullyIntegration, existingURLIntegration, setupIntegrationTest } from "./createURL.useCase.data";

describe("Test integration create URL short", ()=>{

    let useCase: ICreateURLUseCase
    let repository:IURLRepository

    beforeEach(()=>{
        dbSettings.connect()

        const connection = dbSettings.getConnection()
        repository = new URLRepository(connection)
        useCase = new CreateURLUseCase(repository)

    })

    afterEach(()=>{

        const {originalURL} = setupIntegrationTest()

        repository.deleteByOriginalURL({
            originalURL
        })
    })

    test("Should create short URL", async()=>{

        //Arrange
        const {originalURL, expectReponse} = createURLShortSuccessfullyIntegration()

        //Act
        const response = await useCase.handle(originalURL)

        //Assert
        expect(response).toMatchObject(expectReponse)

    })

    test("Should return an existing short url", async()=>{

        //Arrange
        const {originalURL, expectResponse} = existingURLIntegration()

        //Act
        await useCase.handle(originalURL)
        const response = await useCase.handle(originalURL)

        //Assert
        expect(response).toMatchObject(expectResponse)
 

    })

})