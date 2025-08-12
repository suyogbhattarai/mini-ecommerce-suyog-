import React, { useContext, useState } from 'react'
import { DownOutlined, } from '@ant-design/icons';
import { Button, Dropdown, Space, } from 'antd';
import { IoIosLogOut } from "react-icons/io";

import { IoIosSearch } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link, useNavigate } from 'react-router-dom';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { IoSearchCircle } from "react-icons/io5";
import { Menu } from 'antd';
import { FaUser } from "react-icons/fa";

import { IoIosCloseCircleOutline } from "react-icons/io";
import Cart from '../Cart/Cart';
import { CategoryContext } from '../../Context/CategoryProvider';
import { MdAlignHorizontalLeft } from "react-icons/md";
import { AuthContext } from '../../Context/AuthProvider';


function Header() {
  // for side menu 
  const [isOpen, setIsOpen] = useState(false);
  const [isCart, setIsCart] = useState(false);
  const {user,logout}=useContext(AuthContext)

const navigate=useNavigate()

  // for navbar slide down 
  const [isClicked, setIsClicked] = useState(false);

  const { categories } = useContext(CategoryContext);

  const menu1Items = categories.map((category, index) => ({
    label: category.slug,
    key: String(index + 1),
  }));

    const userItems = [ {
      key: '1',
      icon: <FaUser />,
      label: 'Profile',
    

    },{
      key: '2',
      icon: <IoIosLogOut />,
      label: 'Logout',
      onClick: () => {
  logout();     
  navigate('/login');  
}
      

    

    }]



  const items = [
    {
      key: '1',
      icon: <MailOutlined />,
      label: 'Home',
      children: "",

    },
    {
      key: 'sub2',
      icon: <AppstoreOutlined />,
      label: 'Categories',
      children: menu1Items,
    },

    {
      key: '3',
      icon: <MdAlignHorizontalLeft />
      ,
      label: <Link to="/products">All Product</Link>,
      children: "",

    },
  ];

  const getLevelKeys = items1 => {
    const key = {};
    const func = (items2, level = 1) => {
      items2.forEach(item => {
        if (item.key) {
          key[item.key] = level;
        }
        if (item.children) {
          func(item.children, level + 1);
        }
      });
    };
    func(items1);
    return key;
  };
  const levelKeys = getLevelKeys(items);
  const [stateOpenKeys, setStateOpenKeys] = useState(['2', '23']);
  const onOpenChange = openKeys => {
    const currentOpenKey = openKeys.find(key => stateOpenKeys.indexOf(key) === -1);
    // open
    if (currentOpenKey !== undefined) {
      const repeatIndex = openKeys
        .filter(key => key !== currentOpenKey)
        .findIndex(key => levelKeys[key] === levelKeys[currentOpenKey]);
      setStateOpenKeys(
        openKeys
          // remove repeat key
          .filter((_, index) => index !== repeatIndex)
          // remove current level all child
          .filter(key => levelKeys[key] <= levelKeys[currentOpenKey]),
      );
    } else {
      // close
      setStateOpenKeys(openKeys);
    }
  }
  return (
    <>
      {/* navbar code here  */}
      <div className="py-5 z-20 fixed top-0 w-full px-10 border-b-[2px] backdrop-blur-md bg-[#eae6dd]/50 border-b-gray-400 ">
        <div className='flex items-center justify-between gap-[7vw] '>

          <div className="flex items-center gap-4">
            <RxHamburgerMenu onClick={() => setIsOpen(true)} className='text-[28px] cursor-pointer md:hidden' />
            <Link to={"./"}> <p className='font-medium text-xl text-[#2D336B]'>ECommerce</p></Link>
          </div>

          <div className="items-center justify-between w-full text-[12px] md:text-[12px] lg:text-[14px] hidden md:flex ">
            <div className='flex items-center gap-4 cursor-pointer'>


              <Dropdown className='border-none' menu={{ items: menu1Items }} arrow   >

                <Space>
                  Categories
                  <DownOutlined />
                </Space>
              </Dropdown>
            </div>

            <div className='relative hidden xl:flex'>
              <input className='rounded-full border-[1.7px] border-gray-400 px-3 py-2 2xl:w-lg xl:w-sm ' placeholder='What do you want to shop today?'></input>
              <IoIosSearch className='absolute top-[50%] translate-[-50%] right-2 text-gray-400 text-[20px]' />

            </div>


            <li>
              <Link to={"/products"}>All Products</Link>
            </li>
            <li onClick={() => setIsCart(true)}>
              <Link to={""}>My Cart</Link>
            </li>



          </div>

          <div className="flex items-center justify-between gap-[4vw]">
            <IoSearchCircle onClick={() => setIsClicked(true)} className={`text-[#2D336B] text-[38px] cursor-pointer rounded-full xl:hidden ${isClicked ? "hidden" : "flex"}`} />
            <IoIosCloseCircleOutline onClick={() => setIsClicked(false)} className={`text-[#2D336B] text-[38px] cursor-pointer rounded-full xl:hidden ${isClicked ? "flex" : "hidden"}`} />
{user ? (<>
<div className="flex justify-center items-center gap-5 cursor-pointer">

   <Dropdown menu={{ items: userItems }} placement="bottom"  icon={<FaUser />}>
   <Space>
    
    <FaUser />
 <p className='hidden md:block'>{user.email}</p> 

   </Space>
       
    </Dropdown>

</div>

</>): <>
   <Link to="./login">
              <Button style={{
                backgroundColor: '#2D336B',
                borderColor: '#2D336B',
                color: 'white',
                padding: "1px 10px",
                fontSize: "12.5px",

              }} variant="solid">
                Login
              </Button>
            </Link>
</>}
         



          </div>

        </div>
      </div>
      {/*  */}
      {/* nav bar side menu here */}
      <div id="sidemenu" className={`h-full w-58 border-r-2 border-gray-400 md:hidden fixed top-0 left-0 z-30 backdrop-blur-lg bg-white/1 transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0 " : "-translate-x-full "
        }`}>
        <IoIosCloseCircleOutline onClick={() => setIsOpen(false)} size={30} className='absolute right-2 top-6 cursor-pointer' />

        <p className='font-medium text-xl my-[25px] px-6  text-[#2D336B]'>ECommerce</p>

        <hr className='mx-3 my-2 text-gray-400 border-b-1 ' />

        <Menu
          mode="inline"
          className="custom-menu"
          defaultSelectedKeys={['231']}
          openKeys={stateOpenKeys}
          onOpenChange={onOpenChange}
          style={{ background: "transparent", color: "white" }}
          items={items}
        />
        <style>{`
 
.custom-menu .ant-menu-item, 
.custom-menu .ant-menu-submenu-title {
  color: black !important;
}

.custom-menu .ant-menu-item .anticon,
.custom-menu .ant-menu-submenu-title .anticon {
  color: black !important;
}
.custom-menu .ant-menu-submenu-title .ant-menu-submenu-arrow {
  color: black !important;
}
/* Remove blue hover background & text */
.custom-menu .ant-menu-item:hover,
.custom-menu .ant-menu-submenu-title:hover {
  background-color: #2D336B !important;
  color: white !important;
}

.custom-menu .ant-menu-item:hover .anticon,
.custom-menu .ant-menu-submenu-title:hover .anticon {
  color: white !important;
}

/* Also change the submenu arrow color on hover */
.custom-menu .ant-menu-submenu-title:hover .ant-menu-submenu-arrow {
  color: white !important;
}

/* For selected menu items too */
.custom-menu .ant-menu-item-selected,
.custom-menu .ant-menu-submenu-selected {
  background-color: black !important;
  color: white !important;
}

/* To ensure submenu arrow stays white when selected */
.custom-menu .ant-menu-submenu-selected .ant-menu-submenu-arrow {
  color: white !important;
}

/* Also fix submenu arrows color by default */
.custom-menu .ant-menu-submenu-arrow {
  color: white !important;
}

`}</style>
      </div>
      {/*  */}
      {/* dropdown searchbar here  */}

      <div
        id="dropdown-search"
        className={`backdrop-blur-lg xl:hidden fixed top-20  bg-white/3  h-[50px] z-10 bg-gradient-to-br from-white/20 via-white/0 to-[#2D336B]/15 w-full transition-all duration-500 ease-in-out ${isClicked
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
          }`}
      >
        <div className="flex items-center px-10 gap-5 py-3 text-gray-400">
          <p>Search:</p>
          <input
            className="w-full text-gray-400 focus:outline-0"
            placeholder="What do you want to shop today?"
          />
        </div>
      </div>
      <Cart isCart={isCart} setIsCart={setIsCart} />


    </>
  )
}

export default Header