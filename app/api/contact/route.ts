import { NextRequest } from "next/server";

export const runtime = "nodejs"; // o "edge" si luego no usas nodemailer/resend en node

export async function POST(req: NextRequest) {
  // Si quieres validar el body más tarde, aquí lo parseas:
  // const data = await req.json();

  return Response.json({ ok: true, message: "Contacto recibido (stub)" }, { status: 200 });
}

// Opcional: para que el preflight no moleste si luego llamas desde otro origen
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Allow": "POST, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
