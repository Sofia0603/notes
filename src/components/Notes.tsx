import { useOutsideClick } from '../hook/useOutsideClick';
import { NotesList } from './NotesList/NotesList';
import { Tools } from './Tools/Tools';
import { ModalAddNote } from './elements/modals/ModalAddNote';

export function Notes() {
  const { isOpen, ref, setIsOpen } = useOutsideClick<HTMLDivElement>(false);

  return (
    <div className="relative">
      <div className="grid grid-cols-[0.5fr_2fr] h-screen mx-5">
        <div className="border-r-2 border-white/20">
          <Tools setIsOpen={setIsOpen} />
        </div>
        <div>
          <NotesList />
        </div>
      </div>

      <ModalAddNote isOpen={isOpen} setIsOpen={setIsOpen} ref={ref} />
    </div>
  );
}
