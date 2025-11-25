import ObjectModel from "./object.model.js";

export const createObject = async (data) => {
    return await ObjectModel.create(data);
};

export const findAllObjects = async () => {
    return await ObjectModel.findAll();
};

export const findObjectById = async (id) => {
    return await ObjectModel.findByPk(id);
};

export const updateObject = async (data, id) => {
    return await ObjectModel.update(data, { where: { id: id } });
};

export const deleteObject = async (id) => {
    return await ObjectModel.destroy({ where: { id: id } });
};