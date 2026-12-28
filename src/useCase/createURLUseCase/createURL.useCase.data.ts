import { expect }from 'vitest'
import { expectResponseDocument } from '../../model/database/mongodb/URL/url.repository.data'
export function createURLShortSuccessfully(){

    const originalURL = "www.google.com.br"

    const expectResponse = {
        operation: "Insert",
        count: 1,
        attributes:{
            originalURL: originalURL,
            shortURL: expect.any(String) 
        }
    }

    return {
        originalURL,
        expectResponse
    }
}

export function returnURlAlredyExists(){

    const originalURL = "www.google.com.br"

    const expectResponse = {
        originalURL,
        shortURL: expect.any(String),
        createdAt: expect.any(String)
    }

    const getURLByOriginalURLValue = {
        originalURL,
        shortURL: expect.any(String),
        createdAt: "2026-12-28T13:41:00.000Z"
    }

    return {
        originalURL,
        expectResponse,
        getURLByOriginalURLValue
    }

}

//---------------------------------------------
export function setupIntegrationTest(){

    const originalURL = "https://miro.com/app/board/uXjVE__vgjc=/"

    return {originalURL}

}

export function createURLShortSuccessfullyIntegration(){

    const originalURL = "https://miro.com/app/board/uXjVE__vgjc=/"

    const expectReponse = {
        operation: "Insert",
        count: 1,
        attributes:{
            originalURL,
            shortURL: expect.any(String),
        }
    }

    return {
        originalURL, expectReponse
    }
}

export function existingURLIntegration(){

    const originalURL = "https://miro.com/app/board/uXjVE__vgjc=/"

    const expectResponse = {
        originalURL,
        shortURL: expect.any(String),
        createdAt: expect.any(Date)
    }

    return {
        originalURL, expectResponse
    }
}