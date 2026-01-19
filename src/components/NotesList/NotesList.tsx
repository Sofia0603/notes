import { useState } from 'react';
import { useOutsideClick } from '../../hook/useOutsideClick';
import { useNotesStore } from '../../store/useNotesStore';
import { NoteItem } from '../NoteItem/NoteItem';
import { NotesDetailModal } from '../NoteItem/NotesDetail';

export function NotesList() {
  const notes = useNotesStore((state) => state.notes);

  const { isOpen, ref, setIsOpen } = useOutsideClick<HTMLDivElement>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2 mt-2 mx-2 relative h-screen" ref={ref}>
      {!isOpen ? (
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
                setSelectedId={setSelectedId}
              />
            ))
          )}
        </>
      ) : (
        <NotesDetailModal notes={notes} selectedId={selectedId} setIsOpen={setIsOpen} />
      )}
    </div>
  );
}
