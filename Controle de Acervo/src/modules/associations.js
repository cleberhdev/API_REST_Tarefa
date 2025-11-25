import User from "./User/user.model.js";
import Collection from "./Collection/collection.model.js";
import ObjectModel from "./Object/object.model.js";
import Person from "./Person/person.model.js";
import Loan from "./Loan/loan.model.js";

export const setupAssociations = () => {
    // User - Collection
    User.hasMany(Collection, { foreignKey: "ownerId" });
    Collection.belongsTo(User, { foreignKey: "ownerId" });

    // Collection - Object
    Collection.hasMany(ObjectModel, { foreignKey: "collectionId" });
    ObjectModel.belongsTo(Collection, { foreignKey: "collectionId" });

    // Loan (Tabela de ligação entre Person e Object)
    Person.belongsToMany(ObjectModel, { through: Loan });
    ObjectModel.belongsToMany(Person, { through: Loan });
    
    // Associações diretas para facilitar queries no Loan
    Loan.belongsTo(Person, { foreignKey: "personId" });
    Person.hasMany(Loan, { foreignKey: "personId" });
    
    Loan.belongsTo(ObjectModel, { foreignKey: "objetoId" });
    ObjectModel.hasMany(Loan, { foreignKey: "objetoId" });
};