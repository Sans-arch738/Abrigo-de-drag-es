CREATE DATABASE IF NOT EXISTS draconis;

USE draconis;

CREATE TABLE IF NOT EXISTS dragoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    porte ENUM('Pequeno', 'Médio', 'Grande') NOT NULL,
    sexo ENUM('Macho', 'Fêmea') NOT NULL,
    idadeEstimada INT NOT NULL,
    dataResgate DATE NOT NULL,
    dadosResgate TEXT NOT NULL,
    situacao ENUM(
        'Em tratamento',
        'Disponível para adoção',
        'Adotado'
    ) NOT NULL
);

CREATE TABLE IF NOT EXISTS vacinacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    idDragao INT NOT NULL,
    nomeVacina VARCHAR(100) NOT NULL,
    fabricante VARCHAR(100),
    lote VARCHAR(50),
    dataAplicacao DATE NOT NULL,
    dose VARCHAR(50) NOT NULL,
    responsavel VARCHAR(100),
    dataProximaDose DATE,
    dataValidade DATE,
    observacoes TEXT,

    FOREIGN KEY (idDragao)
        REFERENCES dragoes(id)
        ON DELETE CASCADE
);
