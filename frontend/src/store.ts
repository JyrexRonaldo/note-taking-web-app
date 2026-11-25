import { create } from "zustand";
import type { ThemeVariableType, NoteDataType } from "./type";

interface ThemeStoreType {
  theme: ThemeVariableType;
  actions: {
    setTheme: (value: ThemeVariableType) => void;
  };
}

const useThemeStore = create<ThemeStoreType>()((set) => {
  return {
    theme: (localStorage.getItem("theme") as ThemeVariableType) || "system",
    actions: {
      setTheme: (value) => {
        return set(() => {
          return { theme: value };
        });
      },
    },
  };
});

const useTheme = () => {
  return useThemeStore((state) => state.theme);
};
const useThemeControls = () => {
  return useThemeStore((state) => state.actions);
};

interface DeleteModalStoreType {
  deleteModalStatus: boolean;
  actions: {
    setDeleteModalStatus: (value: boolean) => void;
  };
}

const useDeleteModalStore = create<DeleteModalStoreType>()((set) => {
  return {
    deleteModalStatus: false,
    actions: {
      setDeleteModalStatus: (value) => {
        return set(() => {
          return { deleteModalStatus: value };
        });
      },
    },
  };
});

const useDeleteModalStatus = () => {
  return useDeleteModalStore((state) => state.deleteModalStatus);
};

const useDeleteModalStatusControls = () => {
  return useDeleteModalStore((state) => state.actions);
};

interface ArchiveModalStoreType {
  archiveModalStatus: boolean;
  actions: {
    setArchiveModalStatus: (value: boolean) => void;
  };
}

const useArchiveModalStore = create<ArchiveModalStoreType>()((set) => {
  return {
    archiveModalStatus: false,
    actions: {
      setArchiveModalStatus: (value) => {
        return set(() => {
          return { archiveModalStatus: value };
        });
      },
    },
  };
});

const useArchiveModalStatus = () => {
  return useArchiveModalStore((state) => state.archiveModalStatus);
};

const useArchiveModalStatusControls = () => {
  return useArchiveModalStore((state) => state.actions);
};

interface SearchTermStoreType {
  searchTerm: string | null;
  actions: { setSearchTerm: (value: string) => void };
}

const useSearchTermStore = create<SearchTermStoreType>()((set) => {
  return {
    searchTerm: null,
    actions: {
      setSearchTerm: (value) => {
        return set(() => ({ searchTerm: value }));
      },
    },
  };
});

const useSearchTerm = () => {
  return useSearchTermStore((state) => state.searchTerm);
};

const useSearchTermControls = () => {
  return useSearchTermStore((state) => state.actions);
};

interface DefaultNoteIdStoreType {
  currentNoteId: string | null;
  actions: { setCurrentNoteId: (value: string) => void };
}

const useDefaultNoteIdStore = create<DefaultNoteIdStoreType>()((set) => {
  return {
    currentNoteId: null,
    actions: {
      setCurrentNoteId: (value) => {
        return set(() => ({ currentNoteId: value }));
      },
    },
  };
});

const useCurrentNoteId = () => {
  return useDefaultNoteIdStore((state) => state.currentNoteId);
};

const useCurrentNoteIdControls = () => {
  return useDefaultNoteIdStore((state) => state.actions);
};

interface AllNoteStoreType {
  allNotesData: NoteDataType[];
  actions: {
    setAllNoteData: (value: NoteDataType[]) => void;
    addNoteData: (value: NoteDataType) => void;
    archiveNote: (noteId: string) => void;
    unArchiveNote: (noteId: string) => void;
    deleteNote: (noteId: string) => void;
    updateNote: (noteId: NoteDataType) => void;
  };
}

const useAllNoteDataStore = create<AllNoteStoreType>()((set) => {
  return {
    allNotesData: [],
    actions: {
      setAllNoteData: (value) => {
        return set(() => ({
          allNotesData: value,
        }));
      },
      addNoteData: (value) => {
        return set((state) => ({
          allNotesData: [...state.allNotesData, value],
        }));
      },
      archiveNote: (noteId) => {
        return set((state) => {
          let targetNote: NoteDataType | null = null;
          let newNoteList = state.allNotesData.filter((note) => {
            if (note.id === noteId) {
              targetNote = { ...note, isArchived: true };
            }
            return note.id !== noteId;
          });
          if (targetNote) {
            newNoteList = [...newNoteList, targetNote];
          }
          return { allNotesData: newNoteList };
        });
      },
      unArchiveNote: (noteId) => {
        return set((state) => {
          let targetNote: NoteDataType | null = null;
          let newNoteList = state.allNotesData.filter((note) => {
            if (note.id === noteId) {
              targetNote = { ...note, isArchived: false };
            }
            return note.id !== noteId;
          });
          if (targetNote) {
            newNoteList = [...newNoteList, targetNote];
          }
          return { allNotesData: newNoteList };
        });
      },
      deleteNote: (noteId) => {
        return set((state) => {
          const newNoteList = state.allNotesData.filter((note) => {
            return note.id !== noteId;
          });
          return { allNotesData: newNoteList };
        });
      },
      updateNote: (data) => {
        return set((state) => {
          let targetNote: NoteDataType | null = null;
          const newNoteList = state.allNotesData.filter((note) => {
            if (note.id === data.id) {
              targetNote = data;
            }
            return note.id !== data.id;
          });
          if (targetNote) {
            return { allNotesData: [...newNoteList, targetNote] };
          } else {
            return { allNotesData: newNoteList };
          }
        });
      },
    },
  };
});

const useAllNoteData = () => {
  return useAllNoteDataStore((state) => state.allNotesData);
};

const useAllNoteDataControls = () => {
  return useAllNoteDataStore((state) => state.actions);
};

export {
  useTheme,
  useThemeControls,
  useDeleteModalStatus,
  useDeleteModalStatusControls,
  useArchiveModalStatus,
  useArchiveModalStatusControls,
  useSearchTerm,
  useSearchTermControls,
  useCurrentNoteId,
  useCurrentNoteIdControls,
  useAllNoteData,
  useAllNoteDataControls,
};
