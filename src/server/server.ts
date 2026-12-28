import  express from "express";
import { URLRoutes } from "../routes/urlRoutes/url.routes";
import { dbSettings } from "../model/database/mongodb/settings";

const app = express()

dbSettings.connect()

app.use(express.json())

app.use("/api", URLRoutes)

app.listen(3450, ()=> {
    console.log("Server is running on port 3450")
})