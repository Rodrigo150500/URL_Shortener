import {test, describe, expect} from 'vitest'
import { Settings } from './settings'

describe("Test settings connection to MongoDB", ()=>{

    test("Testing connection successfully", async ()=>{

        const settings = new Settings("URLShortener")

        await settings.connect()

        const connection = settings.getConnection()

        const response = await connection.command({ping: 1})

        expect(response).toMatchObject({ok:1})        

    })

})