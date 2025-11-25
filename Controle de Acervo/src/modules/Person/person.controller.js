import { 
    createPerson, 
    findAllPeople, 
    updatePerson, 
    deletePerson 
} from "./person.services.js";

// CREATE
export const newPerson = async (req, res) => {
    try {
        const person = await createPerson(req.body);
        res.status(201).json({ message: "Pessoa cadastrada com sucesso.", person });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao cadastrar: ${erro}` });
    }
};

// READ
export const getPeople = async (req, res) => {
    try {
        const people = await findAllPeople();
        res.status(200).json({ people });
    } catch (erro) {
        res.status(500).json({ message: `Erro interno: ${erro}` });
    }
};

// UPDATE
export const updatePer = async (req, res) => {
    try {
        const { id } = req.body;
        await updatePerson(req.body, id);
        res.status(200).json({ message: "Dados atualizados." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao atualizar: ${erro}` });
    }
};

// DELETE
export const deletePer = async (req, res) => {
    try {
        const { id } = req.body;
        await deletePerson(id);
        res.status(200).json({ message: "Registo removido." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao remover: ${erro}` });
    }
};