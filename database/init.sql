CREATE DATABASE ElevagePoulet;
GO

USE ElevagePoulet;
GO

-- ===========================
-- TABLE : Race
-- ===========================
CREATE TABLE Race (
    idRace INT IDENTITY(1,1) PRIMARY KEY,
    nomRace VARCHAR(100) NOT NULL,
    prixVentePoulet DECIMAL(10,2) NOT NULL,
    prixPouletParGram DECIMAL(10,2) NOT NULL,
    prixNourritureParGram DECIMAL(10,2) NOT NULL,
    prixOeuf DECIMAL(10,2) NOT NULL,
    tempsIncubation INT NULL
);

-- ===========================
-- TABLE : RaceCroissance
-- ===========================
CREATE TABLE RaceCroissance (
    idCroissance INT IDENTITY(1,1) PRIMARY KEY,
    idRace INT NOT NULL,
    semaine INT NOT NULL,
    variationPoids DECIMAL(10,2) NOT NULL,
    nourritureGram DECIMAL(10,2) NULL,
    CONSTRAINT fk_race_croissance FOREIGN KEY (idRace) REFERENCES Race(idRace)
);

-- ===========================
-- TABLE : Lot
-- ===========================
CREATE TABLE Lot (
    idLot INT IDENTITY(1,1) PRIMARY KEY,
    nomLot VARCHAR(50) NOT NULL,
    idRace INT NOT NULL,
    dateEntree DATE NOT NULL,
    ageInitial INT NOT NULL DEFAULT 0,
    quantiteInitiale INT NOT NULL,
    prixAchatTotal DECIMAL(12,2) NOT NULL DEFAULT 0,
    lotParent INT NULL,
    estVendu BIT NOT NULL DEFAULT 0,
    CONSTRAINT fk_race_lot FOREIGN KEY (idRace) REFERENCES Race(idRace),
    CONSTRAINT fk_lot_parent FOREIGN KEY (lotParent) REFERENCES Lot(idLot)
);

-- ===========================
-- TABLE : MortAkoho (Mortalité)
-- ===========================
CREATE TABLE MortAkoho (
    idMort INT IDENTITY(1,1) PRIMARY KEY,
    idLot INT NOT NULL,
    dateMort DATE NOT NULL,
    nombreMort INT NOT NULL,
    CONSTRAINT fk_mort_lot FOREIGN KEY (idLot) REFERENCES Lot(idLot)
);

-- ===========================
-- TABLE : Oeuf
-- ===========================
CREATE TABLE Oeuf (
    idOeuf INT IDENTITY(1,1) PRIMARY KEY,
    idLot INT NOT NULL,
    dateProduction DATE NOT NULL,
    nombreOeuf INT NOT NULL,
    typeOeuf VARCHAR(20) NOT NULL DEFAULT 'Normal',
    CONSTRAINT fk_oeuf_lot FOREIGN KEY (idLot) REFERENCES Lot(idLot),
    CONSTRAINT chk_type_oeuf CHECK (typeOeuf IN ('Normal', 'Eclos', 'NonEclos'))
);

-- ===========================
-- TABLE : Eclosion
-- ===========================
CREATE TABLE Eclosion (
    idEclosion INT IDENTITY(1,1) PRIMARY KEY,
    idLotOrigine INT NOT NULL,
    idLotCree INT NULL,
    dateEclosion DATE NOT NULL,
    nombreOeufUtilise INT NOT NULL,
    nombrePoussin INT NOT NULL,
    CONSTRAINT fk_lot_eclosion FOREIGN KEY (idLotOrigine) REFERENCES Lot(idLot),
    CONSTRAINT fk_lot_cree FOREIGN KEY (idLotCree) REFERENCES Lot(idLot)
);

-- ===========================
-- TABLE : VentePoulet
-- ===========================
CREATE TABLE VentePoulet (
    idVente INT IDENTITY(1,1) PRIMARY KEY,
    idLot INT NOT NULL,
    dateVente DATE NOT NULL,
    quantite INT NOT NULL,
    prixUnitaire DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_vente_lot FOREIGN KEY (idLot) REFERENCES Lot(idLot)
);

-- ===========================
-- TABLE : VenteOeuf
-- ===========================
CREATE TABLE VenteOeuf (
    idVenteOeuf INT IDENTITY(1,1) PRIMARY KEY,
    idLot INT NOT NULL,
    dateVente DATE NOT NULL,
    quantite INT NOT NULL,
    prixUnitaire DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_vente_oeuf_lot FOREIGN KEY (idLot) REFERENCES Lot(idLot)
);
