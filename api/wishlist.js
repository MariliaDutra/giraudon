// Lista pública de desejos: lê o banco "Quero Comprar" do Notion.
// O acesso fica na variável NOTION_TOKEN do Vercel (nunca no código).
// Só mostra itens com Status "Quero" e esconde presentes para a Débora.

const DB = '4390be15396f819bb980cfd476b5c7e2';
const ORDEM = ['🔥 Quero muito', '⭐ Quero', '💭 Seria legal', '🎁 Esperar promoção'];

const texto = (prop) => {
  if (!prop) return '';
  const arr = prop.title || prop.rich_text || [];
  return arr.map((t) => t.plain_text || '').join('').trim();
};

module.exports = async (req, res) => {
  const token = process.env.NOTION_TOKEN;
  if (!token) {
    res.status(503).json({ erro: 'Lista ainda não configurada.' });
    return;
  }
  try {
    const itens = [];
    let cursor;
    do {
      const r = await fetch(`https://api.notion.com/v1/databases/${DB}/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page_size: 100,
          start_cursor: cursor,
          filter: {
            and: [
              { property: 'Status', select: { equals: 'Quero' } },
              { property: 'Para onde', select: { does_not_equal: 'Presente para Débora' } },
            ],
          },
        }),
      });
      if (!r.ok) throw new Error('Notion ' + r.status);
      const j = await r.json();
      for (const pg of j.results || []) {
        const p = pg.properties || {};
        const foto = (p['Foto'] && p['Foto'].url) ||
          (pg.cover && (pg.cover.external ? pg.cover.external.url : pg.cover.file && pg.cover.file.url)) || '';
        itens.push({
          nome: texto(p['Item']),
          oque: texto(p['O que é']),
          preco: p['Preço'] ? p['Preço'].number : null,
          loja: texto(p['Loja']),
          link: (p['Link'] && p['Link'].url) || '',
          foto,
          prioridade: (p['Prioridade'] && p['Prioridade'].select && p['Prioridade'].select.name) || '',
          lugar: (p['Para onde'] && p['Para onde'].select && p['Para onde'].select.name) || '',
        });
      }
      cursor = j.has_more ? j.next_cursor : undefined;
    } while (cursor);

    itens.sort((a, b) => {
      const ia = ORDEM.indexOf(a.prioridade), ib = ORDEM.indexOf(b.prioridade);
      return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib);
    });
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
    res.status(200).json({ itens });
  } catch (e) {
    res.status(502).json({ erro: 'Não consegui ler a lista agora.' });
  }
};
