import express from "express";
import { newObject, getObjects, updateObj, deleteObj } from "./object.controller.js";
import { authenticate, authorizaAdmin } from "../../middleware/authenticate.js";

const objectRouter = express.Router();

objectRouter.get("/", authenticate, getObjects);
objectRouter.post("/", authenticate, authorizaAdmin, newObject);
objectRouter.post("/update", authenticate, authorizaAdmin, updateObj);
objectRouter.post("/delete", authenticate, authorizaAdmin, deleteObj);

export default objectRouter;