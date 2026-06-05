export default async (request, context) => {
  const url = new URL(request.url);
  const cookies = request.headers.get("cookie") || "";
  
  // 1. Verifica se o navegador já possui o "carimbo" de acesso liberado
  const temCarimboAcesso = cookies.includes("devocional_autorizado=true");

  // 2. Verifica se a URL traz a chave secreta (ex: ?acesso=cakto ou ?acesso=kiwify)
  const chaveAcesso = url.searchParams.get("acesso");
  const chaveValida = chaveAcesso === "cakto" || chaveAcesso === "kiwify";

  // Se a pessoa já tem o carimbo, navega pelo site normalmente
  if (temCarimboAcesso) {
    return context.next();
  }

  // Se não tem o carimbo, mas veio com a chave certa no link:
  if (chaveValida) {
    // Remove a chave da URL para "limpar" a barra de endereço do aluno
    url.searchParams.delete("acesso");
    
    // Cria um redirecionamento para o link limpo
    const response = Response.redirect(url.toString(), 302);
    
    // Entrega o carimbo invisível (Cookie) que expira quando o navegador fechar
    response.headers.append(
      "Set-Cookie", 
      "devocional_autorizado=true; Path=/; SameSite=Lax; HttpOnly"
    );
    
    return response;
  }

  // Se não tem carimbo nem chave válida, bloqueia impiedosamente!
  return new Response(
    "Acesso Negado: Este produto só pode ser acessado de dentro da Área de Membros oficial.", 
    {
      status: 403,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    }
  );
};
