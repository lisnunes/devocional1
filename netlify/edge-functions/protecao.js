export default async (request, context) => {
  const url = new URL(request.url);
  const referrer = request.headers.get("referer") || "";
  
  // 1. Verifica se o link tem a chave secreta (?acesso=cakto)
  const temChaveAcesso = url.searchParams.get("acesso") === "cakto";

  // 2. Verifica se a origem veio da plataforma (caso o navegador não mude)
  const dominiosAutorizados = ["cakto", "kiwify"];
  const vindoDaPlataforma = dominiosAutorizados.some(dominio => referrer.toLowerCase().includes(dominio));

  // Se o usuário tiver a chave no link OU vier da plataforma, o acesso é liberado!
  if (temChaveAcesso || vindoDaPlataforma) {
    return context.next();
  }

  // Caso contrário, bloqueia
  return new Response(
    "Acesso Negado: Este produto só pode ser acessado de dentro da Área de Membros oficial.", 
    {
      status: 403,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    }
  );
};
