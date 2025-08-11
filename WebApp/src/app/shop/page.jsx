import Image from "next/image";
import Link from "next/link";


export default function Shop() {

    const menus = [{
        id: 1,
        name: 'HOME',
        url: '/'
    }, {
        id: 2,
        name: 'PRODUCTS',
        url: '/products'
    }, {
        id: 3,
        name: 'SERVICE',
        url: '/services'
    }, {
        id: 4,
        name: 'SHOP',
        url: 'shop'
    }, {
        id: 5,
        name: 'TOOLS',
        url: '/tools'
    }, {
        id: 6,
        name: 'BLOG',
        url: '/blog'
    }];


    return (
        <section className="container mx-auto my-5 rounded">
            <div>
                <div className="grid grid-cols-1 2xl:grid-cols-4 xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-3">
                    {
                        menus.map((item) => (
                            <div key={item.id} className="border rounded bg-white">
                                <Image
                                    sizes="100vw"
                                    width={0}
                                    height={0}
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                    }}
                                    src="https://tailwindui.com/img/ecommerce-images/product-page-01-related-product-01.jpg" alt="" />

                                <div className="p-2">
                                    <Link href="#">
                                        <h5 className="font-semibold text-gray-800">Noteworthy technology</h5>
                                    </Link>
                                    <p className="font-semibold text-gray-600 pt-1">500 Tk.</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    );
}