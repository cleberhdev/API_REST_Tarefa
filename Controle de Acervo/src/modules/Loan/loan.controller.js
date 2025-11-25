import { 
    createLoan, 
    findAllLoans, 
    updateLoan, 
    deleteLoan 
} from "./loan.services.js";

// CREATE
export const newLoan = async (req, res) => {
    try {
        const loan = await createLoan(req.body);
        res.status(201).json({ message: "Empréstimo registado com sucesso.", loan });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao registar empréstimo: ${erro}` });
    }
};

// READ
export const getLoans = async (req, res) => {
    try {
        const loans = await findAllLoans();
        res.status(200).json({ loans });
    } catch (erro) {
        res.status(500).json({ message: `Erro interno: ${erro}` });
    }
};

// UPDATE
export const updateLoanData = async (req, res) => {
    try {
        const { id } = req.body;
        await updateLoan(req.body, id);
        res.status(200).json({ message: "Empréstimo atualizado com sucesso." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao atualizar: ${erro}` });
    }
};

// DELETE
export const deleteLoanData = async (req, res) => {
    try {
        const { id } = req.body;
        await deleteLoan(id);
        res.status(200).json({ message: "Empréstimo removido com sucesso." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao remover: ${erro}` });
    }
};