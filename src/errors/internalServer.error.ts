import { AppErrors } from "./app.errors";

export class InternalServerError extends AppErrors{
    constructor(message: string){
        super(message, 500)
    }
}