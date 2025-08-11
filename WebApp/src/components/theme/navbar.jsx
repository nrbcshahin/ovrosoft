import { postApi } from "@/services/Api";
import Link from "next/link";

export default async function Navbar() {

    var menus = [];

    await postApi("menu/menu-list", { parentId: 0 }).then((res) => {
        if (res.success) {
            menus = res.menus
        }
    });

    return (
        <nav className="p-4 bg-white flex justify-center shadow">
            <ul className="flex lg:space-x-5">
                {
                    menus.map((res) => (
                        <li key={res.menuId} className="text-gray-600 text-sm font-bold hover:text-blue-400">
                            <Link href={"/" + res.url} className="flex flex-row uppercase">
                                {res.name}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5 ml-1">
                                    <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </nav>
    );
}