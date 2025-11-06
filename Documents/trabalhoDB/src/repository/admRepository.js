import { connection } from "./connection.js";

export async function listarAdm() {
  const comando = `SELECT * FROM adm`;
  let [registros] = await connection.query(comando);
  return registros;
}

export async function inserirAdm(novoAdm) {
  const comando = `
    INSERT INTO adm (nm_adm, senha_adm)
    VALUES (?, ?)
  `;
  let [info] = await connection.query(comando, [
    novoAdm.nm_adm,
    novoAdm.senha_adm
  ]);
  return info.insertId;
}

export async function alterarAdm(id, novosDados) {
  const comando = `
    UPDATE adm
       SET nm_adm = ?,
           senha_adm = ?
     WHERE id_adm = ?
  `;
  let [info] = await connection.query(comando, [
    novosDados.nm_adm,
    novosDados.senha_adm,
    id
  ]);
  return info;
}
