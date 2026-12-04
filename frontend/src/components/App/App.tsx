import { useEffect } from "react";
import { useTheme, useAllNoteDataControls } from "../../store";
import { Outlet, useNavigate } from "react-router";
import data from "../../data";
import { useSession } from "../../auth-client";

function App() {
  const theme = useTheme();
  const { setAllNoteData } = useAllNoteDataControls();
  const navigate = useNavigate();
  const { data: session } = useSession();
  

  useEffect(() => {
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
    if (session === null) {
      navigate("/login");
    }
  }, [theme, navigate, session]);

  setAllNoteData(data.notes);

  return (
    <>
      <Outlet />
    </>
  );
}

export default App;
