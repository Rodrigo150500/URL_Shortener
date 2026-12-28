import { expect }from 'vitest'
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