import * as repo from '../repository/admRepository.js';

import { Router } from "express";
const endpoints = Router();



endpoints.post('/adm', async (req, resp) => {
    let novoAdm = req.body;
  
    let id = await repo.inserirAdm(novoAdm);
    resp.send({ novoId: id });
  })


  endpoints.get('/adm', async (req, resp) => {
    let registros = await repo.listarAdm();
    resp.send(registros);
  })


  endpoints.put('/adm/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let novosDados = req.body;
  
    await repo.alterarAdm(id, novosDados);
    resp.send();
  })
  
  
  export default endpoints;
  