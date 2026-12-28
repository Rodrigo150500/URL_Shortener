import {describe, test, expect, beforeEach, vi} from 'vitest'
import { ICreateURLUseCase } from './createURL.useCase.interface'
import { CreateURLUseCase } from './createURL.useCase'
import { createURLShortSuccessfully, returnURlAlredyExists } from './createURL.useCase.data'

describe("Test create short URL use case", ()=>{

    let useCase: ICreateURLUseCase
    let repositoryMock = {
        create: vi.fn(),
        getURLByShortURL: vi.fn(),
        getURLByOriginalURL: vi.fn(),
        deleteByOriginalURL: vi.fn()      
    }

    beforeEach(()=>{
        useCase = new CreateURLUseCase(repositoryMock)
    })

    test("Should create successfully", async ()=>{
        
        //Arrange  
        const {expectResponse, originalURL} = createURLShortSuccessfully()        
        
        repositoryMock.getURLByOriginalURL.mockReturnValue(undefined)
        repositoryMock.getURLByShortURL.mockReturnValue(undefined)
        
        //Act
        const response = await useCase.handle(originalURL)

        //Assert        
        expect(response).toMatchObject(expectResponse)
        expect(repositoryMock.getURLByOriginalURL).toHaveBeenCalledWith({originalURL})
        expect(repositoryMock.getURLByShortURL).toHaveBeenCalled()
    
    })

    test("Should return short url when its already exists", async()=>{

        //Arrange
        const { expectResponse, originalURL, getURLByOriginalURLValue} = returnURlAlredyExists()
        repositoryMock.getURLByOriginalURL.mockReturnValue(getURLByOriginalURLValue)


        //Act
        const response = await useCase.handle(originalURL)

        //Assert
        expect(response).toMatchObject(expectResponse)
        expect(repositoryMock.getURLByShortURL).not.toHaveBeenCalled()
        expect(repositoryMock.create).not.toHaveBeenCalled()

    })


})