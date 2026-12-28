export type Document = {
    originalURL: string,
    shortURL: string,
    createdAt: Date
}

export type CreateParams = Omit<Document, "createdAt">

export type GetURLByShortURLParams = Omit<Document, "originalURL" | "createdAt">

export type GetURLByShortURLResponse = Document | null

export type GetURLByOriginalURLParams =  Omit<Document, "shortURL" | "createdAt">

export type GetURLByOriginalURLResponse = Document | null

export type DeleteByShortURLParams = Omit<Document, "shortURL" | "createdAt">
