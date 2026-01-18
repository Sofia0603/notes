interface Props {
  note: Note;
  selectedNoteText: string;
  setSelectedNoteText: (text: string) => void;
  onSave: () => void;
}

export function NotesDetailModal({
  selectedNoteText,
  setSelectedNoteText,
  onSave,
}: Props) {



  return (
    <div className="absolute top-1 left-1 right-1 bottom-1 bg-zinc-800 rounded-lg p-5 ">
      <button onClick={onSave} className="p-2 bg-black">
        Сохранить
      </button>

      <textarea
        name=""
        id=""
        className="w-full h-full resize-none outline-0"
        value={selectedNoteText}
        onChange={(e) => setSelectedNoteText(e.target.value)}
      ></textarea>
    </div>
  );
}
