import {MongoClient} from "mongodb"
import "dotenv/config";

export class Settings {

    host: string
    port: string
    user: string
    password: string
    stringConnection: string
    database: string
    clientConnection: MongoClient | undefined

    constructor(database: string){
        this.host = process.env.HOST!
        this.port = process.env.PORT!
        this.user = process.env.USER_MONGO!
        this.password = process.env.PASSWORD!
        this.stringConnection = ""
        this.database = database
        this.clientConnection = undefined
    }


    async connect() {
        this.stringConnection=`mongodb://${this.user}:${this.password}@${this.host}:${this.port}/${this.database}?authSource=admin`

        this.clientConnection = new MongoClient(this.stringConnection)

        await this.clientConnection.connect()
    }

    getConnection(){

        if(this.clientConnection == undefined){
            throw new Error("Error connection")
        }

        return this.clientConnection.db(this.database)
    }


}

