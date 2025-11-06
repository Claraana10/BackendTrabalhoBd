import * as repo from '../repository/admRepository.js';

import { Router } from "express";
const endpoints = Router();



endpoints.post('/usuario', async (req, resp) => {
    let novoUsuario= req.body;
  
    let id = await repo.inserirUsuario(novoUsuario);
    resp.send({ novoId: id });
  })


  endpoints.get('/usuario', async (req, resp) => {
    let registros = await repo.listarUsuario();
    resp.send(registros);
  })


  endpoints.put('/usuario/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let novosDados = req.body;
  
    await repo.alterarUsuario(id, novosDados);
    resp.send();
  })
  
  
  export default endpoints;
  