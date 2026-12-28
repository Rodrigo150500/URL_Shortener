import { describe, test, expect, beforeEach, afterEach } from "vitest";
import { dbSettings } from "../../model/database/mongodb/settings";
import { URLRepository } from "../../model/database/mongodb/URL/url.repository";
import { RedirectURLUseCase } from "./redirectURL.useCase";
import { notFoundIntegration, redirectSuccessfully, setupIntegrationTest } from "./redirectURL.usecase.data";
import { IRedirectURLUseCase } from "./redirectURL.useCase.interface";

describe("Test integration for redirect URL use case", ()=>{

    dbSettings.connect()

    let connection = dbSettings.getConnection()
    let repository = new URLRepository(connection)
    let useCase:IRedirectURLUseCase

    beforeEach(async ()=>{
        const {originalURL, shortURL} = setupIntegrationTest()
        useCase = new RedirectURLUseCase(repository)

        await repository.create({
            shortURL,
            originalURL 
        })
    })

    afterEach(async ()=>{
        const {originalURL} = setupIntegrationTest()

        await repository.deleteByOriginalURL({
            originalURL
        })

    })

    test("Should return successfully original URL", async ()=>{

        //Arrange
        const {shortURL, originalURL} = redirectSuccessfully()

        //Act
        const response = await useCase.handle(shortURL)

        //Assert
        expect(response).toBe(originalURL)

    })

    test("Should throw not found error", async ()=>{

        //Arrange
        const {shortURL} = notFoundIntegration()

        //Act and Assert
        await expect(useCase.handle(shortURL)).rejects.toThrow()
    })

}) 