import { NotebookIcon, Trash2Icon } from 'lucide-react';
import { useNotesStore } from '../../store/useNotesStore';

interface Props {
  setIsOpen: () => void;
}

export function Tools({ setIsOpen }: Props) {

  const clearNotes = useNotesStore((state) => state.clearNotes);
  const notes = useNotesStore((state) => state.notes);


  return (
    <div className="mt-2">
      <h2 className="text-sm text-zinc-500">Инструменты</h2>
      <div className="mt-5 flex flex-col gap-3">
        <button
          className="flex items-center gap-2 text-sm font-medium transition-opacity py-1 hover:opacity-70 "
          onClick={() =>  setIsOpen(true)}
        >
          <NotebookIcon size={15} />
          <span>Новая заметка</span>
        </button>
        {notes.length > 0 && (
          <button
            className="flex items-center gap-2 text-sm font-medium transition-opacity py-1 hover:opacity-70 "
            onClick={() => clearNotes()}
          >
            <Trash2Icon size={15} />
            <span>Удалить все заметки</span>
          </button>
        )}
      </div>
    </div>
  );
}
