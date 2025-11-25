import express from "express";
import { newPerson, getPeople, updatePer, deletePer } from "./person.controller.js";
import { authenticate, authorizaAdmin } from "../../middleware/authenticate.js";

const personRouter = express.Router();

personRouter.get("/", authenticate, getPeople);
personRouter.post("/", authenticate, authorizaAdmin, newPerson);
personRouter.post("/update", authenticate, authorizaAdmin, updatePer);
personRouter.post("/delete", authenticate, authorizaAdmin, deletePer);

export default personRouter;