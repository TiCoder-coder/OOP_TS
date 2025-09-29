"use strict";
// DINH NGHIA HAM DUNG DE TAO UPDATE FEEDRECORD --- KIEM TRA THONG TIN NEU DUNG THI MOI UPDATE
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
exports.UpdateFeedRecordDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateFeedRecordDto {
    constructor(data) {
        data = data || {};
        this.idFeedRecord = data.idFeedRecord;
        this.animalIdFeedRecord = data.animalIdFeedRecord;
        this.foodId = data.foodId;
        this.quantity = data.quantity;
        this.feedAt = data.feedAt;
    }
}
exports.UpdateFeedRecordDto = UpdateFeedRecordDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateFeedRecordDto.prototype, "idFeedRecord", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateFeedRecordDto.prototype, "animalIdFeedRecord", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateFeedRecordDto.prototype, "foodId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(300),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], UpdateFeedRecordDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Date)
], UpdateFeedRecordDto.prototype, "feedAt", void 0);
