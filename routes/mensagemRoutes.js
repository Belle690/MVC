// [MVC] Routes: associa método e URL à função do Controller.
import { Router } from "express";
import { enviarMensagem, listarMensagens, consultarMensagem, totalMensagens } from "../controllers/mensagemController.js";

export const rotasEnvio = Router();
export const rotasConsulta = Router();

// Separação para preservar a ordem original dos middlewares no server.js.
rotasEnvio.post("/mensagens", enviarMensagem);
rotasConsulta.get("/mensagens", listarMensagens);
rotasConsulta.get("/mensagens/:id", consultarMensagem);
rotasConsulta.get("/total-mensagens", totalMensagens);