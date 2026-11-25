import {
  useDeleteModalStatusControls,
  useCurrentNoteId,
  useAllNoteDataControls,
} from "../../store";
import SvgIconDelete from "../../icons/IconDelete";
import { useNavigate } from "react-router";

function DeleteModal() {
  const navigate = useNavigate();
  const currentNoteId = useCurrentNoteId();
  const { setDeleteModalStatus } = useDeleteModalStatusControls();
  const { deleteNote } = useAllNoteDataControls();

  const handleDeleteModalStatus = (
    e:
      | React.MouseEvent<HTMLDivElement, MouseEvent>
      | React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    if (e.target === e.currentTarget) {
      setDeleteModalStatus(false);
    }
  };

  const handleDeleteButton = () => {
    if (currentNoteId) {
      deleteNote(currentNoteId);
    }
    setDeleteModalStatus(false);
    navigate(-1)
  };

  const handleDesktopDeleteButton = () => {
    if (currentNoteId) {
      deleteNote(currentNoteId);
    }
    setDeleteModalStatus(false);
  };

  return (
    <div
      onClick={handleDeleteModalStatus}
      className="fixed z-2 flex h-screen w-full items-center justify-center bg-[#0E121B]/50 px-[16px]"
    >
      <div className="max-w-[440px] rounded-[12px] border border-[#E0E4EA] bg-white dark:border-[#525866] dark:bg-[#2B303B]">
        <div className="flex items-start gap-[16px] p-[20px]">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] bg-[#F3F5F8] dark:bg-[#525866]">
            {/* <img src={deleteIconUrl} alt="" className="w-[24px] w-[25px]" /> */}
            <SvgIconDelete className="h-[25px] w-[24px] stroke-[#0E121B] dark:stroke-white" />
          </div>
          <div className="flex flex-col gap-[6px]">
            <p className="font-inter text-[16px]/[120%] font-semibold tracking-[-0.3px] text-[#0E121B] dark:text-white">
              Delete Note
            </p>
            <p className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#2B303B] dark:text-[#E0E4EA]">
              Are you sure you want to permanently delete this note? This action
              cannot be undone.
            </p>
          </div>
        </div>
        <hr className="text-[#E0E4EA] dark:text-[#525866]" />
        <div className="flex justify-end gap-[16px] px-[20px] py-[16px]">
          <button
            className="rounded-[8px] bg-[#F3F5F8] px-[16px] py-[12px] text-[#525866] dark:bg-[#717784] dark:text-[#E0E4EA]"
            type="button"
            onClick={handleDeleteModalStatus}
          >
            Cancel
          </button>
          <button
            className="rounded-[8px] bg-[#FB3748] px-[16px] py-[12px] text-white lg:hidden"
            type="button"
            onClick={handleDeleteButton}
          >
            Delete Note
          </button>
          <button
            className="rounded-[8px] bg-[#FB3748] px-[16px] py-[12px] text-white max-lg:hidden"
            type="button"
            onClick={handleDesktopDeleteButton}
          >
            Delete Note
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
