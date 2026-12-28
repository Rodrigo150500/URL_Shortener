import { Router } from "express";
import { createURLComposer } from "../../composer/createURL.composer";
import { redirectURLComposer } from "../../composer/redirectURL.composer";

const router = Router()

router.post("/shorten", async (req, res) => (await createURLComposer()).handle(req, res))

router.get("/:shortURL", async (req, res) => ((await redirectURLComposer()).handle(req, res)))

export {
    router as URLRoutes
}