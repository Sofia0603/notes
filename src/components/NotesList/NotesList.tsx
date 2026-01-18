import { useState } from 'react';
import { useOutsideClick } from '../../hook/useOutsideClick';
import { useNotesStore } from '../../store/useNotesStore';
import { NoteItem } from '../NoteItem/NoteItem';
import { NotesDetailModal } from '../NoteItem/NotesDetail';

export function NotesList() {
  const notes = useNotesStore((state) => state.notes);
  const changeNote = useNotesStore((state) => state.changeNote);

  const { isOpen, ref, setIsOpen } = useOutsideClick<HTMLDivElement>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedNote = notes.find((note) => note.id === selectedId) ?? null;
  const [selectedNoteText, setSelectedNoteText] = useState<string>('');

  return (
    <div className="flex flex-col gap-2 mt-2 mx-2 relative h-screen" ref={ref}>
      {isOpen && selectedNote ? (
        <NotesDetailModal
          note={selectedNote}
          selectedNoteText={selectedNoteText}
          setSelectedNoteText={setSelectedNoteText}
          onSave={() => {
            changeNote(selectedNoteText, selectedId!);
            setIsOpen(false);
          }}
        />
      ) : (
        <>
          {notes.length === 0 ? (
            <p className="mt-100 ml-[40%] opacity-30">Нет заметок</p>
          ) : (
            notes.map((note, index) => (
              <NoteItem
                note={note}
                key={index}
                index={index}
                setIsOpen={setIsOpen}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
              />
            ))
          )}
        </>
      )}
    </div>
  );
}
