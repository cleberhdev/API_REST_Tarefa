//CRUD de User
import { 
    createCollection, 
    findAllCollections, 
    updateCollection, 
    deleteCollection 
} from "./collection.services.js";


//CREATE
export const newCollection = async (req, res) => {
    try {
        const collection = await createCollection(req.body);
        res.status(201).json({ message: "Coleção criada com sucesso.", collection });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao criar coleção: ${erro}` });
    }
};

// READ
export const getCollections = async (req, res) => {
    try {
        const collections = await findAllCollections();
        res.status(200).json({ collections });
    } catch (erro) {
        res.status(500).json({ message: `Erro interno: ${erro}` });
    }
};

// UPDATE
export const updateCol = async (req, res) => {
    try {
        const { id } = req.body; // ou req.params, dependendo da sua lógica
        await updateCollection(req.body, id);
        res.status(200).json({ message: "Coleção atualizada." });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao atualizar: ${erro}` });
    }
};

// DELETE
export const deleteCol = async (req, res) => {
    try {
        const { id } = req.body; 
        await deleteCollection(id);
        res.status(200).json({ message: "Coleção removida." });
    } catch (erro) {
        res.status(500).json({ message: `Erro ao remover: ${erro}` });
    }
};