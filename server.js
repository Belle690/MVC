// [MVC] Ponto de entrada: configura o Express e conecta as camadas.
import express from "express";
import { rotasEnvio, rotasConsulta } from "./routes/mensagemRoutes.js";
import sistemaRoutes from "./routes/sistemaRoutes.js";

const app = express();
const PORT = 3000;

// [SPRINT 05] Recebe JSON do navegador ou cliente HTTP.
app.use(express.json());
app.use(rotasEnvio);

// [SPRINT 06] A View original foi movida de public para views.
// A URL / e os endereços dos arquivos estáticos permanecem iguais.
app.use(express.static("views"));

// [SPRINT 01 e 04] Rotas originais, agora delegadas aos Controllers.
app.use(sistemaRoutes);
app.use(rotasConsulta);

// [SPRINT 01] Mantém a porta e o acesso pela rede local.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor em http://localhost:${PORT}`);
});