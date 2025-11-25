import Collection from "./collection.model.js";

// Note o "export const" antes do nome da função
export const createCollection = async (data) => {
    return await Collection.create(data);
};

export const findAllCollections = async () => {
    return await Collection.findAll();
};

export const findCollectionById = async (id) => {
    return await Collection.findByPk(id);
};

export const updateCollection = async (data, id) => {
    return await Collection.update(data, { where: { id: id } });
};

export const deleteCollection = async (id) => {
    return await Collection.destroy({ where: { id: id } });
};