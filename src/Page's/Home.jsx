import Component from "../Commponents/Component"
import Discount from "../Commponents/Discount"
import Featured from "../Commponents/Featured"
import Footer from "../Commponents/Footer"
import Group161 from "../Commponents/Group161"
import Header from "../Commponents/Header"
import LeatestBlog from "../Commponents/LeatestBlog"
import Promotional from "../Commponents/Promotional"
import Rectangle from "../Commponents/Rectangle"
import TopCatogories from "../Commponents/TopCatogories"
import Tranding from "../Commponents/Tranding"
import WhatShopex from "../Commponents/WhatShopex"

const Home = () => {
  return (
    <>
    <Header/>
    <Promotional/>
    <Featured/>
    <Component/>
    <WhatShopex/>
    <Rectangle/>
    <Tranding/>
    <Discount/>
    <TopCatogories/>
    <Group161/>
    <LeatestBlog/>
    <Footer/>
    </>
  )
}

export default Home