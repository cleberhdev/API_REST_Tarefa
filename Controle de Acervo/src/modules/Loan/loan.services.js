import Loan from "./loan.model.js";

export const createLoan = async (loanData) => {
    return await Loan.create(loanData);
};

export const findAllLoans = async () => {
    return await Loan.findAll();
};

export const findLoanById = async (id) => {
    return await Loan.findByPk(id);
};

export const updateLoan = async (loanData, id) => {
    return await Loan.update(loanData, { where: { id: id } });
};

export const deleteLoan = async (id) => {
    return await Loan.destroy({ where: { id: id } });
};