import { X } from 'lucide-react';
import { useState, type RefObject } from 'react';
import { Button } from '../../ui/Button';
import { useNotesStore } from '../../../store/useNotesStore';

interface Props {
  isOpen: boolean;
  setIsOpen: () => void;
  ref: RefObject;
}

export function ModalAddNote({ isOpen, setIsOpen, ref }: Props) {
  const addNote = useNotesStore((state) => state.addNote);
  const [text, setText] = useState('');

  const handleAddNote = () => {
    if (!text.trim()) return;

    addNote(text);
    setText('');
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-neutral-500 rounded-lg p-5 w-100 flex flex-col"
          ref={ref}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="text-lg text-left ">Добавление новое заметки</div>
            <button
              className="transition-opacity hover:opacity-70"
              onClick={() => setIsOpen(false)}
            >
              <X size={25} />
            </button>
          </div>
          <textarea
            name="textarea"
            className="border border-neutral-600 rounded-lg w-full p-2 resize-none mb-2"
            placeholder="Введите текст..."
            onChange={(e) => setText(e.target.value)}
            rows={5}
          />

          <Button onClick={handleAddNote} disabled={!text.trim()}>
            Добавить
          </Button>
        </div>
      )}
    </>
  );
}
