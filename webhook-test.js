const http = require("http");
const sqlite3 = require("sqlite3").verbose();
const { v4: uuidv4 } = require("uuid");

const API_URL = "http://localhost:2785";
const SESSION_ID = "6806f60a-d457-48d7-86bb-d309650d83e6";
const API_KEY = "dev-admin-key";

// Conectar ao banco
const db = new sqlite3.Database("./data/openwa.sqlite");

function salvarMensagem(chatId, mensagem, waMessageId) {
  const id = uuidv4();
  const sql = `
    INSERT INTO messages (
      id, sessionId, waMessageId, chatId, "from", "to", body, 
      type, direction, status, createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `;

  const params = [
    id,
    SESSION_ID,
    waMessageId || null,
    chatId,
    chatId,
    SESSION_ID,
    mensagem,
    "text",
    "incoming",
    "received"
  ];

  db.run(sql, params, function (err) {
    if (err) {
      console.log(`❌ Erro ao salvar mensagem: ${err.message}`);
    } else {
      console.log(`💾 Mensagem salva no banco (ID: ${id})`);
    }
  });
}

function enviarResposta(chatId, mensagem) {
  const url = `${API_URL}/api/sessions/${SESSION_ID}/messages/send-text`;
  const dados = JSON.stringify({ chatId, text: mensagem });

  const options = {
    method: "POST",
    headers: {
      "X-API-Key": API_KEY,
      "Content-Type": "application/json",
      "Content-Length": dados.length
    }
  };

  const req = http.request(url, options, (res) => {
    res.on("data", () => {});
    res.on("end", () => {
      console.log(`✅ Resposta enviada para ${chatId}`);
    });
  });

  req.on("error", (err) => {
    console.log(`❌ Erro ao enviar resposta: ${err.message}`);
  });

  req.write(dados);
  req.end();
}

const server = http.createServer((req, res) => {
  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", () => {
    console.log("\n🎉 WEBHOOK RECEBIDO!");
    
    if (body) {
      try {
        const evento = JSON.parse(body);
        console.log(JSON.stringify(evento, null, 2));

        // Se foi mensagem recebida, salva e responde se for contato direto
        if (evento.event === "message.received" && evento.data) {
          const { from, body: mensagemRecebida, isGroup } = evento.data;
          console.log(`\n📨 Mensagem de ${from}: "${mensagemRecebida}"`);
          
          // Salvar no banco
          salvarMensagem(from, mensagemRecebida, evento.data.id);
          
          // Responde SÓ se for contato direto (não grupo)
          if (!isGroup) {
            const resposta = `🤖 Recebi sua mensagem: "${mensagemRecebida}"\n\nEsta é uma resposta automática!`;
            enviarResposta(from, resposta);
          } else {
            console.log(`⚠️ Não respondendo a grupo: ${from}`);
          }
        }
      } catch (err) {
        console.log("⚠️ Erro ao processar webhook:", err.message);
      }
    }
    
    res.writeHead(200);
    res.end("OK");
  });
});

server.listen(3000, () => {
  console.log("✅ Servidor escutando em http://localhost:3000");
  console.log(`📍 Session: ${SESSION_ID}`);
  console.log("🤖 Auto-resposta ATIVADA!");
  console.log("💾 Salvando mensagens no banco de dados!");
});
