import SvgIconArchive from "../../icons/IconArchive";
import SvgIconDelete from "../../icons/IconDelete";
import SvgIconRestore from "../../icons/IconRestore";
import {
  useDeleteModalStatusControls,
  useArchiveModalStatusControls,
} from "../../store";

function SidebarRightMenu({
  archivedPage = false,
}: {
  archivedPage?: boolean;
}) {
  const { setDeleteModalStatus } = useDeleteModalStatusControls();
  const { setArchiveModalStatus } = useArchiveModalStatusControls();

  const handleDeleteModalStatus = () => [setDeleteModalStatus(true)];
  const handleArchive = () => [setArchiveModalStatus(true)];

  const archiveIcon = archivedPage ? (
    <SvgIconRestore className="size-[20px] fill-[#0E121B] dark:fill-white" />
  ) : (
    <SvgIconArchive className="size-[20px] fill-none stroke-[#525866] dark:stroke-white" />
  );

  return (
    <div className="flex w-[258px] shrink-0 flex-col gap-[12px] border-l border-l-[#F0F0F0] py-[20px] pr-[0px] pl-[16px] *:flex *:h-[44px] *:w-[242px] *:gap-[8px] *:rounded-[8px] *:border *:border-[#CACFD8] *:px-[16px] *:py-[12px] dark:border-l-[#232530] *:dark:border-[#525866] **:dark:text-white">
      <button
        type="button"
        onClick={handleArchive}
        className="hover:bg-[#F5F7FA] active:bg-white dark:hover:bg-[#232530] dark:active:bg-[#0F121B]"
      >
        {archiveIcon}
        <p className="font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#0E121B]">
          {archivedPage ? "Restore Note" : "Archive Note"}
        </p>
      </button>
      <button
        type="button"
        onClick={handleDeleteModalStatus}
        className="hover:bg-[#F5F7FA] active:bg-white dark:hover:bg-[#232530] dark:active:bg-[#0F121B]"
      >
        <SvgIconDelete className="size-[20px] fill-none stroke-[#525866] dark:stroke-white" />
        <p className="font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#0E121B]">
          Delete Note
        </p>
      </button>
    </div>
  );
}

export default SidebarRightMenu;
