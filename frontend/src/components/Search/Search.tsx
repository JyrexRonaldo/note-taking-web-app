import NoteTab from "../NoteTab/NoteTab";
// import data from "../../data";
import NewNoteButton from "../NewNoteButton/NewNoteButton";
import { Fragment } from "react/jsx-runtime";
import SearchBar from "../SearchBar/SearchBar";
import SidebarRightMenu from "../SidebarRightMenu/SidebarRightMenu";
import SidebarAllNotes from "../SidebarAllNotes/SidebarAllNotes";
import { useLocation } from "react-router";
import NotePage from "../NotePage/NotePage";
import { useSearchTerm } from "../../store";
import { useCurrentNoteIdControls, useAllNoteData } from "../../store";
import type { SideBarNoteDataType } from "../../type";
import { useEffect } from "react";

function Search() {
  const allNotesData = useAllNoteData();
  const searchTerm = useSearchTerm();
  const location = useLocation();
  const { setCurrentNoteId } = useCurrentNoteIdControls();
  const pathLength = location.pathname.split("/").length;
  const foundNotes: SideBarNoteDataType[] = [];
  if (searchTerm) {
    allNotesData
      .filter((note) => {
        return (
          note.tags
            .map((tag) => tag.toLowerCase())
            .includes(searchTerm.toLowerCase()) ||
          note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
      })
      .forEach((note) => {
        foundNotes.push({
          id: note.id,
          title: note.title,
          tags: note.tags,
          lastEdited: note.lastEdited,
        });
      });
  }

  useEffect(() => {
    if (foundNotes.length !== 0) {
      setCurrentNoteId(foundNotes[0].id);
    }
  }, [pathLength, foundNotes, setCurrentNoteId]);

  const noteitemsArray: React.JSX.Element[] = [];
  foundNotes.forEach((note, index) => {
    noteitemsArray.push(
      <Fragment key={index}>
        <NoteTab
          id={note.id}
          title={note.title}
          tags={note.tags}
          lastEdited={note.lastEdited}
        />
        {foundNotes.length - 1 !== index ? (
          <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        ) : null}
      </Fragment>,
    );
  });

  return (
    <>
      {location.pathname.includes("/note-page") && (
        <div className="grow lg:hidden">
          {foundNotes.length !== 0 && (
            <NotePage defaultNoteId={foundNotes[0].id} />
          )}
        </div>
      )}
      {!location.pathname.includes("/note-page") && (
        <div className="flex flex-col gap-[16px] px-[16px] pt-[20px] lg:hidden">
          <div className="flex flex-col gap-[16px]">
            <p className="h-[29px] w-full font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] dark:text-white">
              Search
            </p>
            <SearchBar
              placeholderText="Search by title, content, or tags..."
              isMobileView={true}
            />
          </div>
          <div className="flex flex-col gap-[16px]">
            {searchTerm && (
              <p className="h-[18px] w-full font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#2B303B] dark:text-[#CACFD8]">
                All notes matching{" "}
                <span className="text-[#0E121B] dark:text-white">{`"${searchTerm}"`}</span>{" "}
                are displayed below.
              </p>
            )}
            <div className="flex flex-col gap-[4px]">{noteitemsArray}</div>
          </div>
          <div className="fixed right-[16px] bottom-[72px] sm:max-lg:right-[35px] sm:max-lg:bottom-[104px]">
            <NewNoteButton />
          </div>
        </div>
      )}
      <div className="h-full max-lg:hidden">
        <div className="flex h-full pr-[32px]">
          <SidebarAllNotes page="search" noteitemsArray={noteitemsArray} />
          <div className="grow">
            {foundNotes.length !== 0 && (
              <NotePage defaultNoteId={foundNotes[0].id} />
            )}
          </div>
          <SidebarRightMenu />
        </div>
      </div>
    </>
  );
}

export default Search;
