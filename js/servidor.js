const http = require("http");

const itens = [
  { id: 1, nome: "Galaxy A15", marca: "Samsung", categoria: "celulares", quantidade: 12, preco: 1199.90, repor: false },
  { id: 2, nome: "iPhone 13", marca: "Apple", categoria: "celulares", quantidade: 3, preco: 3899.00, repor: true },
  { id: 3, nome: "Notebook Ideapad 3", marca: "Lenovo", categoria: "notebooks", quantidade: 7, preco: 2999.00, repor: false },
  { id: 4, nome: "Fone Bluetooth Tune", marca: "JBL", categoria: "audio", quantidade: 25, preco: 199.90, repor: false },
  { id: 5, nome: "Carregador 65W USB-C", marca: "Anker", categoria: "acessorios", quantidade: 2, preco: 159.90, repor: true },
  { id: 6, nome: "Mouse sem fio M170", marca: "Logitech", categoria: "acessorios", quantidade: 18, preco: 69.90, repor: false },
  { id: 7, nome: "Caixa de som Charge 5", marca: "JBL", categoria: "audio", quantidade: 9, preco: 849.90, repor: false }
];

const TIPO_JSON = { "Content-Type": "application/json; charset=utf-8" };

const servidor = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method === "GET" && req.url === "/api/itens") {
    res.writeHead(200, TIPO_JSON);
    res.end(JSON.stringify(itens));
  } else {
    res.writeHead(404, TIPO_JSON);
    res.end(JSON.stringify({ erro: "Rota não encontrada" }));
  }
});

servidor.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000/api/itens");
});
