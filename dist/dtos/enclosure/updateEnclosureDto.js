"use strict";
// DINH NGHIA HAM DUNG DE TAO UPDATE THONG TIN ENCLOSURE --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEnclosureDto = void 0;
const enums_1 = require("../../enums/enums");
const class_validator_1 = require("class-validator");
class UpdateEnclosureDto {
    constructor(data) {
        data = data || {};
        this.idEnclosure = data.idEnclosure;
        this.nameEnclosure = data.nameEnclosure;
        this.areaSize = data.areaSize;
        this.climate = data.climate;
        this.capacity = data.capacity;
    }
}
exports.UpdateEnclosureDto = UpdateEnclosureDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateEnclosureDto.prototype, "idEnclosure", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateEnclosureDto.prototype, "nameEnclosure", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateEnclosureDto.prototype, "areaSize", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(enums_1.Climate),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateEnclosureDto.prototype, "climate", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateEnclosureDto.prototype, "capacity", void 0);
