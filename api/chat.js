import { GoogleGenerativeAI } from '@google/generative-ai';

export default async function handler(request, response) {
  // Configurações
  const apiKey = process.env.GOOGLE_API_KEY; // Pega a chave da variável de ambiente
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-pro"});

  // Pega os dados enviados pelo seu site
  const { pergunta, promptPersonalidade } = request.body;

  if(!pergunta) {
      return response.status(400).json({ error: "Nenhuma pergunta foi enviada." });
  }

  // Define o prompt final para a IA
  const promptFinal = promptPersonalidade + "\n\n" + pergunta;

  try {
    const result = await model.generateContent(promptFinal);
    const texto = result.response.text();

    // Envia a resposta de volta para o seu site
    response.status(200).json({ texto: texto });
  } catch (error) {
    console.error('Erro ao chamar a API do Gemini:', error);
    response.status(500).json({ error: 'Ocorreu um erro interno. Verifique a chave da API.' });
  }
}
