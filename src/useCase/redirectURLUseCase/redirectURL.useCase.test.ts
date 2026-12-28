import {describe, test, expect, beforeEach, vi} from 'vitest'
import { IRedirectURLUseCase } from './redirectURL.useCase.interface'
import { RedirectURLUseCase } from './redirectURL.useCase'
import { notFound, redirectSuccessfully } from './redirectURL.usecase.data'

import "dotenv/config";

describe("Test redirect URL use case", ()=>{

    let useCase: IRedirectURLUseCase

    let repositoryMock = {
        create: vi.fn(),
        getURLByShortURL: vi.fn(),
        getURLByOriginalURL: vi.fn(),
        deleteByOriginalURL: vi.fn()      
    }

    beforeEach(()=>{
        
        useCase = new RedirectURLUseCase(repositoryMock)

    })

    test("Should return an original URL when comes with a valid short URL", async ()=>{

        //Arrange
        const {originalURL, shortURL, getURLByShortURLMock, formattedShortURL} = redirectSuccessfully()
        repositoryMock.getURLByShortURL.mockReturnValue(getURLByShortURLMock)

        //Act
        const response = await useCase.handle(shortURL)

        //Arrange
        expect(response).toBe(originalURL)
        expect(repositoryMock.getURLByShortURL).toHaveBeenCalledWith({shortURL: formattedShortURL})

    })

    test("Should throw not found error when comes an short URL inexistent", async ()=>{

        //Arrange
        const {formattedShortURL, shortURL} = notFound()
        repositoryMock.getURLByShortURL.mockReturnValue(undefined)

        //Act & Assert
        await expect(useCase.handle(shortURL)).rejects.toThrow("Not found")

        expect(repositoryMock.getURLByShortURL).toHaveBeenCalledWith({shortURL: formattedShortURL})
        
    })


})