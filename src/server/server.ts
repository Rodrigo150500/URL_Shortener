import  express from "express";
import { URLRoutes } from "../routes/urlRoutes/url.routes";
import { dbSettings } from "../model/database/mongodb/settings";
import { errorHandler } from "../middleware/errorHandler.middleware";

async function bootstrap(){

    const app = express()
    
    await dbSettings.connect()

    await dbSettings.getConnection().collection("links").createIndex(
        { shortURL: 1 },
        { unique: true }
    )

    await dbSettings.getConnection().collection("links").createIndex(
        { originalURL: 1 },
        { unique: true }
    )
    
    app.use(express.json())
    
    app.use("/api", URLRoutes)
    
    app.use(errorHandler)

    app.listen(3450, ()=> {
        console.log("Server is running on port 3450")
    })


}

bootstrap()