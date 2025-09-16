import Container from './Container'
import { MdOutlineEmail, MdOutlinePhoneInTalk } from 'react-icons/md'
import { IoIosArrowDown, IoIosSearch } from 'react-icons/io'
import { GiSelfLove } from 'react-icons/gi'
import { LuShoppingCart } from 'react-icons/lu'
import { GrUserManager } from 'react-icons/gr'


import logo from '../assets/Hekto.png'
const Header = () => {
    return (
        <>
            <div className="bg-[#7E33E0] py-2">

                <Container>
                    <div className='flex '>
                        <div className="w-3/12 flex gap-3 font-JSS text-[#F1F1F1]">
                            <div className="flex items-center gap-3 text-[16px]">
                                <MdOutlineEmail />
                                <p>mhhasanul@gmail.com</p>
                            </div>
                            <div className="flex items-center gap-2 font-JSS">
                                <MdOutlinePhoneInTalk />
                                <p>(12345)67890</p>
                            </div>
                        </div>
                        <div className="w-5/12"></div>
                        <div className="w-4/12 ">
                            <div className="flex gap-5 items-center justify-end">
                                <div className="flex items-center text-[#F1F1F1] font-JSS text-[14px]">
                                    <p>English</p>
                                    <IoIosArrowDown />
                                </div>
                                <div className="flex items-center text-[#F1F1F1] font-JSS text-[14px]">
                                    <p>USD</p>
                                    <IoIosArrowDown />
                                </div>
                                <div className="flex items-center gap-2 text-[#F1F1F1] font-JSS text-[14px]">
                                    <p>Login</p>
                                    <GrUserManager />
                                </div>
                                <div className="flex items-center gap-2 text-[#F1F1F1] font-JSS text-[14px]">
                                    <p>Wishlist</p>
                                    <GiSelfLove />
                                </div>
                                <div className=" text-[#F1F1F1] font-JSS text-[16px]">
                                    <LuShoppingCart />
                                </div>
                            </div>
                        </div>

                        {/* <div className="">ww ww</div> */}

                    </div>
                </Container>
            </div>
            <div className="py-2">
                <Container>
                    <div className="flex items-center">
                        <div className="w-2/12">
                        <img src={logo} alt="" />
                        </div>
                        <div className="w-5/12">
                        <ul className='flex items-center gap-3'>
                            <li className='flex items-center gap-1 text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300 '>Home <IoIosArrowDown/>  </li>
                            <li className='text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300'>Pages</li>
                            <li className='text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300'>Products</li>
                            <li className='text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300'>Blog </li>
                            <li className='text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300'>Shop</li>
                            <li className='text-[14px] font-Lato text-[#0D0E43] hover:text-[#FB2E86] duration-300'>Contact</li>
                        </ul>
                        </div>
                        <div className="w-1/12"></div>
                        <div className="w-4/12 text-end relative">
                            <div className=" ">
                                <input className='w-[290px] pl-[10px] pr-[37px] py-[5px] outline-none bg-[#D9D9D9]' type="text"  />
                            </div>
                            <div className=" absolute top-[0] right-[0] border-1 p-[8px] bg-[#FB2E86] text-[#E7E6EF] ">
                                <IoIosSearch />
                            </div>
                        </div>


                    </div>
                </Container>
            </div>

        </>
    )
}

export default Header