export type ThemeVariableType = "light" | "dark" | "system";

export type NoteDataType = {
  id: string;
  title: string;
  tags: string[];
  content: string;
  lastEdited: string | Date;
  isArchived: boolean;
};

export type NewNoteInputType = {
  title: string;
  tags: string;
  content: string;
};

export type SideBarNoteDataType = {
  id: string;
  title: string;
  tags: string[];
  lastEdited: string | Date;
};

export type UserAuthType = {
  email: string;
  password: string;
};
