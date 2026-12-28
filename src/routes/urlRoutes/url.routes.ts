import { Router } from "express";
import { createURLComposer } from "../../composer/createURL.composer";
import { redirectURLComposer } from "../../composer/redirectURL.composer";
import { validationURL } from "../../middleware/validationURL.middleware";

const router = Router()

router.post("/shorten", validationURL, async (req, res) => (await createURLComposer()).handle(req, res))

router.get("/:shortURL", async (req, res) => ((await redirectURLComposer()).handle(req, res)))


export {
    router as URLRoutes
}