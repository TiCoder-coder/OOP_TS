-- Tạo database
CREATE DATABASE IF NOT EXISTS zoo_management;
USE zoo_management;

-- Tắt kiểm tra foreign key để drop dễ dàng
SET FOREIGN_KEY_CHECKS = 0;

-- Drop tables
DROP TABLE IF EXISTS feed_records;
DROP TABLE IF EXISTS animals;
DROP TABLE IF EXISTS foods;
DROP TABLE IF EXISTS enclosures;
DROP TABLE IF EXISTS staffs;
DROP TABLE IF EXISTS managers;

-- Bật lại kiểm tra foreign key
SET FOREIGN_KEY_CHECKS = 1;

-- Bảng chuồng (enclosures)
CREATE TABLE enclosures (
    idEnclosure VARCHAR(100) PRIMARY KEY,
    nameEnclosure VARCHAR(100) NOT NULL,
    areaSize VARCHAR(50) NOT NULL,
    climate ENUM('Tropical', 'Desert', 'Aquatic', 'Temperate') NOT NULL,
    capacity INT NOT NULL
);

-- Bảng động vật (animals)
CREATE TABLE animals (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    species VARCHAR(100) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    weight DOUBLE NOT NULL,
    healthStatus ENUM('Healthy', 'Sick', 'Quarantined') NOT NULL,
    enclosureId VARCHAR(100) NOT NULL,
    createAt DATETIME NOT NULL,
    updateAt DATETIME NOT NULL,
    FOREIGN KEY (enclosureId) REFERENCES enclosures(idEnclosure) ON DELETE CASCADE
);

-- Bảng thức ăn (foods)
CREATE TABLE foods (
    idFood VARCHAR(100) PRIMARY KEY,
    nameFood VARCHAR(100) NOT NULL,
    typeFood ENUM('Meat', 'Plant', 'Fish', 'Insect') NOT NULL,
    caloriesPerUnit INT NOT NULL
);

-- Bảng ghi nhận cho ăn (feed_records)
CREATE TABLE feed_records (
    idFeedRecord VARCHAR(100) PRIMARY KEY,
    animalIdFeedRecord VARCHAR(100) NOT NULL,
    foodId VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    feedAt DATETIME NOT NULL,
    FOREIGN KEY (animalIdFeedRecord) REFERENCES animals(id) ON DELETE CASCADE,
    FOREIGN KEY (foodId) REFERENCES foods(idFood) ON DELETE CASCADE
);

-- Bảng nhân viên (staffs)
CREATE TABLE staffs (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Bảng quản lý (managers)
CREATE TABLE managers (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role ENUM('Manager') NOT NULL
);
