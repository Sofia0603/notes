import { Trash } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNotesStore, type Note } from '../../store/useNotesStore';

interface Props {
  note: Note;
  index: number;
  setIsOpen: () => void;
  setSelectedId: () => void;
}

export function NoteItem({ note, index, setIsOpen, setSelectedId }: Props) {
  const removeNote = useNotesStore((state) => state.removeNote);

  const date = new Date(note.createdAt).toLocaleDateString();

  return (
    <button
      className="bg-zinc-700 rounded-xl px-4 py-2 w-full flex justify-between items-center overflow-hidden"
      onClick={() => (setIsOpen(true), setSelectedId(note.id))}
    >
      <div className="flex flex-col items-start">
        <h3>Заметка {index + 1}</h3>
        <p className="opacity-60 truncate max-w-200 mb-1">{note.title}</p>
        <div className="opacity-80 text-sm">{date}</div>
      </div>
      <Button onClick={() => removeNote(note.id)}>
        <Trash size={17} />
      </Button>
    </button>
  );
}
