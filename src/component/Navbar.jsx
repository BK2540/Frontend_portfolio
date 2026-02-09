import { useState } from "react";
import logo from "../assets/logo.png";
import tab from "../assets/tab.png";
import close from "../assets/close.png";

export const Navbar = ({ onSectionChange }) => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-6 left-0 w-full flex justify-center z-40 pointer-events-none">
        {/* DESKTOP */}
        <div className="hidden md:flex pointer-events-auto gap-12 px-20 py-4 bg-[#fffaf700] hover:bg-[#fffaf780] backdrop-blur-sm rounded-full">
          <img
            src={logo}
            alt="logo"
            className="w-14 h-14 cursor-pointer"
            onClick={() => onSectionChange(0)}
          />
          <MenuButton label="Home" onClick={() => onSectionChange(0)} />
          <MenuButton label="About" onClick={() => onSectionChange(1)} />
          <MenuButton label="Projects" onClick={() => onSectionChange(2)} />
          <MenuButton label="Contact" onClick={() => onSectionChange(3)} />
        </div>

        {/* MOBILE BUTTON */}
        <div className="fixed top-6 right-6 md:hidden z-50 pointer-events-auto">
          <img
            src={isOpened ? close : tab}
            alt="menu"
            className="w-[32px] h-[24px] cursor-pointer"
            onClick={() => setIsOpened((v) => !v)}
          />
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpened && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setIsOpened(false)}
          />
          <div className="absolute right-0 top-0 w-1/2 h-full px-12 bg-[#ffffff70] backdrop-blur-md flex flex-col items-center justify-center gap-8">
            <MenuButton label="Home" onClick={() => onSectionChange(0)} />
            <MenuButton label="About" onClick={() => onSectionChange(1)} />
            <MenuButton label="Projects" onClick={() => onSectionChange(2)} />
            <MenuButton label="Contact" onClick={() => onSectionChange(3)} />
          </div>
        </div>
      )}
    </>
  );
};

const MenuButton = ({ label, onClick }) => (
  <button
    onClick={onClick}
    className="body uppercase text-lg hover:bg-gradient-to-r from-blue-300 to-lime-400 hover:bg-clip-text hover:text-transparent opacity-60 hover:opacity-100"
  >
    {label}
  </button>
);
