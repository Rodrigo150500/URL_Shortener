import { AppErrors } from "./app.errors";

export class NotFoundError extends AppErrors{
    constructor(message: string){
        super(message, 404)
    }
}