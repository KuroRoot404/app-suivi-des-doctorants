CREATE DATABASE IF NOT EXISTS labo_suivi
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;

USE labo_suivi;
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL UNIQUE
);

INSERT IGNORE INTO roles (nom) VALUES
('DOCTORANT'),
('ENCADREUR'),
('ADMINISTRATEUR');

CREATE TABLE IF NOT EXISTS utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    filiere VARCHAR(100),
    specialite VARCHAR(100),
    telephone VARCHAR(20),
    matricule VARCHAR(50),
    photo LONGTEXT,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);
CREATE TABLE IF NOT EXISTS pointages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    type ENUM('ARRIVEE', 'DEPART') NOT NULL,
    date_pointage DATE NOT NULL,
    heure_pointage TIME NOT NULL,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    valide BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);
CREATE TABLE IF NOT EXISTS rapports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    date_rapport DATE NOT NULL,
    contenu TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);
CREATE TABLE IF NOT EXISTS todo_lists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    date_todo DATE NOT NULL,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);
CREATE TABLE IF NOT EXISTS taches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    todo_id INT NOT NULL,
    description VARCHAR(255) NOT NULL,
    terminee BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (todo_id) REFERENCES todo_lists(id)
);
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    type VARCHAR(50),
    message TEXT,
    lu BOOLEAN DEFAULT FALSE,
    date_envoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);

-- Table d'encadrement (relation encadreur-doctorant)
CREATE TABLE IF NOT EXISTS encadrements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    encadreur_id INT NOT NULL,
    doctorant_id INT NOT NULL,
    date_debut TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (encadreur_id) REFERENCES utilisateurs(id),
    FOREIGN KEY (doctorant_id) REFERENCES utilisateurs(id)
);

-- Utilisateurs de test
INSERT IGNORE INTO utilisateurs (nom, prenom, email, mot_de_passe, role_id) VALUES
('Admin', 'Test', 'admin@test.com', '$2a$10$YJKsm5rz6f5bZ9q7nZ5Z8OqN3k8q9q9q9q9q9q9q9q9q9q9q9q9q', 3),
('Coulibaly', 'Sekou', 'sekou@test.com', '$2a$10$YJKsm5rz6f5bZ9q7nZ5Z8OqN3k8q9q9q9q9q9q9q9q9q9q9q9q9q', 1),
('Kouassi', 'Jean', 'jean@test.com', '$2a$10$YJKsm5rz6f5bZ9q7nZ5Z8OqN3k8q9q9q9q9q9q9q9q9q9q9q9q9q', 1),
('Toure', 'Dr', 'toure@test.com', '$2a$10$YJKsm5rz6f5bZ9q7nZ5Z8OqN3k8q9q9q9q9q9q9q9q9q9q9q9q9q', 2),
('Kone', 'Dr', 'kone@test.com', '$2a$10$YJKsm5rz6f5bZ9q7nZ5Z8OqN3k8q9q9q9q9q9q9q9q9q9q9q9q9q', 2);
