import { Fragment } from "react/jsx-runtime";
import NoteTab from "../NoteTab/NoteTab";
import CreatePageContent from "../CreatePageContent/CreatePageContent";
import SidebarAllNotes from "../SidebarAllNotes/SidebarAllNotes";
import {  useAllNoteData } from "../../store";

function CreateNote() {
  const allNotesData = useAllNoteData()

  const noteitemsArray: React.JSX.Element[] = [];
  allNotesData.forEach((note, index) => {
    noteitemsArray.push(
      <Fragment key={index}>
        <NoteTab
          id={note.id}
          title={note.title}
          tags={note.tags}
          lastEdited={note.lastEdited}
        />
        {allNotesData.length - 1 !== index ? (
          <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        ) : null}
      </Fragment>,
    );
  });

  return (
    <>
      <CreatePageContent isMobile={true} />
      <div className="h-full max-lg:hidden">
        <div className="flex h-full pr-[32px]">
          <SidebarAllNotes page="new" noteitemsArray={noteitemsArray} />
          <div className="grow pr-[258px]">
            <CreatePageContent isMobile={false} />
          </div>
        </div>
      </div>
    </>
  );
}

export default CreateNote;
