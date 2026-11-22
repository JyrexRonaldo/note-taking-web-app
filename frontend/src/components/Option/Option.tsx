import type { ThemeVariableType } from "../../type";

function Option({
  title,
  description,
  icon,
  value,
  isChecked,
  optionSelectHandler,
}: {
  title: string;
  description: string;
  icon: React.JSX.Element;
  isChecked: boolean;
  value: ThemeVariableType;
  optionSelectHandler: (value: ThemeVariableType) => void;
}) {
  return (
    <>
      <label htmlFor={value}>
        <div className="flex items-center gap-[16px] rounded-[12px] border border-[#E0E4EA] dark:active:bg-[#0F121B] active:bg-white p-[16px] hover:bg-[#F5F7FA] dark:border-[#2B303B] dark:hover:bg-[#232530]">
          <div className="rounded-[12px] border border-[#E0E4EA] p-[8px] dark:border-[#2B303B]">
            {icon}
          </div>
          <div className="flex flex-col gap-[6px]">
            <p className="font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#0E121B] dark:text-[#FFFFFF]">
              {title}
            </p>
            <p className="font-inter text-[12px]/[120%] tracking-[-0.2px] text-[#2B303B] dark:text-[#CACFD8]">
              {description}
            </p>
          </div>
          <div className="ml-auto">
            <input
              onChange={() => {
                optionSelectHandler(value);
              }}
              type="checkbox"
              name="theme"
              value={value}
              id={value}
              className="relative h-[16px] w-[16px] appearance-none rounded-[50%] border border-[#E0E4EA] align-[-2px] checked:border-[4px] checked:border-[#335CFF]"
              checked={isChecked}
            />
          </div>
        </div>
      </label>
    </>
  );
}

export default Option;
