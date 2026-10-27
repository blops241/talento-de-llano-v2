import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const userCount = await prisma.user.count();

    return NextResponse.json({
      success: true,
      message: "Talento de Llano está conectado a PostgreSQL",
      users: userCount,
    });
  } catch (error) {
    console.error("ERROR REAL DE PRISMA:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Error desconocido al conectar con PostgreSQL",
      },
      {
        status: 500,
      },
    );
  }
}