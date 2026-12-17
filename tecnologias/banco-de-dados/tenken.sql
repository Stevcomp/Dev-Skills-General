-- Exercício simplificado em SQLite. Execute em um banco em memória.
PRAGMA foreign_keys = ON;
CREATE TABLE alunos(id INTEGER PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE turmas(id INTEGER PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE matriculas(
  turma_id INTEGER NOT NULL REFERENCES turmas(id),
  aluno_id INTEGER NOT NULL REFERENCES alunos(id),
  PRIMARY KEY(turma_id, aluno_id)
);
INSERT INTO alunos VALUES (1,'Ana'), (2,'Leo');
INSERT INTO turmas VALUES (1,'Robótica'), (2,'Automação'), (3,'Eletrônica');
INSERT INTO matriculas VALUES (1,1), (1,2), (2,1);
CREATE VIEW totais AS
SELECT t.id, t.nome, COUNT(m.aluno_id) AS alunos
FROM turmas AS t LEFT JOIN matriculas AS m ON t.id = m.turma_id
GROUP BY t.id, t.nome;
SELECT * FROM totais ORDER BY id;
