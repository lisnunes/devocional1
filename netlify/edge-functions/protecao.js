export default async (request, context) => {
  const referrer = request.headers.get("referer") || "";

  // Defina aqui o domínio da sua área de membros (ex: kiwify.com.br ou hotmart.com)
  const dominioAutorizado = "aluno.cakto.com.br";

  // Se o site não vier do domínio autorizado, bloqueamos
  if (!referrer.includes(dominioAutorizado)) {
    return new Response(
      "Acesso Negado: Este produto só pode ser acessado via Área de Membros oficial.",
      {
        status: 403,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      },
    );
  }

  // Se estiver tudo ok, ele segue para o site normalmente
  return context.next();
};
