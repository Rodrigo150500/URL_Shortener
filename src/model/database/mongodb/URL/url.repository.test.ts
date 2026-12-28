import { describe, test, expect, beforeEach, afterEach } from "vitest";
import { Settings } from "../settings";
import { URLRepository } from "./url.repository";
import { IURLRepository } from "./url.repository.interface";
import { expectResponseDocument, originalURLData, shortURLData } from "./url.repository.data";

describe("Test URL method repository with database", ()=>{

    let repository: IURLRepository;

    beforeEach(()=>{
        
        const settings = new Settings("URLShortener")
        settings.connect()

        const connection = settings.getConnection()
        repository = new URLRepository(connection)

    })

    afterEach(async ()=>{

        await repository.deleteByShortURL({
            originalURL: originalURLData
        })

    })


    test("Test save and get successfully", async () => {

        await repository.create({
            originalURL: originalURLData, 
            shortURL: shortURLData,
        })

        const response = await repository.getURLByShortURL({
            shortURL: shortURLData
        }) 

        expect(response).toMatchObject(expectResponseDocument)

    })


})