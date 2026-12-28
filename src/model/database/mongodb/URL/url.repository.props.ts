export type Document = {
    originalURL: string,
    shortURL: string,
    createdAt: Date
}

export type CreateParams = Omit<Document, "createdAt">

export type GetURLByShortURLParams = Omit<Document, "originalURL" | "createdAt">

export type DeleteByShortURLParams = Omit<Document, "shortURL" | "createdAt">

export type GetURLByShortURLResponse = Document