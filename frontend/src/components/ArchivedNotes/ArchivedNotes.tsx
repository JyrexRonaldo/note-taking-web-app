import NoteTab from "../NoteTab/NoteTab";
// import data from "../../data";
import NewNoteButton from "../NewNoteButton/NewNoteButton";
import { Fragment } from "react/jsx-runtime";
import SidebarRightMenu from "../SidebarRightMenu/SidebarRightMenu";
import SidebarAllNotes from "../SidebarAllNotes/SidebarAllNotes";
import { useLocation } from "react-router";
import NotePage from "../NotePage/NotePage";
import { useCurrentNoteIdControls, useAllNoteData } from "../../store";
import type { SideBarNoteDataType } from "../../type";
import { useEffect } from "react";

function ArchivedNotes() {
  const allNotesData = useAllNoteData();
  const location = useLocation();
  const { setCurrentNoteId } = useCurrentNoteIdControls();
  const pathLength = location.pathname.split("/").length;
  const archivedNotes: SideBarNoteDataType[] = [];
  allNotesData.forEach((note) => {
    if (note.isArchived) {
      archivedNotes.push({
        id: note.id,
        title: note.title,
        tags: note.tags,
        lastEdited: note.lastEdited,
      });
    }
  });

  useEffect(() => {
      if (pathLength === 2 && archivedNotes.length !== 0) {
        setCurrentNoteId(archivedNotes[0].id);
      }
    }, [archivedNotes, setCurrentNoteId, pathLength]);

  const noteitemsArray: React.JSX.Element[] = [];
  archivedNotes.forEach((note, index) => {
    noteitemsArray.push(
      <Fragment key={index}>
        <NoteTab
          id={note.id}
          title={note.title}
          tags={note.tags}
          lastEdited={note.lastEdited}
        />
        {archivedNotes.length - 1 !== index ? (
          <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        ) : null}
      </Fragment>,
    );
  });

  return (
    <>
      {location.pathname.includes("note-page") && (
        <div className="grow lg:hidden">
          {archivedNotes.length !== 0 && <NotePage defaultNoteId={archivedNotes[0].id} />}
        </div>
      )}
      {!location.pathname.includes("note-page") && (
        <div className="gap-[16px] px-[16px] py-[20px] max-lg:flex max-lg:flex-col sm:max-lg:px-[32px] sm:max-lg:py-[24px] lg:hidden">
          <p className="w-full font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] dark:text-white">
            Archived Notes
          </p>
          <p className="w-full font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#2B303B] dark:text-[#E0E4EA]">
            All your archived notes are stored here. You can restore or delete
            them anytime.
          </p>
          {/* </div> */}
          <div className="flex flex-col gap-[4px]">{noteitemsArray}</div>
          {/* <NewNoteButton /> */}
          <div className="fixed right-[16px] bottom-[72px] sm:max-lg:right-[35px] sm:max-lg:bottom-[104px]">
            <NewNoteButton />
          </div>
        </div>
      )}
      <div className="h-full max-lg:hidden">
        <div className="flex h-full pr-[32px]">
          <SidebarAllNotes page="archived" noteitemsArray={noteitemsArray} />
          <div className="grow">
            {archivedNotes.length !== 0 && <NotePage defaultNoteId={archivedNotes[0].id} />}
          </div>
          <SidebarRightMenu archivedPage={true} />
        </div>
      </div>
    </>
  );
}

export default ArchivedNotes;
