"use client"
import Header from "@/components/note/Header";
import NoteCard from "@/components/note/NoteCard";
import Pagination from "@/components/note/Pagination";
import { NoteType } from "@/lib/types";
import React, { useEffect } from "react";


export default function Home() {

  const [notes, setNotes] = React.useState<NoteType[]>([])
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [totalNotes, setTotalNotes] = React.useState<number>(0);
  const [error, setError] = React.useState<string>("")
  const [message, setMessage] = React.useState<string>("")
  const [loading, setLoading] = React.useState(true);

  const fetchNotes = async (page: number) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/notes?page=${page}&limit=10`);
      const data = await response.json();

      setNotes(data.notes);
      setCurrentPage(data.pagination.currentPage);
      setTotalPages(data.pagination.totalPages);
      setTotalNotes(data.pagination.totalNotes);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchNotes(1);
  }, []);

  const handlePageChange = (page: number) => {
    fetchNotes(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && notes.length === 0) {
    return <div className="container mx-auto p-8">Loading...</div>;
  }

  return (
    <div className="w-full h-full min-h-screen flex flex-col items-center justify-center space-y-8">
      <Header />
      <div className="w-full max-w-120 h-fit flex flex-col items-center space-y-4">

        {(notes.length === 0 ? "No notes created" : notes.map((note) => (
          <NoteCard key={note.id} {...note} />
        )))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  )
}