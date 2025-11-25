import express from "express";
import { newCollection, getCollections, updateCol, deleteCol } from "./collection.controller.js";
import { authenticate, authorizaAdmin } from "../../middleware/authenticate.js";

const collectionRouter = express.Router();

collectionRouter.get("/", authenticate, getCollections);
collectionRouter.post("/", authenticate, authorizaAdmin, newCollection); // Apenas admin cria? Ajuste conforme regra
collectionRouter.post("/update", authenticate, authorizaAdmin, updateCol);
collectionRouter.post("/delete", authenticate, authorizaAdmin, deleteCol);

export default collectionRouter;