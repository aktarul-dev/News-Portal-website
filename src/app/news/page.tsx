"use client"
import Link from "next/link";



const Newspage = () => {
    return (
        <section>
            <div>
                <h1 className='font-bold text-3xl pt-8'>Latest News</h1>
                <nav className="space-x-4 mb-1 mt-4">
                    <Link href='/news/sports' className=" hover:text-green-400 hover:underline">Sports</Link>
                    <Link href='/news/health' className=" hover:text-green-400 hover:underline">Health</Link>
                </nav>
                <div className='flex justify-between '>

                    {/* left side */}
                    <div className='md:w-[80%] min-h-96 bg-gray-200 flex items-center justify-center'>
                        All News
                    </div>

                    {/* right side */}
                    <div className='md:w-[20%] bg-purple-300'>
                        Find News
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Newspage