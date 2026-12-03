// [MVC] Controller: recebe req/res, valida entradas e define respostas HTTP.
import {
  lerMensagens,
  criarMensagem,
  buscarMensagem,
  contarMensagens,
} from "../models/mensagemModel.js";

const MAX_USUARIO_CHARS = 40;
const MAX_TEXTO_CHARS = 500;

// Validação e envio (Sprint 05).
export const enviarMensagem = async (req, res) => {
  try {
    const { usuario, texto } = req.body ?? {};

    if (typeof usuario !== "string" || typeof texto !== "string") {
      return res.status(400).json({ erro: "Usuário e mensagem devem ser textos." });
    }

    const usuarioLimpo = usuario.trim();
    const textoLimpo = texto.trim();

    if (!usuarioLimpo || !textoLimpo) {
      return res.status(400).json({ erro: "Informe usuário e mensagem." });
    }

    if (
      usuarioLimpo.length > MAX_USUARIO_CHARS ||
      textoLimpo.length > MAX_TEXTO_CHARS
    ) {
      return res.status(400).json({ erro: "Nome ou mensagem muito longos." });
    }

    // Solicita ao Model a criação; o Controller cuida da resposta HTTP.
    const nova = await criarMensagem(usuarioLimpo, textoLimpo);
    return res.status(201).json(nova);
  } catch (erro) {
    console.error("Erro ao enviar mensagem:", erro);
    return res.status(500).json({ erro: "Não foi possível salvar a mensagem." });
  }
};

// Listagem (Sprint 04).
export const listarMensagens = async (req, res) => {
  try {
    const mensagens = await lerMensagens();
    return res.json(mensagens);
  } catch (erro) {
    console.error("Erro ao listar mensagens:", erro);
    return res.status(500).json({ erro: "Não foi possível ler as mensagens." });
  }
};

// Consulta por ID (Sprint 04).
export const consultarMensagem = async (req, res) => {
  try {
    const { id } = req.params;

    // Ajuste esta validação caso seu ID seja UUID ou string alfanumérica
    if (!id || !/^\d+$/.test(id)) {
      return res.status(400).json({ erro: "ID de mensagem inválido." });
    }

    const mensagem = await buscarMensagem(Number(id));
    if (!mensagem) {
      return res.status(404).json({ erro: "Mensagem não encontrada." });
    }

    return res.json(mensagem);
  } catch (erro) {
    console.error("Erro ao consultar mensagem:", erro);
    return res.status(500).json({ erro: "Falha ao consultar mensagem." });
  }
};

// Contagem (Sprint 04).
export const totalMensagens = async (req, res) => {
  try {
    const total = await contarMensagens();
    return res.json({ total });
  } catch (erro) {
    console.error("Erro ao contar mensagens:", erro);
    return res.status(500).json({ erro: "Falha na contagem." });
  }
};