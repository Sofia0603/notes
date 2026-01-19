import { Check, X } from 'lucide-react';
import { useState } from 'react';
import { useNotesStore } from '../../store/useNotesStore';

interface Props {
  notes: string[];
  selectedId: string;
  setIsOpen: () => void;
}

export function NotesDetailModal({ notes, selectedId, setIsOpen }: Props) {
  const selectedNote = notes.find((item) => item.id === selectedId);
  const changeNote = useNotesStore((state) => state.changeNote);

  const [value, setValue] = useState(selectedNote.title);

  const handlerChangeNote = () => {
    changeNote(value, selectedNote.id);
    setIsOpen(false);
  };

  return (
    <div className="p-5 ">
      <div className="flex items-center justify-between w-full border-b border-b-zinc-500">
        <div>Заметка</div>
        <div>
          <button
            className="p-2 transition hover:opacity-30"
            onClick={() => handlerChangeNote()}
          >
            <Check />
          </button>
          <button className="p-2 transition hover:opacity-30"
            onClick={() => setIsOpen(false)}
          >
            <X />
          </button>
        </div>
      </div>

      <textarea
        name=""
        id=""
        className="w-full h-full resize-none outline-0 mt-10"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      ></textarea>
    </div>
  );
}
