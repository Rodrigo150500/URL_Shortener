import { Router } from "express";
import { createURLComposer } from "../../composer/createURL.composer";

const router = Router()

router.post("/shorten", async (req, res) => (await createURLComposer()).handle(req, res))

export {
    router as URLRoutes
}