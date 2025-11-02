export default function Nav()
{
    return(
        <nav className='flex justify-between items-center p-[15px] mx-4'>
            <div>./Shopora</div>

            <div className="sm:hidden md:hidden lg:hidden"><img src="images/toggle.jpeg" alt="toggle" className="w-10"/></div>
            <div className='hidden sm:flex md:flex lg:flex justify-between w-[40%] border border-[#c4c4cb] px-2.5 py-[7px] rounded-xl shadow-[-1px_1px_4px_#0986e9]'>
                <input type='text' placeholder='Search items' className='outline-none focus:outline-none'/>
                <img src="images/icons/search-icon.png" alt="search icon" className='w-[30px] cursor-pointer'/>
            </div>

            <div className='hidden sm:flex md:flex lg:flex gap-3.5'>
                <div>Cart <span>0</span></div>
                <div>Returns & Orders</div>
            </div>
        </nav>
    )
}