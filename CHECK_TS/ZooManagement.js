var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Gender;
(function (Gender) {
    Gender["Male"] = "Male";
    Gender["Female"] = "Female";
})(Gender || (Gender = {}));
;
var HealthStatus;
(function (HealthStatus) {
    HealthStatus["Healthy"] = "Healthy";
    HealthStatus["Sick"] = "Sick";
    HealthStatus["Quarantined"] = "Quarantined";
})(HealthStatus || (HealthStatus = {}));
;
var TypeFood;
(function (TypeFood) {
    TypeFood["Meat"] = "Meat";
    TypeFood["Plant"] = "Plant";
    TypeFood["Fish"] = "Fish";
    TypeFood["Insect"] = "Insect";
})(TypeFood || (TypeFood = {}));
;
var Climate;
(function (Climate) {
    Climate["Tropical"] = "Tropical";
    Climate["Desert"] = "Desert";
    Climate["Aquatic"] = "Aquatic";
    Climate["Temperate"] = "Temperate";
})(Climate || (Climate = {}));
;
//CLASS ENCLOSURE=========================================================================================================
var Enclosure = /** @class */ (function () {
    function Enclosure(_id, _name, _areaSize, _climate, _capacity) {
        this.idEnclosure = "";
        this.nameEnclosure = "";
        this.areaSize = "";
        this.capacity = 0; // Suc chua toi da
        this.idEnclosure = _id;
        this.nameEnclosure = _name;
        this.areaSize = _areaSize;
        this.climate = _climate;
        this.capacity = _capacity;
    }
    // GET ===============================================================================================================
    Enclosure.prototype.getIdEnclosure = function () {
        return this.idEnclosure;
    };
    Enclosure.prototype.getNameEnclosure = function () {
        return this.nameEnclosure;
    };
    Enclosure.prototype.getAreaSize = function () {
        return this.areaSize;
    };
    Enclosure.prototype.getClimate = function () {
        return this.climate;
    };
    Enclosure.prototype.getCapacity = function () {
        return this.capacity;
    };
    // SET ===============================================================================================================
    Enclosure.prototype.setIdEnclosure = function (newIdEnclosure) {
        if (typeof newIdEnclosure !== 'string' || newIdEnclosure === undefined) {
            console.log("The new id enclosure ".concat(newIdEnclosure, " must is string and not undefined!"));
            return false;
        }
        this.idEnclosure = newIdEnclosure;
        console.log("Set new id closure was successed!");
        return true;
    };
    Enclosure.prototype.setNameEnclosure = function (newNameEnclosure) {
        if (typeof newNameEnclosure !== 'string' || newNameEnclosure === undefined) {
            console.log("The new name closure ".concat(newNameEnclosure, " must is string and not undefined!"));
            return false;
        }
        this.nameEnclosure = newNameEnclosure;
        console.log("Set new name closure was successed!");
        return true;
    };
    Enclosure.prototype.setAreaSize = function (newAreaSize) {
        if (typeof newAreaSize !== 'string' || newAreaSize === undefined) {
            console.log("The new area size for enclosure ".concat(newAreaSize, " must is string and not undefined!"));
            return false;
        }
        this.areaSize = newAreaSize;
        console.log("Set new area size for enclosure was successed!");
        return true;
    };
    Enclosure.prototype.setClimate = function (newClimate) {
        if (typeof newClimate !== 'string' && newClimate === undefined || newClimate !== Climate.Tropical &&
            newClimate !== Climate.Desert && newClimate !== Climate.Aquatic && newClimate !== Climate.Temperate) {
            console.log("The new area size for enclosure ".concat(newClimate, " must is string('Tropical' | 'Desert' | 'Aquatic' | 'Temperate') and not undefined!"));
            return false;
        }
        this.climate = newClimate;
        console.log("Set new climate for enclosure was successed!");
        return true;
    };
    Enclosure.prototype.setCapacity = function (newCapacity) {
        if (typeof newCapacity !== 'number' && newCapacity === undefined || newCapacity < 0) {
            console.log("The new capacity for enclosure ".concat(newCapacity, " must is number, not undefined and larger or equal than 0!"));
            return false;
        }
        this.capacity = newCapacity;
        console.log("Set new capacity for enclosure was successed!");
        return true;
    };
    // VALIDATE INFOAMATION OF ENCLOSURE===============================================================================================================
    Enclosure.prototype.Validate = function () {
        console.log("============================================Validate information of closure============================================");
        if (typeof this.idEnclosure !== 'string' || this.idEnclosure === undefined) {
            throw Error("The id enclosure ".concat(this.idEnclosure, " must is string and not undefined!"));
        }
        if (typeof this.nameEnclosure !== 'string' || this.nameEnclosure === undefined) {
            throw Error("The name closure '".concat(this.nameEnclosure, " must is string and not undefined!'"));
        }
        if (typeof this.areaSize !== 'string' || this.areaSize === undefined) {
            throw Error("The area size for enclosure ".concat(this.areaSize, " must is string and not undefined!"));
        }
        if (typeof this.climate !== 'string' && this.climate === undefined || this.climate !== Climate.Aquatic &&
            this.climate !== Climate.Desert && this.climate !== Climate.Temperate && this.climate !== Climate.Tropical) {
            throw Error("The climate for enclosure ".concat(this.climate, " must is string('Tropical' | 'Desert' | 'Aquatic' | 'Temperate') and not undefined!"));
        }
        if (typeof this.capacity !== 'number' && this.capacity === undefined || this.capacity < 0) {
            throw Error("The capacity for enclosure ".concat(this.capacity, " must is number, not undefined and larger or equal than 0!"));
        }
    };
    // SEARCH INFO FOR ENCLOSURE============================================================================================
    Enclosure.prototype.searchInfoEnclosure = function (idToSearch) {
        console.log("============================================Searching information enclosure============================================");
        var checkInfoEnclusre = -1;
        for (var i = 0; i < Enclosure.infoEnclosures.length; i++) {
            if (Enclosure.infoEnclosures[i].getIdEnclosure() === idToSearch) {
                checkInfoEnclusre = i;
                break;
            }
        }
        if (checkInfoEnclusre !== -1) {
            console.log("The information of enclosure was haded:\nInfomation for enclosure ".concat(idToSearch, ":\n"));
            console.log("Id: ".concat(Enclosure.infoEnclosures[checkInfoEnclusre].getIdEnclosure(), " - Name: ").concat(Enclosure.infoEnclosures[checkInfoEnclusre].getNameEnclosure(), " - Climate: ").concat(Enclosure.infoEnclosures[checkInfoEnclusre].getClimate(), " -\n                Area: ").concat(Enclosure.infoEnclosures[checkInfoEnclusre].getAreaSize(), "."));
            return true;
        }
        console.log("No search have information of enclosure ".concat(idToSearch));
        return false;
    };
    //VALIDATE ENCLOSURE====================================================================================================
    Enclosure.prototype.ValidateEnclosure = function () {
        console.log("============================================ Check enclosure============================================");
        var checkSameEnclosure = false;
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            for (var j = 0; j < Enclosure.infoEnclosures.length; j++) {
                if (Animal.infoAnimals[i].getEnclosureId() === Enclosure.infoEnclosures[j].getIdEnclosure()) {
                    checkSameEnclosure = true;
                    break;
                }
            }
        }
        if (checkSameEnclosure === true) {
            console.log("True enclosure for animal!");
            return true;
        }
        console.log("The enclosure no have in the zoo!");
        return false;
    };
    Enclosure.prototype.addEnclosure = function (enclosure) {
        console.log("============================================ Add enclosure ============================================");
        var checkExistEnclosure = -1;
        for (var i = 0; i < Enclosure.infoEnclosures.length; i++) {
            if (Enclosure.infoEnclosures[i].getIdEnclosure() === enclosure.getIdEnclosure()) {
                checkExistEnclosure = i;
                break;
            }
        }
        if (checkExistEnclosure !== -1) {
            console.log("The enclosure id ".concat(enclosure.getIdEnclosure(), " was existed!"));
            return Enclosure.infoEnclosures;
        }
        Enclosure.infoEnclosures.push(enclosure);
        console.log("Added new enclosure id ".concat(enclosure.getIdEnclosure(), " was successed!"));
        return Enclosure.infoEnclosures;
    };
    Enclosure.prototype.removeEnclosure = function (idToRemove) {
        console.log("============================================Remove enclosure ============================================");
        var checkExistEnclosure = -1;
        for (var i = 0; i < Enclosure.infoEnclosures.length; i++) {
            if (Enclosure.infoEnclosures[i].getIdEnclosure() === idToRemove) {
                checkExistEnclosure = i;
                Enclosure.recycleEnclosure.push(Enclosure.infoEnclosures[i]);
                Enclosure.infoEnclosures.splice(i, 1);
                console.log("Was delete enclosure ".concat(idToRemove, " was successed!"));
                return Enclosure.infoEnclosures;
            }
        }
        if (checkExistEnclosure !== -1) {
            console.log("The enclosure id ".concat(idToRemove, " not found to remove!"));
            return Enclosure.infoEnclosures;
        }
    };
    Enclosure.prototype.displayinfoEnclosure = function () {
        console.log("============================================ FULL INFORMATION OF ENCLOSURE ============================================");
        for (var i = 0; i < Enclosure.infoEnclosures.length; i++) {
            console.log("Id: ".concat(Enclosure.infoEnclosures[i].getIdEnclosure(), " - Name: ").concat(Enclosure.infoEnclosures[i].getNameEnclosure(), " - Climate: ").concat(Enclosure.infoEnclosures[i].getClimate(), " - Area: ").concat(Enclosure.infoEnclosures[i].getAreaSize(), "."));
        }
        console.log("--------------------------------------END-------------------------------------------------");
    };
    Enclosure.infoEnclosures = [];
    Enclosure.recycleEnclosure = [];
    return Enclosure;
}());
var Animal = /** @class */ (function () {
    function Animal(_id, _name, _age, _species, _gender, _weight, _healthStatus, _enclosureId, _createAt, _updateAt) {
        this.id = "";
        this.name = "";
        this.age = 0;
        this.species = "";
        this.weight = 0;
        this.enclosureId = "";
        this.id = _id;
        this.name = _name;
        this.age = _age;
        this.species = _species;
        this.gender = _gender;
        this.weight = _weight;
        this.healthStatus = _healthStatus;
        this.enclosureId = _enclosureId;
        this.createAt = _createAt;
        this.updateAt = _updateAt;
    }
    //GET ==================================================================================================================
    Animal.prototype.getIdAnimal = function () {
        return this.id;
    };
    Animal.prototype.getNameAnimal = function () {
        return this.name;
    };
    Animal.prototype.getAgeAnimal = function () {
        return this.age;
    };
    Animal.prototype.getSpeciesAnimal = function () {
        return this.species;
    };
    Animal.prototype.getGenderAnimal = function () {
        return this.gender;
    };
    Animal.prototype.getWeightAnimal = function () {
        return this.weight;
    };
    Animal.prototype.getHealthStatus = function () {
        return this.healthStatus;
    };
    Animal.prototype.getEnclosureId = function () {
        return this.enclosureId;
    };
    Animal.prototype.getCreateAt = function () {
        return this.createAt;
    };
    Animal.prototype.getUpdateAt = function () {
        return this.updateAt;
    };
    // ADD ANIMAL=============================================================================================================
    Animal.prototype.addAnimal = function (animal) {
        console.log("============================================ADD ANIMAL=======================================================");
        var checkExistId = -1;
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            if (Animal.infoAnimals[i].getIdAnimal() === animal.getIdAnimal()) {
                checkExistId = i;
                break;
            }
        }
        if (checkExistId !== -1) {
            console.log("The animal ".concat(animal.getIdAnimal(), " was existed in the zoo => can not add."));
            return Animal.infoAnimals;
        }
        //Check foreign key id enclosre of class Enclousre same id enclosure of class Animal
        var checkForeignKey = -1;
        for (var e = 0; e < Enclosure.infoEnclosures.length; e++) {
            if (Enclosure.infoEnclosures[e].getIdEnclosure() === animal.getEnclosureId()) {
                checkForeignKey = e;
                break;
            }
        }
        if (checkForeignKey !== -1) { //////////////////////////////////////////////////////////////////////////////////////
            console.log("The enclosure of animal ".concat(animal.getEnclosureId(), " was existed in the zoo => can not add."));
            return Animal.infoAnimals;
        }
        Animal.infoAnimals.push(animal);
        console.log("Added animal has id ".concat(animal.getIdAnimal(), " was successed!"));
        return Animal.infoAnimals;
    };
    // DELETE ANIMAL ==============================================================================================================
    Animal.prototype.deleteAnimal = function (idToDel) {
        console.log("============================================DELETE ANIMAL============================================");
        var checkExistId = -1;
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            if (Animal.infoAnimals[i].getIdAnimal() === idToDel) {
                checkExistId = i;
                Animal.infoRecycleAnimals.push(Animal.infoAnimals[i]);
                Animal.infoAnimals.splice(i, 1);
                //let deleteCount = 0;
                for (var r = 0; r < FeedRecord.saveRecords.length; r++) {
                    if (FeedRecord.saveRecords[r].getIdFeedRecord() === idToDel) {
                        FeedRecord.recycleFeedRecord.push(FeedRecord.saveRecords[i]);
                        FeedRecord.saveRecords.splice(r, 1);
                        break;
                    }
                }
                console.log("Delete animal has id ".concat(idToDel, " was successed!"));
                return Animal.infoAnimals;
            }
        }
        console.log("The animal ".concat(idToDel, " was not existed in the zoo => can not delete."));
        return Animal.infoAnimals;
    };
    // SEARCH ANIMAL ========================================================================================================
    // Search for id
    Animal.prototype.searchAnimalForId = function (idToSearch) {
        console.log("============================================SEARCH ANIMAL FOR ID ============================================");
        var checkExistId = -1;
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            if (Animal.infoAnimals[i].getIdAnimal() === idToSearch) {
                checkExistId = i;
                console.log("Animal have in zoo and has index ".concat(i));
                break;
            }
        }
        console.log('The animal not found in zoo!');
        return false;
    };
    //Search for Enclosure
    Animal.prototype.displayAnimalInEnclosure = function () {
        for (var i = 0; i < Animal.AnimalsForEnclosure.length; i++) {
            console.log("Id: ".concat(Animal.AnimalsForEnclosure[i].getIdAnimal(), ", name ").concat(Animal.AnimalsForEnclosure[i].getNameAnimal()));
        }
    };
    Animal.prototype.searchAnimalForEnclosure = function (idToSearch) {
        console.log("SEARCH ANIMAL FOR ENCLOSURE ==========================================================================================");
        Animal.AnimalsForEnclosure = [];
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            if (Animal.infoAnimals[i].getEnclosureId() == idToSearch) {
                Animal.AnimalsForEnclosure.push(Animal.infoAnimals[i]);
            }
        }
        console.log("THE ANIMAL IN ENCLOSURE '".concat(idToSearch, "'"));
        this.displayAnimalInEnclosure();
        return Animal.AnimalsForEnclosure;
    };
    // SET ====================================================================================================================
    Animal.prototype.setIdAnimal = function (newId) {
        if (typeof newId != 'string' && typeof newId == undefined) {
            console.log("New id must is string and not undefined!");
            return false;
        }
        this.id = newId;
        console.log("Set id was successed!");
        return true;
    };
    Animal.prototype.setNameAnimal = function (newName) {
        if (typeof newName != 'string' && typeof newName == undefined) {
            console.log("New name must is string and not undefined!");
            return false;
        }
        this.name = newName;
        console.log("Set name was successed!");
        return true;
    };
    Animal.prototype.setAgeAnimal = function (newAge) {
        if (typeof newAge != 'number' && newAge == undefined || newAge < 0) {
            console.log("New age must is number, not undefined and larger or equal than 0!");
            return false;
        }
        this.age = newAge;
        console.log("Set age was sucessed!");
        return true;
    };
    Animal.prototype.setSpeciesAnimal = function (newSpecies) {
        if (typeof newSpecies != 'string' || newSpecies === undefined) {
            console.log("New species must is string and not undefined!");
            return false;
        }
        this.species = newSpecies;
        console.log("Set species was successed!");
        return true;
    };
    Animal.prototype.setGenderAnimal = function (newGender) {
        if (newGender !== Gender.Male && newGender !== Gender.Female || newGender === undefined) {
            console.log("New gender must is 'Male! or 'Female' and not undefinedl");
            return false;
        }
        this.gender = newGender;
        console.log("Set gender was successed!");
        return true;
    };
    Animal.prototype.setWeightAnimal = function (newWeight) {
        if (typeof newWeight != 'number' || newWeight === undefined || newWeight < 0) {
            console.log("New weight must is number and larger or equal than 0!");
            return false;
        }
        this.weight = newWeight;
        console.log("Set weight was successed!");
        return true;
    };
    Animal.prototype.setHealthStatus = function (newHealthStatus) {
        if (typeof newHealthStatus !== 'string' || newHealthStatus !== HealthStatus.Healthy && newHealthStatus !== HealthStatus.Quarantined && newHealthStatus !== HealthStatus.Sick ||
            this.healthStatus === undefined) {
            console.log("New health status must is 'Healthy', 'Sick', or 'Quarantined' and not unidefined!");
            return false;
        }
        this.healthStatus = newHealthStatus;
        console.log("Set health status was successed!");
        return true;
    };
    Animal.prototype.setEnclosureId = function (newEnclosureId) {
        if (typeof newEnclosureId != 'string' && typeof newEnclosureId == undefined) {
            console.log("New id must is string and not undefined!");
            return false;
        }
        this.enclosureId = newEnclosureId;
        console.log("Set new enclosureId was successed!");
        return true;
    };
    Animal.prototype.setCreateAt = function (newCreateAt) {
        if (typeof newCreateAt == undefined) {
            console.log("New createAt must is date and not undefined!");
            return false;
        }
        this.createAt = newCreateAt;
        console.log("Set createAt was successed!");
        return true;
    };
    Animal.prototype.setUpdateAt = function (newUpdateAt) {
        if (typeof newUpdateAt === undefined) {
            console.log("New updateAt must is date and not undefined!");
            return false;
        }
        this.updateAt = newUpdateAt;
        console.log("Set updateAt was successed!");
        return true;
    };
    // VALIDATE ==============================================================================================================
    Animal.prototype.Validate = function () {
        console.log("============================================Validate of information animal============================================");
        if (typeof this.id !== 'string' || this.id === undefined) {
            throw Error("The id must is string and not undefined!");
            //console.log("The id must is string!");
        }
        if (typeof this.name !== 'string' || this.name === undefined) {
            throw Error("The name must is string and not undefined!");
            //console.log("The name must is string!");
        }
        if (typeof this.age !== 'number' || this.age === undefined || this.age < 0) {
            throw Error("The age must is number and larger or equal than 0 and not endefined!");
            //console.log("The age must is number and larger or equal than 0!");
        }
        if (typeof this.species !== 'string' || this.species === undefined) {
            throw Error("The species must is string and not endefined!");
            //console.log("The species must is string!");
        }
        if (this.gender !== Gender.Female && this.gender !== Gender.Male || this.gender === undefined) {
            throw Error("The gender must is 'Male! or 'Femail' and not undefinedl");
            //console.log("The gender must is 'Male! or 'Femail' and not null");
        }
        if (typeof this.weight !== 'number' || this.weight === undefined || this.weight < 0) {
            throw Error("The weight must is number and larger or equal than 0!");
            //console.log("The weight must is number and larger or equal than 0!");
        }
        if (this.healthStatus !== HealthStatus.Healthy && this.healthStatus !== HealthStatus.Quarantined && this.healthStatus !== HealthStatus.Sick ||
            this.healthStatus === undefined) {
            throw Error("The health status must is 'Healthy', 'Sick', or 'Quarantined' and not unidefined!");
            //console.log("The health status must is 'Healthy', 'Sick', or 'Quarantined' and not unidefined!");
        }
        if (typeof this.enclosureId !== 'string' || this.enclosureId === undefined) {
            throw Error("The enclosureId must is string and not undefined!");
            //console.log("The id must is string!");
        }
        if (this.createAt === undefined) {
            throw Error("The createAt must is date and not undefined!");
            //console.log("The createAt must is date and not undefined!");
        }
        if (this.updateAt === undefined) {
            throw Error("The createAt must is date and not undefined!");
            //console.log("The createAt must is date and not undefined!");
        }
        console.log("Validate sucessed. No object is invalided!");
        return true;
    };
    Animal.prototype.displayFullZoo = function () {
        console.log("FULL ANIMAL IN ZOO:==================================================================================");
        for (var i = 0; i < Animal.infoAnimals.length; i++) {
            console.log("Id ".concat(Animal.infoAnimals[i].getIdAnimal(), ", Name: ").concat(Animal.infoAnimals[i].getNameAnimal(), "\n"));
        }
    };
    Animal.infoAnimals = [];
    Animal.infoRecycleAnimals = [];
    Animal.AnimalsForEnclosure = [];
    return Animal;
}());
// CLASS FOOD ===============================================================================================================
var Food = /** @class */ (function () {
    function Food(_idFood, _nameFood, _typeFood, _caloriesPerUnit) {
        this.idFood = "";
        this.nameFood = "";
        this.caloriesPerUnit = 0;
        this.idFood = _idFood;
        this.nameFood = _nameFood;
        this.typeFood = _typeFood;
        this.caloriesPerUnit = _caloriesPerUnit;
    }
    // GET ===============================================================================================================
    Food.prototype.getIdFood = function () {
        return this.idFood;
    };
    Food.prototype.getNameFood = function () {
        return this.nameFood;
    };
    Food.prototype.getTypeFood = function () {
        return this.typeFood;
    };
    Food.prototype.getCaloriesPerUnit = function () {
        return this.caloriesPerUnit;
    };
    // SET ===============================================================================================================
    Food.prototype.setIdFood = function (newIdFood) {
        if (typeof newIdFood !== 'string' || newIdFood === undefined) {
            console.log("New id Food must is string and not undefined!");
            return false;
        }
        this.idFood = newIdFood;
        console.log("Set new id food was successed!");
        return true;
    };
    Food.prototype.setNameFood = function (newNameFood) {
        if (typeof newNameFood !== 'string' || newNameFood === undefined) {
            console.log("New name of food must is string and not undefined!");
            return false;
        }
        this.nameFood = newNameFood;
        console.log("Set new name of food was successed!");
        return true;
    };
    Food.prototype.setTypeFood = function (newTypeFood) {
        if (typeof newTypeFood !== 'string' || newTypeFood !== 'Meat' && newTypeFood !== 'Plant' && newTypeFood !== 'Fish' &&
            newTypeFood != 'Insect' || newTypeFood === undefined) {
            console.log("The new type of food must is string('Meat' | 'Plant' | 'Fish' | 'Insect') and not undefined!");
            return false;
        }
        this.typeFood = newTypeFood;
        console.log("Set new type of food was successed!");
        return true;
    };
    Food.prototype.setCaloriPerUnit = function (newCaloriPerUnit) {
        if (typeof newCaloriPerUnit !== 'number' || newCaloriPerUnit === undefined) {
            console.log("New caloriPerUnit of food must is number and not undefined!");
            return false;
        }
        this.caloriesPerUnit = newCaloriPerUnit;
        console.log("Set new caloriPerUnit of food was successed!");
        return true;
    };
    // VALIDATE ===============================================================================================================
    Food.prototype.Validate = function () {
        console.log("Validate infomation of food...............");
        if (typeof this.idFood !== 'string' || this.idFood === undefined) {
            throw Error("Id Food must is string and not undefined!");
        }
        if (typeof this.nameFood !== 'string' || this.nameFood === undefined) {
            throw Error("Name of food must is string and not undefined!");
        }
        if (this.typeFood !== TypeFood.Fish && this.typeFood !== TypeFood.Insect && this.typeFood !== TypeFood.Meat &&
            this.typeFood != TypeFood.Plant || this.typeFood === undefined) {
            throw Error("Type of food must is string('Meat' | 'Plant' | 'Fish' | 'Insect') and not undefined!");
        }
        if (typeof this.caloriesPerUnit !== 'number' || this.caloriesPerUnit === undefined) {
            throw Error("CaloriPerUnit of food must is number and not undefined!");
        }
    };
    // ADD NEW FOOD ===============================================================================================================
    Food.prototype.addFood = function (food) {
        console.log("============================================Add food ============================================");
        var checkFoodExist = -1;
        for (var i = 0; i < Food.infoFoods.length; i++) {
            if (Food.infoFoods[i].getIdFood() === food.getIdFood()) {
                checkFoodExist = i;
                break;
            }
        }
        if (checkFoodExist === -1) {
            Food.infoFoods.push(food);
            console.log("The new food was added successfully in warehouse!");
            return Food.infoFoods;
        }
        console.log("The food ".concat(food.getIdFood(), " was exist in warehouse!"));
        return Food.infoFoods;
    };
    // DELETE EXIST FOOD ===============================================================================================================
    Food.prototype.deleteFood = function (idToDel) {
        console.log("Delete food=========================================================================================");
        var checkFoodExist = -1;
        for (var i = 0; i < Food.infoFoods.length; i++) {
            if (Food.infoFoods[i].getIdFood() === idToDel) {
                checkFoodExist = i;
                Food.recycleFoods.push(Food.infoFoods[i]);
                Food.infoFoods.splice(i, 1);
                console.log("The food was deleted successfully in warehouse!");
                return Food.infoFoods;
            }
        }
        if (checkFoodExist === -1) {
            console.log("The food ".concat(idToDel, " was not exist in warehouse!"));
            return Food.infoFoods;
        }
    };
    // SEARCH FOOD ===============================================================================================================
    Food.prototype.searchFood = function (idToSearch) {
        console.log("============================================ Search food============================================");
        var checkFoodExist = -1;
        for (var i = 0; i < Food.infoFoods.length; i++) {
            if (Food.infoFoods[i].getIdFood() === idToSearch) {
                checkFoodExist = i;
                break;
            }
        }
        if (checkFoodExist !== -1) {
            console.log("The food ".concat(idToSearch, " had in warehouse!"));
            return true;
        }
        console.log("The food ".concat(idToSearch, " no search have in warehouse!"));
        return false;
    };
    // DISPLAY INFORMATION OF FOOD ===============================================================================================================
    Food.prototype.displayInfoFood = function () {
        console.log("FULL INFOMATION OF FOOD:\n");
        for (var i = 0; i < Food.infoFoods.length; i++) {
            console.log("Id ".concat(Food.infoFoods[i].getIdFood(), ", name ").concat(Food.infoFoods[i].getNameFood(), " has ").concat(Food.infoFoods[i].getCaloriesPerUnit(), "\n            and ").concat(Food.infoFoods[i].getTypeFood(), " types!"));
        }
    };
    Food.infoFoods = [];
    Food.recycleFoods = [];
    return Food;
}());
// FEED RECORD ===============================================================================================================
var FeedRecord = /** @class */ (function (_super) {
    __extends(FeedRecord, _super);
    function FeedRecord(_idFeedRecord, _animalIdFeedRecord, _quantity, _feetAt, _idFood, _nameFood, _typeFood, _caloriesPerUnit) {
        var _this = _super.call(this, _idFood, _nameFood, _typeFood, _caloriesPerUnit) || this;
        _this.idFeedRecord = _idFeedRecord;
        _this.animalIdFeedRecord = _animalIdFeedRecord;
        _this.quantity = _quantity;
        _this.feedAt = _feetAt;
        return _this;
    }
    // GET ===============================================================================================================
    FeedRecord.prototype.getIdFeedRecord = function () {
        return this.idFeedRecord;
    };
    FeedRecord.prototype.getAnimalIdFeedRecord = function () {
        return this.animalIdFeedRecord;
    };
    FeedRecord.prototype.getQuantity = function () {
        return this.quantity;
    };
    FeedRecord.prototype.getFeedAt = function () {
        return this.feedAt;
    };
    // SET ===============================================================================================================
    FeedRecord.prototype.setIdFeedRecord = function (newIdFeedRecord) {
        if (typeof newIdFeedRecord !== 'string' || newIdFeedRecord === undefined) {
            console.log("New idFeedRecord must is string and not undefined!");
            return false;
        }
        this.idFeedRecord = newIdFeedRecord;
        console.log("Set new idFeedRecord was successed!");
        return true;
    };
    FeedRecord.prototype.setAnimalIdRecord = function (newAnimalIdRecord) {
        if (typeof newAnimalIdRecord !== 'string' || newAnimalIdRecord === undefined) {
            console.log("New AnimalIdRecord must is string and not undefined!");
            return false;
        }
        this.animalIdFeedRecord = newAnimalIdRecord;
        console.log("Set new idAnimalFeedRecord was successed!");
        return true;
    };
    FeedRecord.prototype.setQuantity = function (newQuantity) {
        if (typeof newQuantity !== 'number' || newQuantity === undefined || newQuantity < 0) {
            console.log("New quantity must is number, not undefined and larger or eual than 0!");
            return false;
        }
        this.quantity = newQuantity;
        console.log("Set new idQuantity was successed!");
        return true;
    };
    FeedRecord.prototype.setFeedAt = function (newFeedAt) {
        if (newFeedAt === undefined) {
            console.log("New feedAt must is date and not undefined!");
            return false;
        }
        this.feedAt = newFeedAt;
        console.log("Set new feedAt was successed!");
        return true;
    };
    // VALIATE FEED RECORD ===============================================================================================================
    //Vilidate Feed Record
    FeedRecord.prototype.ValidateTypeFeedRecord = function () {
        console.log("============================================Validate information of feed record ============================================");
        if (typeof this.idFeedRecord !== 'string' || this.idFeedRecord === undefined) {
            throw Error("IdFeedRecord must is string and not undefined!");
        }
        if (typeof this.animalIdFeedRecord !== 'string' || this.animalIdFeedRecord === undefined) {
            throw Error("AnimalIdRecord must is string and not undefined!");
        }
        //Check type of quanity combine with clories must smaller than 300
        if (typeof this.quantity !== 'number' || this.quantity === undefined || this.quantity < 0 || this.quantity > 300) {
            throw Error("Quantity must is number, not undefined, larger than 0 and smaller than 300!");
        }
        if (this.feedAt === undefined) {
            throw Error("FeedAt must is date and not undefined!");
        }
    };
    //Validate id animal in feeed record with id animal in class animal
    FeedRecord.prototype.ValidateIdAnimal = function () {
        console.log("============================================ Validate Id Animal ============================================");
        for (var i = 0; i < FeedRecord.saveRecords.length; i++) {
            for (var j = 0; j < Animal.infoAnimals.length; j++) {
                if (this.getAnimalIdFeedRecord() === Animal.infoAnimals[j].getIdAnimal()) {
                    console.log("The id animal was true (had in infoAnimals!)");
                    return true;
                }
            }
        }
        console.log("The id animal no search have (no had in infoAnimals!)");
        return false;
    };
    // CREATE FEED RECORD ===============================================================================================================
    FeedRecord.prototype.createFeedRecord = function (feedRecord) {
        console.log("============================================Create feed record====================================================");
        var checkFoodExist = -1;
        for (var i = 0; i < FeedRecord.saveRecords.length; i++) {
            if (FeedRecord.saveRecords[i].getIdFeedRecord() === feedRecord.getIdFeedRecord()) {
                checkFoodExist = i;
                break;
            }
        }
        if (checkFoodExist !== -1) {
            console.log("The feedRecord ".concat(feedRecord.getIdFeedRecord(), " was exist in warehouse!"));
            return FeedRecord.saveRecords;
        }
        var checkIdAnimalExist = -1;
        for (var j = 0; j < Animal.infoAnimals.length; j++) {
            if (Animal.infoAnimals[j].getIdAnimal() === feedRecord.getAnimalIdFeedRecord()) {
                checkIdAnimalExist = j;
                break;
            }
        }
        // Check Id Animal
        if (checkIdAnimalExist === -1) {
            console.log("The id of animal no has in infoAnimal => no create feed record!");
            return FeedRecord.saveRecords;
        }
        var checkIdFood = -1;
        for (var k = 0; k < Food.infoFoods.length; k++) {
            if (Food.infoFoods[k].getIdFood() === feedRecord.getIdFood()) {
                checkIdFood = k;
                break;
            }
        }
        if (checkIdFood === -1) {
            console.log("The id food to create record not exist");
            return FeedRecord.saveRecords;
        }
        FeedRecord.saveRecords.push(feedRecord);
        console.log("The new feedRecord was created successfully!");
        return FeedRecord.saveRecords;
    };
    FeedRecord.prototype.deleteFeedRecord = function (idToDelRecord) {
        console.log("============================================ Delete feed record ============================================");
        var checkFeedRecrodExist = -1;
        for (var i = 0; i < FeedRecord.saveRecords.length; i++) {
            if (FeedRecord.saveRecords[i].getIdFeedRecord() === idToDelRecord) {
                checkFeedRecrodExist = i;
                FeedRecord.recycleFeedRecord.push(FeedRecord.saveRecords[i]);
                FeedRecord.saveRecords.splice(i, 1);
                return FeedRecord.saveRecords;
            }
        }
        if (checkFeedRecrodExist === -1) {
            console.log("The food report ".concat(idToDelRecord, " not found to delete!"));
            return FeedRecord.saveRecords;
        }
        var checkForeignKey = -1;
        for (var j = 0; j < Animal.infoRecycleAnimals.length; j++) {
            for (var k = 0; k < FeedRecord.saveRecords.length; k++) {
                if (Animal.infoRecycleAnimals[j].getIdAnimal() === FeedRecord.saveRecords[k].getAnimalIdFeedRecord()) {
                    checkForeignKey = k;
                    FeedRecord.recycleFeedRecord.push(FeedRecord.saveRecords[k]);
                    FeedRecord.saveRecords.splice(k, 1);
                    console.log("The feedRecord ".concat(idToDelRecord, " was deleted successfully!"));
                    break;
                }
            }
        }
        return FeedRecord.saveRecords;
    };
    // SEARCH FEED RECORD ===============================================================================================================
    FeedRecord.prototype.searchFeedRecord = function (idToSearch) {
        console.log("============================================ Search feed record ============================================");
        var checkFoodExist = -1;
        for (var i = 0; i < FeedRecord.saveRecords.length; i++) {
            if (FeedRecord.saveRecords[i].getIdFeedRecord() === idToSearch) {
                checkFoodExist = i;
                break;
            }
        }
        if (checkFoodExist === -1) {
            console.log("The food ".concat(idToSearch, " was not exist in saveRecords!"));
            return false;
        }
        console.log("The feedRecord has id ".concat(idToSearch, " was haded in saveRecords!"));
        return true;
    };
    //DISPLAY FEED RECORD ===============================================================================================================
    FeedRecord.prototype.displayFeedRecord = function () {
        console.log("============================================FULL FEED RECORED ============================================\n");
        for (var i = 0; i < FeedRecord.saveRecords.length; i++) {
            console.log("Id ".concat(FeedRecord.saveRecords[i].getAnimalIdFeedRecord(), ", Animal Id: ").concat(FeedRecord.saveRecords[i].getAnimalIdFeedRecord(), ",\n         quantity ").concat(FeedRecord.saveRecords[i].getQuantity(), " was procedure on ").concat(FeedRecord.saveRecords[i].getFeedAt()));
        }
        console.log("---------------------------------------End--------------------------------------------------");
    };
    FeedRecord.saveRecords = [];
    FeedRecord.recycleFeedRecord = [];
    return FeedRecord;
}(Food));
// TEST CLASS ENCLOSURE ===================================================================================================
console.log("\n");
console.log("===================================RESULT TEST CLASS ENCLOSURE===============================================");
console.log("\n");
var enclosure1 = new Enclosure("1234abc", "Stool", "2m^2", Climate.Aquatic, 320);
enclosure1.addEnclosure(enclosure1);
//enclosure1.Validate();
//enclosure1.ValidateEnclosure();
var enclosure2 = new Enclosure("12345abc", "Wood enclosure", "4m^2", Climate.Desert, 120);
enclosure2.addEnclosure(enclosure2);
enclosure2.Validate();
enclosure2.ValidateEnclosure();
var enclosure3 = new Enclosure("1234abc", "Soil enclosure", "5m^2", Climate.Temperate, 10);
enclosure3.addEnclosure(enclosure3);
enclosure3.Validate();
enclosure3.ValidateEnclosure();
var enclosure4 = new Enclosure("125534abc", "Plant enclosure", "10m^2", Climate.Tropical, 100);
enclosure4.addEnclosure(enclosure3);
//Test validate
enclosure4.Validate();
//Test ValidateEnclosure
enclosure4.ValidateEnclosure();
//Test remove
enclosure4.removeEnclosure("1234abc");
//Test search
enclosure4.searchInfoEnclosure("1234abc"); //True
enclosure4.searchInfoEnclosure("abcdefg"); //False
//Test get
enclosure4.getIdEnclosure();
enclosure2.getNameEnclosure();
enclosure4.getClimate();
enclosure2.getAreaSize();
enclosure4.getCapacity();
//Test set
enclosure2.setIdEnclosure("1234abcd");
enclosure2.setNameEnclosure("Life enclosure");
enclosure2.setAreaSize("4m^2");
enclosure2.setClimate(Climate.Temperate);
enclosure2.setCapacity(123);
//Test display
enclosure2.displayinfoEnclosure();
// TEST CLASS ANIMAL============================================================================================================
console.log("\n");
console.log("=======================================RESULT TEST CLASS ANIMAL==============================================");
console.log("\n");
// Test constructer
var animal1 = new Animal('123ab', 'Lion', 1, "eat meat", Gender.Female, 100, HealthStatus.Healthy, "1234abc", new Date(2025, 12, 20), new Date(2026, 12, 20));
animal1.addAnimal(animal1);
animal1.displayFullZoo();
var animal2 = new Animal('123ab', 'Lion', 1, "animal eat meat", Gender.Male, 100, HealthStatus.Quarantined, "1234abc", new Date(2025, 12, 20), new Date(2026, 12, 20));
animal2.addAnimal(animal2);
animal2.displayFullZoo();
var animal3 = new Animal('121ab', 'Black Bear', 10, "animal eat meat", Gender.Female, 100, HealthStatus.Sick, "123224abc", new Date(2025, 10, 20), new Date(2026, 11, 2));
animal3.addAnimal(animal3);
animal3.deleteAnimal("121ab");
var animal4 = new Animal('1222ab', 'Black Bear', 10, "animal eat meat", Gender.Male, 100, HealthStatus.Healthy, "125534abc", new Date(2025, 10, 20), new Date(2026, 11, 2));
animal4.addAnimal(animal4);
animal4.displayFullZoo();
// Test validate
animal4.Validate();
animal2.Validate();
animal3.Validate();
// Test get
animal4.getIdAnimal();
animal2.getNameAnimal();
animal3.getAgeAnimal();
animal2.getSpeciesAnimal();
animal3.getGenderAnimal();
animal3.getWeightAnimal();
animal3.getHealthStatus();
animal3.getCreateAt();
animal4.getUpdateAt();
// Test search
animal4.searchAnimalForId("123ab");
animal4.searchAnimalForEnclosure("1234abc");
//Test set
animal4.setIdAnimal("12345ab");
animal4.setNameAnimal("Shark");
animal2.setAgeAnimal(12);
animal2.setSpeciesAnimal("animal eat human");
animal4.setGenderAnimal(Gender.Female);
animal4.setWeightAnimal(12000);
animal3.setHealthStatus(HealthStatus.Sick);
animal3.setCreateAt(new Date(2024, 12, 12));
animal4.setUpdateAt(new Date(2026, 2, 3));
animal4.displayFullZoo();
//TEST CLASS FOOD ==========================================================================================================
console.log("\n");
console.log("=====================================RESULT TEST CLASS FOOD===================================================");
console.log("\n");
var food1 = new Food("doan1123", "Pog", TypeFood.Insect, 100);
//Test addFood
food1.addFood(food1);
//Test validate
//food1.Validate();
var food2 = new Food("doan1123", "Fish", TypeFood.Fish, 140);
food2.addFood(food2);
food2.Validate();
var food3 = new Food("doan3345", "Plant", TypeFood.Meat, 110);
food3.addFood(food3);
food3.Validate();
food3.deleteFood("doan3345");
var food4 = new Food("doan7789", "Pog", TypeFood.Plant, 120);
food3.addFood(food3);
food3.Validate();
//Test search
food2.searchFood("doan123");
//Test get
food2.getIdFood();
food2.getNameFood();
food2.getTypeFood();
food2.getCaloriesPerUnit();
//Test set
food2.setIdFood("789abc");
food2.setNameFood("Cow meat");
food2.setTypeFood(TypeFood.Meat);
food2.setCaloriPerUnit(200);
//Test display
food1.displayInfoFood();
//TEST CLASS FEEDRECORD=====================================================================================================
console.log("\n");
console.log("========================================RESULT TEST CLASS FEEDRECORD=========================================");
console.log("\n");
//Test constructor
var feedRecord1 = new FeedRecord("rec1", "123ab", 50, new Date(2025, 3, 12), "doan1123", "Pog", TypeFood.Insect, 123);
feedRecord1.createFeedRecord(feedRecord1);
//feedRecord1.Validate();
//feedRecord1.ValidateTypeFeedRecord()
//feedRecord1.ValidateIdAnimal();
feedRecord1.displayFeedRecord();
var feedRecord2 = new FeedRecord("1234abcdefgh", "100ab", 123, new Date(2025, 1, 12), "doan123", "Pog", TypeFood.Fish, 123);
feedRecord2.createFeedRecord(feedRecord2);
feedRecord2.Validate();
feedRecord2.ValidateTypeFeedRecord();
feedRecord2.ValidateIdAnimal();
var feedRecord3 = new FeedRecord("3456abcdefgh", "121ab", 123, new Date(2025, 9, 12), "doan123", "Pog", TypeFood.Meat, 123);
feedRecord3.createFeedRecord(feedRecord3);
feedRecord3.Validate();
feedRecord3.ValidateTypeFeedRecord();
feedRecord3.ValidateIdAnimal();
feedRecord3.deleteFeedRecord("3456abcdefgh");
var feedRecord4 = new FeedRecord("7910abcdefgh", "123111111ab", 123, new Date(2025, 10, 12), "doan123", "Pog", TypeFood.Plant, 123);
feedRecord4.createFeedRecord(feedRecord2);
feedRecord4.Validate();
feedRecord4.ValidateTypeFeedRecord();
feedRecord4.ValidateIdAnimal();
//Test search
feedRecord3.searchFeedRecord("7910abcdefgh");
//Test get
feedRecord4.getIdFeedRecord();
feedRecord4.getAnimalIdFeedRecord();
feedRecord4.getQuantity();
feedRecord4.getFeedAt();
//Test set
feedRecord2.setIdFeedRecord("qwertyuio");
feedRecord2.setAnimalIdRecord("121ab");
feedRecord2.setQuantity(12);
feedRecord4.setFeedAt(new Date(2023, 10, 10));
//Test display
feedRecord1.displayFeedRecord();
