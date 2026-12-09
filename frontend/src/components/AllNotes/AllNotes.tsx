import NoteTab from "../NoteTab/NoteTab";
import NewNoteButton from "../NewNoteButton/NewNoteButton";
import { Fragment } from "react/jsx-runtime";
import SidebarRightMenu from "../SidebarRightMenu/SidebarRightMenu";
import SidebarAllNotes from "../SidebarAllNotes/SidebarAllNotes";
import { useLocation } from "react-router";
import NotePage from "../NotePage/NotePage";
import { useCurrentNoteIdControls, useAllNoteData } from "../../store";
import { useEffect } from "react";
import type { SideBarNoteDataType } from "../../type";

function AllNotes() {
  const allNotesData = useAllNoteData();
  const location = useLocation();
  const { setCurrentNoteId } = useCurrentNoteIdControls();
  const pathLength = location.pathname.split("/").length;
  const noteitemsArray: React.JSX.Element[] = [];

  const allNotes: SideBarNoteDataType[] = [];
  if (allNotesData) {
    allNotesData.forEach((note) => {
      if (!note.isArchived) {
        allNotes.push({
          id: note.id,
          title: note.title,
          tags: note.tags,
          lastEdited: note.lastEdited,
        });
      }
    });
  }

  useEffect(() => {
    if (allNotes.length !== 0) {
      setCurrentNoteId(allNotes[0].id);
    }
  }, [allNotes, setCurrentNoteId, pathLength]);

  allNotes.forEach((note, index) => {
    noteitemsArray.push(
      <Fragment key={index}>
        <NoteTab
          id={note.id}
          title={note.title}
          tags={note.tags}
          lastEdited={note.lastEdited}
        />
        {allNotes.length - 1 !== index ? (
          <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        ) : null}
      </Fragment>,
    );
  });

  return (
    <>
      {location.pathname.includes("/all-notes/note-page") && (
        <div className="grow lg:hidden">
          {allNotes.length !== 0 && <NotePage defaultNoteId={allNotes[0].id} />}
        </div>
      )}
      {!location.pathname.includes("/all-notes/note-page") && (
        <div className="gap-[16px] px-[16px] py-[20px] max-lg:flex max-lg:flex-col sm:max-lg:px-[32px] sm:max-lg:py-[24px] lg:hidden">
          <p className="h-[29px] font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] dark:text-white">
            All Notes
          </p>
          <div className="flex flex-col gap-[4px]">{noteitemsArray}</div>
          <div className="fixed right-[16px] bottom-[72px] sm:max-lg:right-[35px] sm:max-lg:bottom-[104px]">
            <NewNoteButton />
          </div>
        </div>
      )}
      <div className="h-full max-lg:hidden">
        <div className="flex h-full pr-[32px]">
          <SidebarAllNotes noteitemsArray={noteitemsArray} />
          <div className="grow">
            {allNotes.length !== 0 && (
              <NotePage defaultNoteId={allNotes[0].id} />
            )}
          </div>
          <SidebarRightMenu />
        </div>
      </div>
    </>
  );
}

export default AllNotes;
