const db = process.env.DB

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    console.log(pathname);

    if (pathname === "/api") {
      // If you did not use `DB` as your binding name, change it here
      const { results } = await env.DB
        .prepare("select * from Customers")
        .all()
      return Response.json(results);
    }

    return new Response(
      "Call /api/beverages to see everyone who works at Bs Beverages",
    );
  },
}

