import {MongoClient} from "mongodb"
import "dotenv/config";
import { InternalServerError } from "../../../errors/internalServer.error";

export class Settings {

    host: string
    port: string
    user: string
    password: string
    stringConnection: string
    clientConnection: MongoClient | undefined

    constructor(){
        this.host = process.env.HOST!
        this.port = process.env.PORT!
        this.user = process.env.USER_MONGO!
        this.password = process.env.PASSWORD!
        this.stringConnection = ""
        this.clientConnection = undefined
    }


    async connect() {
        this.stringConnection=`mongodb://${this.user}:${this.password}@${this.host}:${this.port}/URLShortener?authSource=admin`

        this.clientConnection = new MongoClient(this.stringConnection)
        await this.clientConnection.connect()
    }

    getConnection(){

        if(this.clientConnection == undefined){
            throw new InternalServerError("Internal Server Error")
        }

        return this.clientConnection.db("URLShortener")
    }
}

export const dbSettings = new Settings()
