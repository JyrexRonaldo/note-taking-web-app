import MenuBarButton from "../MenuBarButton/MenuBarButton";
import SvgIconHome from "../../icons/IconHome";
import SvgIconSearch from "../../icons/IconSearch";
import SvgIconArchive from "../../icons/IconArchive";
import SvgIconTag from "../../icons/IconTag";
import SvgIconSettings from "../../icons/IconSettings";

function MenuBar() {
  const homeIcon = <SvgIconHome />;

  const searchIcon = <SvgIconSearch />;

  const archiveIcon = <SvgIconArchive />;

  const tagIcon = <SvgIconTag />;

  const settingsIcon = <SvgIconSettings />;

  const buttonValues = [
    { address: "/all-notes", icon: homeIcon, text: "Home", isFill: true },
    { address: "/search", icon: searchIcon, text: "Search", isFill: true },
    {
      address: "/archived-notes",
      icon: archiveIcon,
      text: "Archived",
      isFill: false,
    },
    { address: "/tags", icon: tagIcon, text: "Tags", isFill: false },
    {
      address: "/settings",
      icon: settingsIcon,
      text: "Settings",
      isFill: true,
    },
  ];

  const menuButtons = buttonValues.map((value) => (
    <MenuBarButton
      key={value.text}
      path={value.address}
      icon={value.icon}
      text={value.text}
      isFill={value.isFill}
    />
  ));

  return (
    <>
      <div className="flex w-full justify-between border-t border-t-[#E0E4EA] bg-white px-[32px] py-[12px] text-center *:flex *:h-[32px] *:w-[62.2px] *:items-center *:justify-center *:py-[4px] sm:max-lg:h-[56px] sm:max-lg:h-[74px] sm:max-lg:items-center sm:max-lg:divide-x sm:max-lg:divide-[#F3F5F8] sm:max-lg:px-[0px] sm:max-lg:*:grow dark:divide-[#232530] dark:border-t-[#232530] dark:bg-[#0E121B]">
        {menuButtons}
      </div>
    </>
  );
}

export default MenuBar;
