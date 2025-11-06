import { connection } from "./connection.js";

export async function consultarCredenciais(usuario, senha) {
  const comando = `
    SELECT id_login, usuario, senha
      FROM login
     WHERE usuario = ?
       AND senha = MD5(?)
  `;
  const [registros] = await connection.query(comando, [usuario, senha]);
  return registros[0];
}

export async function criarConta(novoLogin) {
  const comando = `
    INSERT INTO login (usuario, senha)
    VALUES (?, MD5(?));
  `;
  const [info] = await connection.query(comando, [
    novoLogin.usuario,
    novoLogin.senha
  ]);
  return info.insertId;
}
