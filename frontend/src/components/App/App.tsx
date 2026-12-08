import { useEffect } from "react";
import { useTheme, useAllNoteDataControls } from "../../store";
import { Outlet, useNavigate } from "react-router";
import { useSession } from "../../auth-client";
import { getAllNotes } from "../../services";

function App() {
  const theme = useTheme();
  const { setAllNoteData } = useAllNoteDataControls();
  const navigate = useNavigate();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    const fetchAllNotesData = async () => {
      const allNotes = await getAllNotes();
      setAllNoteData(allNotes)
    };
    fetchAllNotesData();
    if (theme === "dark") {
      localStorage.setItem("theme", "dark");
    } else if (theme === "light") {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.removeItem("theme");
    }
    document.documentElement.classList.toggle(
      "dark",
      localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
    if (session === null && isPending === false) {
      navigate("/login");
    }
  }, [theme, navigate, session, isPending ,setAllNoteData]);

  // setAllNoteData(data.notes);

  return (
    <>
      <Outlet />
    </>
  );
}

export default App;
