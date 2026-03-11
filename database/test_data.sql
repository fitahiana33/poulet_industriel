-- =====================================================
-- Données de test — Élevage Poulet (Akoho)
-- Source : Sujet S4 Info - Borbonèze
-- =====================================================

USE ElevagePoulet;

-- ===== 1. RACE : Borbonèze =====
INSERT INTO Race (nomRace, prixVentePoulet, prixPouletParGram, prixNourritureParGram, prixOeuf, tempsIncubation)
VALUES ('Borbonèze', 500, 15, 5, 500, 30);

DECLARE @idRace INT = SCOPE_IDENTITY();

-- ===== 2. CROISSANCE (S0 à S25) =====
INSERT INTO RaceCroissance (idRace, semaine, variationPoids, nourritureGram) VALUES
(@idRace, 0,   50,  0),
(@idRace, 1,   20,  75),
(@idRace, 2,   25,  80),
(@idRace, 3,   30,  100),
(@idRace, 4,   40,  150),
(@idRace, 5,   80,  170),
(@idRace, 6,   85,  190),
(@idRace, 7,   100, 200),
(@idRace, 8,   100, 250),
(@idRace, 9,   90,  270),
(@idRace, 10,  140, 290),
(@idRace, 11,  200, 300),
(@idRace, 12,  220, 370),
(@idRace, 13,  265, 390),
(@idRace, 14,  285, 350),
(@idRace, 15,  300, 300),
(@idRace, 16,  350, 450),
(@idRace, 17,  400, 500),
(@idRace, 18,  420, 400),
(@idRace, 19,  430, 500),
(@idRace, 20,  500, 500),
(@idRace, 21,  530, 650),
(@idRace, 22,  600, 600),
(@idRace, 23,  400, 750),
(@idRace, 24,  100, 750),
(@idRace, 25,  0,   600);

-- ===== 3. LOT 1 : 500 poulets, entrée 01/01/2026 =====
INSERT INTO Lot (nomLot, idRace, dateEntree, ageInitial, quantiteInitiale, prixAchatTotal)
VALUES ('Lot 1', @idRace, '2026-01-01', 0, 500, 500);

DECLARE @idLot INT = SCOPE_IDENTITY();

-- ===== 4. MORTALITÉ : 15 morts le 01/02/2026 =====
INSERT INTO MortAkoho (idLot, dateMort, nombreMort)
VALUES (@idLot, '2026-02-01', 15);

-- ===== 5. ŒUFS : production =====
INSERT INTO Oeuf (idLot, dateProduction, nombreOeuf, typeOeuf) VALUES
(@idLot, '2026-02-02', 100, 'Normal'),
(@idLot, '2026-02-15', 150, 'Normal');

PRINT 'Données de test insérées avec succès !';
PRINT 'Race : Borbonèze (26 semaines de croissance)';
PRINT 'Lot 1 : 500 poulets, 15 morts, 250 oeufs';
