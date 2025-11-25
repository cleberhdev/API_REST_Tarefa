import { 
    createObject, 
    findAllObjects, 
    updateObject, 
    deleteObject 
} from "./object.services.js";

// CREATE
export const newObject = async (req, res) => {
    try {
        const object = await createObject(req.body);
        res.status(201).json({ message: "Objeto cadastrado com sucesso.", object });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao cadastrar objeto: ${erro}` });
    }
};

// READ
export const getObjects = async (req, res) => {
    try {
        const objects = await findAllObjects();
        res.status(200).json({ objects });
    } catch (erro) {
        res.status(500).json({ message: `Erro interno: ${erro}` });
    }
};

// UPDATE
export const updateObj = async (req, res) => {
    try {
        const { id } = req.body;
        await updateObject(req.body, id);
        res.status(200).json({ message: "Objeto atualizado com sucesso." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao atualizar: ${erro}` });
    }
};

// DELETE
export const deleteObj = async (req, res) => {
    try {
        const { id } = req.body;
        await deleteObject(id);
        res.status(200).json({ message: "Objeto removido com sucesso." });
    } catch (erro) {
        res.status(400).json({ message: `Erro ao remover: ${erro}` });
    }
};