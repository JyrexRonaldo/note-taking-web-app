import { Link, useLocation } from "react-router";
import clsx from "clsx";

function MenuBarButton({
  path,
  icon,
  text,
  isFill,
}: {
  path: string;
  icon: React.JSX.Element;
  text: string;
  isFill: boolean;
}) {
  const location = useLocation();
  const selected = `/${location.pathname.split("/")[1]}` === path;

  return (
    <Link
      to={path}
      className={clsx(
        "rounded-[4px]",
        selected && "max-sm:bg-[#EBF1FF]",
        "sm:max-lg:min-h-[50px]",
        selected && "max-sm:dark:bg-[#2B303B]",
      )}
    >
      <button
        type="button"
        className={clsx(
          "rounded-[4px]",
          selected && "bg-[#EBF1FF]",
          "sm:max-lg:flex sm:max-lg:h-[50px] sm:max-lg:w-[80px] sm:max-lg:flex-col sm:max-lg:items-center sm:max-lg:gap-[4px] sm:max-lg:py-[4px]",
          selected && "dark:bg-[#2B303B]",
        )}
      >
        {isFill ? (
          <div
            className={clsx(
              !selected &&
                "*:size-[24px] *:fill-[#525866] *:dark:fill-[#99A0AE]",
              selected && "*:size-[24px] *:fill-[#335CFF] *:dark:fill-[#335CFF]",
            )}
          >
            {icon}
          </div>
        ) : (
          <div
            className={clsx(
              !selected &&
                "*:size-[24px] *:stroke-[#525866] *:dark:stroke-[#99A0AE]",
              selected && "*:size-[24px] *:stroke-[#335CFF] *:dark:stroke-[#335CFF]",
            )}
          >
            {icon}
          </div>
        )}
        <p
          className={clsx(
            "hidden font-inter text-[12px]/[120%] tracking-[-0.2px]",
            !selected && "text-[#525866]",
            selected && "text-[#335CFF]",
            "sm:max-lg:block",
            !selected && "dark:text-[#99A0AE]",
            selected && "dark:text-[#335CFF]",
          )}
        >
          {text}
        </p>
      </button>
    </Link>
  );
}

export default MenuBarButton;
