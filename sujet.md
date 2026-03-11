📌 SUJET : Système de gestion d’un élevage industriel de poulets
🛠 Technologies utilisées

Base de données : Microsoft SQL Server

Front-End : Angular

Back-End : Node.js

🎯 Objectif du projet

Mettre en place une application permettant de gérer un élevage industriel de poulets fonctionnant par lots, avec suivi :

des achats

de la croissance

de l’alimentation

des mortalités

des œufs

des éclosions

des ventes

de la rentabilité

1️⃣ Gestion des lots de poulets
🔹 Création d’un lot

Un lot correspond à un groupe de poulets ayant :

la même date d’entrée

la même race

le même âge

Exemple :

Le 4 mars 2026, l’éleveur achète :

500 poulets

Race : R1

Âge : 0 semaine

➡ Cela crée un lot unique.

2️⃣ Gestion des races

Chaque race possède une configuration prédéfinie :

🔹 Informations générales d’une race

Nom de la race (ex : R1 – Hollandaise)

Prix de vente unitaire (par poulet)

Prix unitaire nourriture (par gramme)

Prix de vente du poulet (par gramme)

Prix de vente d’un œuf

Temps d’incubation (en jours)

🔹 Évolution par semaine (configuration de croissance)

Chaque race possède un tableau d’évolution :

Semaine	Variation de poids	Consommation nourriture
0	150 g (poids initial)	—
1	+30 g	60 g
2	+40 g	70 g
Exemple :

Au bout de 2 semaines :

Poids = 150 + 30 + 40 = 220 g

À partir d’une certaine semaine (ex : semaine 20) :

Variation de poids = 0 g

Nourriture = 70 g
➡ Le poids devient stable → le poulet peut être vendu.

3️⃣ Suivi des lots

Le système doit permettre de consulter la situation d’un lot à une date donnée.

Informations affichées :

Numéro / Nom du lot

Nombre initial

Nombre actuel

Prix d’achat total

Total dépensé en nourriture

Nombre de morts

Poids moyen actuel

Valeur actuelle du lot (si vendu maintenant)

Nombre d’œufs produits

Valeur totale des œufs

Bénéfice estimé

4️⃣ Gestion des œufs

Les poulets commencent à pondre à partir d’un certain âge.

L’éleveur a deux choix :

✅ Vendre les œufs

✅ Attendre l’éclosion pour créer un nouveau lot

🔹 Cas 1 : Vente des œufs

Bénéfice =
Nombre d’œufs × Prix unitaire œuf

🔹 Cas 2 : Éclosion des œufs

Lorsqu’un nombre d’œufs éclot :

Le nombre d’œufs du lot diminue

Un nouveau lot est créé

Ce nouveau lot :

a une quantité égale au nombre d’éclosions

a un âge = 0 semaine

a la même race

a un prix d’achat = 0 (car issu de l’élevage)

⚠ On ajoute une interface permettant de saisir :

Lot d’origine

Nombre d’œufs éclos

Date d’éclosion

Nombre de poussins obtenus

➡ Le temps d’incubation devient facultatif si l’éleveur saisit directement la date d’éclosion.

5️⃣ Interfaces nécessaires
🔹 Interface : Insertion de mortalité (MortAkoho)

Champs :

Lot (sélection)

Nombre de morts

Date

🔹 Interface : Insertion d’œufs (Atody)

Champs :

Lot (sélection)

Nombre d’œufs

Date

Type :

Normal

Éclos

Non éclos

6️⃣ Calcul automatique du système

Le système doit automatiquement :

Calculer le poids moyen selon l’âge

Calculer la consommation totale

Calculer le coût total nourriture

Calculer la valeur de vente potentielle

Estimer le bénéfice

7️⃣ Suivi par date

L’utilisateur peut saisir une date.

Le système affiche :

Tous les lots existants à cette date

Les lots issus d’éclosion

Les lots vendus (historique)

Les œufs restants

8️⃣ Fin de croissance et vente

À partir d’une semaine donnée (ex : semaine 20) :

Le poids devient stable

La consommation devient stable

Le prix devient stable

➡ Le lot peut être vendu.

Bénéfice =
(Valeur de vente totale + Vente œufs)
− (Prix achat + Coût nourriture)

🎯 Résumé fonctionnel

Le système doit permettre :

Gestion des races

Gestion des lots

Suivi croissance automatique

Gestion mortalité

Gestion œufs

Gestion éclosion

Création automatique de nouveaux lots

Suivi financier détaillé

Consultation situation à une date donnée