const ALLOWED = ["getGJUsers20.php", "getGJUserInfo20.php"];

export default {
  async fetch(request) {
    const endpoint = new URL(request.url).pathname.split("/").pop();
    if (request.method !== "POST" || !ALLOWED.includes(endpoint)) {
      return new Response("Not found", { status: 404 });
    }

    const res = await fetch(`https://www.boomlings.com/database/${endpoint}`, {
      method: "POST",
      headers: { "User-Agent": "", "Content-Type": "application/x-www-form-urlencoded" },
      body: await request.text(),
    });
    return new Response(await res.text(), { status: res.status });
  },
};
