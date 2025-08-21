import { postData } from "@/helpers/api";
import Navbar from "./navbar";

export default async function Header() {

  const param = {
    parentId : 0,
  };

  const { menus } = await postData("menu/menu-list", param);

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm transition"
        role="banner">
        <Navbar menus={menus} />
      </header>
    </>
  );
}
