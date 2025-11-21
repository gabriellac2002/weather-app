import Image from "next/image";
import UnitsMenu from "./units-menu";

export default function Navbar() {
  return (
    <div className="w-full min-h-20 px-5 py-4 flex items-center justify-between">
      <div className="relative w-40 h-14">
        <Image src="/assets/logo.svg" alt="Logo" fill />
      </div>

      <UnitsMenu />
    </div>
  );
}
