# 🐔 Système de Gestion d'Élevage de Poulets (Prog Akoho)

Ce projet est une application web complète permettant de gérer un élevage industriel de poulets par lots. Il permet de suivre l'évolution des poulets, leur consommation, la production d'œufs, la mortalité, ainsi que la rentabilité financière de chaque lot.

## 🛠 Technologies Utilisées

- **Front-End** : Angular 16
- **Back-End** : Node.js avec Express
- **Base de Données** : Microsoft SQL Server
- **Communication** : API REST

## 🚀 Fonctionnalités Principales

### 1. Gestion des Races
Chaque race de poulet possède des caractéristiques propres qui influencent les calculs de croissance et de rentabilité :
- **Configuration des prix** : Prix de vente unitaire, prix au gramme, prix de la nourriture, et prix des œufs.
- **Croissance Hebdomadaire** : Paramétrage de la variation de poids et de la consommation de nourriture par semaine d'âge.
- **Incubation** : Définition du temps d'incubation pour les éclosions.

### 2. Gestion des Lots
L'élevage est organisé par lots (groupes de poulets de même race entrés à la même date) :
- **Achat de lots** : Enregistrement de nouveaux lots avec quantité initiale, âge et prix d'achat.
- **Lots par éclosion** : Création automatique de nouveaux lots suite à une éclosion d'œufs.
- **Suivi dynamique** : Visualisation de l'état actuel de chaque lot.

### 3. Opérations Quotidiennes
Le système permet d'enregistrer les événements marquants de la vie de l'élevage :
- **Production d'œufs** : Saisie quotidienne des œufs pondus par lot.
- **Mortalité** : Enregistrement des décès pour ajuster l'inventaire et les coûts de nourriture.
- **Ventes** : Gestion des ventes de poulets (en quantité et en valeur).
- **Éclosions** : Transformation d'œufs produits en nouveaux lots de poussins.

### 4. Rapports et Analyse (Situation des Lots)
C'est le cœur analytique de l'application. Pour n'importe quelle date donnée, le système calcule :
- **Âge actuel** du lot en semaines.
- **Quantité restante** (Initial - Morts - Vendus).
- **Poids moyen** théorique basé sur la race et l'âge.
- **Consommation totale de nourriture** (cumulée pour les survivants et les poulets passés).
- **Valeur marchande** actuelle du lot (basée sur le poids ou l'unité).
- **Bénéfice net estimé** : `(Valeur Vente + Valeur Œufs) - (Coût Achat + Coût Nourriture)`.
