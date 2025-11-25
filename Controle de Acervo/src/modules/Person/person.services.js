import Person from "./person.model.js";

export const createPerson = async (data) => {
    return await Person.create(data);
};

export const findAllPeople = async () => {
    return await Person.findAll();
};

export const findPersonById = async (id) => {
    return await Person.findByPk(id);
};

export const updatePerson = async (data, id) => {
    return await Person.update(data, { where: { id: id } });
};

export const deletePerson = async (id) => {
    return await Person.destroy({ where: { id: id } });
};