export type FormatedResponseParams = {
    originalURL: string,
    shortURL: string
}

export type CreateURLUseCaseResponse = {
    operation: string,
    count: number,
    attributes:{
        originalURL: string,
        shortURL: string
    }
}