// app/api/notes/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // v7.2.0 queries remain the same as previous versions!
    const [notes, totalNotes] = await Promise.all([
      prisma.note.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.note.count(),
    ]);

    const totalPages = Math.ceil(totalNotes / limit);

    return NextResponse.json({
      notes,
      pagination: {
        currentPage: page,
        totalPages,
        totalNotes,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content } = await request.json();

    if (!title || !content) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // This uses the PostgreSQL 'pg' driver adapter under the hood
    const note = await prisma.note.create({
      data: { title, content },
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}


export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: "Invalid note ID" }, { status: 400 });
    }

    const deletedNote = await prisma.note.delete({
      where: {
        id: id,
      },
    });

    return NextResponse.json(deletedNote, { status: 200 });
  } catch (error) {
    console.error("UPDATE_NOTE_ERROR:", error);

    // Handle case where ID doesn't exist in DB
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json(
      { error: "Failed to delete note" },
      { status: 500 }
    );
  }
}
