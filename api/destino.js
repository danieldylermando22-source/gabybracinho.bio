/* Função da Vercel: entrega os links dos botões 1 e 2 somente para o Brasil
   (cabeçalho x-vercel-ip-country, informado pela própria Vercel).
   O botão internacional não passa mais por aqui: o link está direto no index.html. */

const LINK_1 = "https://paylume.fans/l/7063e398?shk=cm5a01kz";
const LINK_2 = "https://pay.orionbot.space/p/gaby-bracynhoyy634";

module.exports = function handler(req, res) {
  const pais = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();

  res.setHeader("Cache-Control", "no-store");

  if (pais === "BR") {
    res.status(200).json({ ok: true, br: true, links: { a: LINK_1, b: LINK_2 } });
    return;
  }

  res.status(403).json({ ok: false });
};
