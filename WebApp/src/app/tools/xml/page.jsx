
import { postApi } from "@/services/Api";
import Link from "next/link";


export default async function Xml() {


    var menus = [];

    var param = { url: 'xml' };

    const data = await postApi("menu/menu-list", param);
    if (data.success) {
        menus = data.menus
    }


    return (
        <div>
            <section className="container mx-auto px-20 py-10">
                <div className="h-56 grid grid-cols-3 gap-4 content-center">
                    {
                        menus.map((r) => (
                            <Link key={r.menuId} href={"/tools/xml/" + r.url} >
                                <div className="border py-10 text-center bg-white rounded-md">{r.name}</div>
                            </Link>
                        ))
                    }
                </div>
            </section >
        </div >
    );
}