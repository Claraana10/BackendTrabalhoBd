import { connection } from "./connection.js";


export async function listarUsuario() {
  const comando = `
    SELECT * 
      FROM usuario
  `;
  let [registros] = await connection.query(comando);
  return registros;
}

export async function inserirUsuario(novoUsuario) {
    const comando = `
      INSERT INTO usuario (
        usuario, senha
      ) 
      VALUES (?,?)
    `;
  
    let [info] = await connection.query(comando, [
      novoUsuario.usuario,
      novoUsuario.senha
    ]);
  
    return info.insertId;
  }
  
  
  export async function alterarUsuario(id, novosDados) {
    const comando = `
      UPDATE usuario
         SET usuario = ?,
             senha = ?
       WHERE id = ?
    `;
  
    let [info] = await connection.query(comando, [
      novosDados.usuario,
      novosDados.senha,
      id
    ]);
  
    return info;
  }