// BelleSG Protected Loader | Cloudflare Worker
// Junkie URL is stored in Environment Variable - not in this code

export default {
  async fetch(request, env) {
    const userAgent = request.headers.get("User-Agent") || "";
    const robloxHeader = request.headers.get("Roblox-Id");

    const isRoblox =
      userAgent.includes("Roblox") ||
      userAgent.includes("Delta") ||
      userAgent.includes("Synapse") ||
      userAgent.includes("ROBLOX") ||
      robloxHeader !== null;

    if (isRoblox) {
      // URL is in env variable LOADER_URL — not visible in this code
      const loaderUrl = env.LOADER_URL;

      if (!loaderUrl) {
        return new Response("Not configured.", { status: 500 });
      }

      const resp = await fetch(loaderUrl, {
        headers: { "User-Agent": "RobloxStudio/WinInet" },
      });
      const script = await resp.text();

      return new Response(script, {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>GET OUT</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      font-family: Arial, sans-serif;
      overflow: hidden;
    }
    .container { text-align: center; animation: fadeIn 1.5s ease-in; }
    .main-text {
      font-size: clamp(60px, 15vw, 120px);
      font-weight: 900;
      color: #ff0000;
      text-shadow: 0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 80px #cc0000;
      letter-spacing: 8px;
      animation: flicker 3s infinite;
    }
    .sub-text {
      font-size: clamp(12px, 3vw, 18px);
      color: #555;
      letter-spacing: 6px;
      margin-top: 16px;
      text-transform: uppercase;
    }
    .divider { width: 200px; height: 1px; background: #222; margin: 30px auto; }
    .footer { position: fixed; bottom: 20px; font-size: 11px; color: #222; letter-spacing: 2px; }
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes flicker {
      0%, 95%, 100% { opacity: 1; }
      96% { opacity: 0.4; }
      97% { opacity: 1; }
      98% { opacity: 0.2; }
      99% { opacity: 1; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="main-text">GET OUT</div>
    <div class="divider"></div>
    <div class="sub-text">You are not welcome here</div>
  </div>
  <div class="footer">© 2026 BELLE.SG</div>
</body>
</html>`;

    return new Response(html, {
      status: 403,
      headers: { "Content-Type": "text/html" },
    });
  },
};
