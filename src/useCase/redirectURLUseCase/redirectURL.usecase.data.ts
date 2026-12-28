export function redirectSuccessfully(){

    const shortURL = "t-dsa"
    const originalURL = "https://snyk.io/pt-BR/blog/secure-javascript-url-validation/"
    const formattedShortURL = "http://192.168.0.5:3450/api/t-dsa"
    const getURLByShortURLMock = {
        shortURL,
        originalURL,
        createAt: new Date()
    }

    return {
        shortURL, originalURL, getURLByShortURLMock, formattedShortURL
    }

}

export function notFound(){

    const shortURL = "asd66d"
    const formattedShortURL = `http://192.168.0.5:3450/api/${shortURL}`


    return {
        shortURL, formattedShortURL
    }

}

//----------------------------------------------------------

export function setupIntegrationTest(){

    const shortURL = "http://192.168.0.5:3450/api/t-dsa"
    const originalURL = "https://snyk.io/pt-BR/blog/secure-javascript-url-validation/"

    return {
        shortURL, originalURL
    }
}   

export function redirectSuccessfullyIntegration(){

    const shortURL = "t-dsa"
    const originalURL = "https://snyk.io/pt-BR/blog/secure-javascript-url-validation/"

    return {
        shortURL, originalURL
    }

}

export function notFoundIntegration(){

    const shortURL = "ABC123"

    return {
        shortURL
    }

}