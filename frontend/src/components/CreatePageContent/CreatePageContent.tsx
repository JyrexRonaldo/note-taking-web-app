import { useNavigate } from "react-router";
import SvgIconArrowLeft from "../../icons/IconArrowLeft";
import SvgIconTag from "../../icons/IconTag";
import SvgIconClock from "../../icons/IconClock";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { NewNoteInputType, NoteDataType } from "../../type";
import { useAllNoteDataControls } from "../../store";
import { faker } from "@faker-js/faker";

function CreatePageContent({ isMobile }: { isMobile: boolean }) {
  const { addNoteData } = useAllNoteDataControls();
  const { register, handleSubmit, setValue } = useForm<NewNoteInputType>({
    defaultValues: { title: "", content: "", tags: "" },
  });
  const navigate = useNavigate();
  const backButtonHandler = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault(); // Prevents navigating to '#'
    navigate(-1); // Goes back to the previous page
  };

  const formStyle = isMobile
    ? "flex min-h-full flex-col gap-[12px] px-[16px] py-[20px] sm:gap-[16px] sm:px-[32px] lg:hidden dark:py-[16px]"
    : "flex min-h-full flex-col gap-[12px] border-r border-r-[#E0E4EA] px-[16px] py-[20px] sm:gap-[16px] sm:px-[32px] lg:px-[24px] dark:border-r-[#232530] dark:py-[16px]";

  const onSubmit: SubmitHandler<NewNoteInputType> = async (data) => {
    const newNoteData: NoteDataType = {
      ...data,
      tags: data.tags
          .split(",")
          .map((tag) => tag.trim().charAt(0).toUpperCase() + tag.trim().slice(1)),
      id: self.crypto.randomUUID(),
      lastEdited: new Date(),
      isArchived: false,
    };
    addNoteData(newNoteData);
    navigate("/all-notes");
  };

  const handleDevButton = () => {
    const title = faker.internet.domainWord();
    const content = faker.lorem.lines(3);
    const tags = faker.word.words(4).split(" ").join(", ");

    setValue("title", `${title}`);
    setValue("content", `${content}`);
    setValue("tags", tags);
  };

  return (
    <>
      <form className={formStyle} onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-between border-b border-[#E0E4EA] pb-[12px] lg:hidden dark:border-[#232530]">
          <div>
            <button
              type="button"
              onClick={backButtonHandler}
              className="flex items-center gap-[4px]"
            >
              {/* <img className="size-[18px]" src={leftArrowIconUrl} alt="" /> */}
              <SvgIconArrowLeft className="size-[18px] fill-black dark:fill-[#CACFD8]" />
              <p className="items-center font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
                Go Back
              </p>
            </button>
          </div>
          <div className="flex gap-[16px]">
            <button
              type="button"
              className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]"
              onClick={backButtonHandler}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#335CFF]"
            >
              Save Note
            </button>
          </div>
        </div>
        <div>
          <input
            type="text"
            className="w-full font-inter text-[20px]/[120%] font-bold tracking-[-0.3px] text-[#0E121B] outline-none placeholder:text-[#0E121B] dark:text-white dark:placeholder:text-white"
            placeholder={"Enter a title..."}
            id=""
            {...register("title")}
          />
        </div>
        <div className="flex flex-col gap-[4px]">
          <div className="flex gap-[8px]">
            <div className="flex min-w-[115px] items-center gap-[6px] py-[4px]">
              <SvgIconTag className="size-[16px] stroke-[#525866] dark:stroke-[#CACFD8]" />
              <p className="items-center font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
                Tags
              </p>
            </div>
            <div className="w-full">
              <input
                type="text"
                // name=""
                className="w-full font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#0E121B] outline-none placeholder:text-[#99A0AE] dark:text-white"
                placeholder={
                  "Add tags separated by commas (e.g. Work, Planning)"
                }
                id=""
                {...register("tags")}
              />
            </div>
          </div>
          <div className="flex items-center gap-[8px]">
            <div className="flex min-w-[115px] items-center gap-[6px] py-[4px]">
              <SvgIconClock className="size-[16px] fill-[#2B303B] dark:fill-[#CACFD8]" />
              <p className="font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
                Last edited
              </p>
            </div>
            <div>
              <p className="font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#99A0AE]">
                Not yet saved
              </p>
            </div>
          </div>
        </div>
        <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        <textarea
          // name=""
          id=""
          className="grow resize-none font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#2B303B] outline-none placeholder:text-[#2B303B] dark:text-[#F3F5F8] dark:placeholder:text-[#F3F5F8]"
          placeholder={"Start typing your note here…"}
          {...register("content")}
        ></textarea>
        <hr className="hidden text-[#E0E4EA] lg:block dark:text-[#232530]" />
        <div className="hidden gap-[16px] lg:flex">
          <button
            className="rounded-[8px] bg-[#335CFF] px-[16px] py-[12px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-white hover:bg-[#2547D0] active:bg-[#335CFF]"
            type="submit"
          >
            Save Note
          </button>
          <button
            className="rounded-[8px] bg-[#F3F5F8] px-[16px] py-[12px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#525866] hover:bg-[#F5F7FA]"
            type="button"
            onClick={backButtonHandler}
          >
            Cancel
          </button>
          <button
            className="rounded-[8px] bg-[#F3F5F8] px-[16px] py-[12px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#525866] hover:bg-[#F5F7FA]"
            type="button"
            onClick={handleDevButton}
          >
            Sample Data
          </button>
        </div>
      </form>
    </>
  );
}

export default CreatePageContent;
