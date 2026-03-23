import React from 'react'
import { bannerHomeStyles} from  '../assets/dummyStyles';
import Navbar from "./Navbar";
const BannerHome=()=>{
  return(
    <div className={bannerHomeStyles.container}>
    <div className={bannerHomeStyles.navbarWrapper}></div>
    <Navbar />

    </div>

  )
}
export default BannerHome