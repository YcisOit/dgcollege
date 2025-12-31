import Navbar from "@/components/Navbar2";
import "./globals.css";
import Header from "@/components/Header2";
import Footer from "@/components/Footer";
import Slidernew from "@/components/Slidernew";
import Aboutnews from "@/components/Aboutnews";
import Principaldesk from "@/components/Principaldesk";
import Links from "@/components/Links";
import Event from "@/components/Event";
import Recruitment from "@/components/Recruitment";
import Tab from "@/components/Tab";
import TopRecruiters from "@/components/TopRecruiters";

export default function Home() {
  return (
    <>
     
     <Header />
    
   
      <div className="w-full border-t border-gray-200">
          <Navbar /> 
      </div>
      
      <Slidernew />
      <Aboutnews />
        <Principaldesk /> 
      {/* <News /> */}
     
      <Links />
      <Tab />
      <Event />
       <TopRecruiters />
     
      <Footer />
    </>
  );
}
