"use strict";
// DINH NGHIA CAC ENUM TRONG ZOO_MANAGEMENT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = exports.Climate = exports.TypeFood = exports.HealthStatus = exports.Gender = void 0;
// Set value for Gender --- use in class Animal
var Gender;
(function (Gender) {
    Gender["Male"] = "Male";
    Gender["Female"] = "Female";
})(Gender || (exports.Gender = Gender = {}));
;
// Set value for HealthStatus --- use in class Animal
var HealthStatus;
(function (HealthStatus) {
    HealthStatus["Healthy"] = "Healthy";
    HealthStatus["Sick"] = "Sick";
    HealthStatus["Quarantined"] = "Quarantined";
})(HealthStatus || (exports.HealthStatus = HealthStatus = {}));
;
// Set value for TypeFood --- use in class Food
var TypeFood;
(function (TypeFood) {
    TypeFood["Meat"] = "Meat";
    TypeFood["Plant"] = "Plant";
    TypeFood["Fish"] = "Fish";
    TypeFood["Insect"] = "Insect";
})(TypeFood || (exports.TypeFood = TypeFood = {}));
;
// Set value for Climate --- use in class Enclosure
var Climate;
(function (Climate) {
    Climate["Tropical"] = "Tropical";
    Climate["Desert"] = "Desert";
    Climate["Aquatic"] = "Aquatic";
    Climate["Temperate"] = "Temperate";
})(Climate || (exports.Climate = Climate = {}));
;
// Set value or Role --- use in check role
var Role;
(function (Role) {
    Role["Staff"] = "Staff";
    Role["Manager"] = "Manager";
})(Role || (exports.Role = Role = {}));
;
