import express from "express";
import { newLoan, getLoans, updateLoanData, deleteLoanData } from "./loan.controller.js";
import { authenticate, authorizaAdmin } from "../../middleware/authenticate.js";

const loanRouter = express.Router();

// Definição das rotas (ajuste as permissões conforme necessário)
loanRouter.get("/", authenticate, getLoans); 
loanRouter.post("/", authenticate, authorizaAdmin, newLoan);
loanRouter.post("/update", authenticate, authorizaAdmin, updateLoanData);
loanRouter.post("/delete", authenticate, authorizaAdmin, deleteLoanData);

export default loanRouter;