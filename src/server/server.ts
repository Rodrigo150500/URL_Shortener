import  express from "express";
import { URLRoutes } from "../routes/urlRoutes/url.routes";
import { dbSettings } from "../model/database/mongodb/settings";
import { errorHandler } from "../middleware/errorHandler.middleware";
import swaggerUi from "swagger-ui-express";
import path from 'node:path'
import YAML from "yamljs";
import fs from "node:fs";


async function bootstrap(){

    const app = express()

    const swaggerPath = path.resolve(
    process.cwd(),
    "src",
    "docs",
    "swagger.yml"
);
    const swaggerDocument = YAML.load(swaggerPath)
    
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

    app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))
     
    app.use("/api", URLRoutes)
    
    app.use(errorHandler)

    app.listen(3450, "0.0.0.0", ()=> {
        console.log("Server is running on port 3450")
    })


}

bootstrap()