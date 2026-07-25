// Next.js API Route — runs on the server (not in the browser)
// Proxies the request to the FastAPI backend at localhost:8000

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("orderId");

  if (!orderId) {
    return Response.json({ error: "Missing orderId parameter" }, { status: 400 });
  }

  try {
    const backendRes = await fetch(`http://localhost:8000/track/${orderId}`);
    const data = await backendRes.json();

    return Response.json(data, { status: backendRes.status });
  } catch {
    return Response.json(
      { error: "Could not connect to FastAPI backend. Is it running on port 8000?" },
      { status: 502 }
    );
  }
}
