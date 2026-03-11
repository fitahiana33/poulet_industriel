-- =====================================================
-- Script de réinitialisation de la base ElevagePoulet
-- Vide toutes les données en respectant les FK
-- =====================================================

USE ElevagePoulet;

-- Désactiver les contraintes FK temporairement
EXEC sp_MSforeachtable "ALTER TABLE ? NOCHECK CONSTRAINT ALL";

-- Vider toutes les tables
DELETE FROM VentePoulet;
DELETE FROM VenteOeuf;
DELETE FROM Eclosion;
DELETE FROM Oeuf;
DELETE FROM MortAkoho;
DELETE FROM Lot;
DELETE FROM RaceCroissance;
DELETE FROM Race;

-- Réinitialiser les compteurs auto-increment
DBCC CHECKIDENT ('VentePoulet', RESEED, 0);
DBCC CHECKIDENT ('VenteOeuf', RESEED, 0);
DBCC CHECKIDENT ('Eclosion', RESEED, 0);
DBCC CHECKIDENT ('Oeuf', RESEED, 0);
DBCC CHECKIDENT ('MortAkoho', RESEED, 0);
DBCC CHECKIDENT ('Lot', RESEED, 0);
DBCC CHECKIDENT ('RaceCroissance', RESEED, 0);
DBCC CHECKIDENT ('Race', RESEED, 0);

-- Réactiver les contraintes FK
EXEC sp_MSforeachtable "ALTER TABLE ? WITH CHECK CHECK CONSTRAINT ALL";

PRINT 'Base de données réinitialisée avec succès.';
