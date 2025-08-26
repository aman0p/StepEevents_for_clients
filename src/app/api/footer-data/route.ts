import { NextResponse } from "next/server";

const footerData = {
    brand: {
        name: "Step Events",
        tagline: "Empowering businesses with innovative solutions by leveraging a network of 1000+ smart student volunteers across multiple cities.",
        socialLinks: [
            {
                icon: "/images/home/footerSocialIcon/twitter.svg",
                dark_icon: "/images/home/footerSocialIcon/twitter_dark.svg",
                link: "https://x.com/Stepevents_"
            },
            {
                icon: "/images/home/footerSocialIcon/linkedin.svg",
                dark_icon: "/images/home/footerSocialIcon/linkedin_dark.svg",
                link: "https://www.linkedin.com/in/step-events-b482b737b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            },
            {
                icon: "/images/home/footerSocialIcon/whatsapp.svg",
                dark_icon: "/images/home/footerSocialIcon/whatsapp_dark.svg",
                link: "https://dribbble.com"
            },
            {
                icon: "/images/home/footerSocialIcon/instagram.svg",
                dark_icon: "/images/home/footerSocialIcon/instagram_dark.svg",
                link: "https://www.instagram.com/step.events_/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#"
            }
            
        ]
    },
    sitemap: {
        name: "Sitemap",
        links: [
            { name: "Contact us", url: "/contact" },
            { name: "About us", url: "/#aboutus" },
            { name: "Work", url: "/#work" },
            { name: "Services", url: "/#services" },

            
           
        ]
    },
    otherPages: {
        name: "Other Pages",
        links: [
            { name: "Join As Volunteer", url: "/not-found" },
            { name: "Terms & Conditions", url: "/terms-and-conditions" },
            { name: "Privacy Policy", url: "/privacy-policy" },
            
        ]
    },
    contactDetails: {
        name:"Contact Details",
        email: "stepgroupsbusiness@gmail.com",
        phone: "+91 8750993207",
        phone2: "+91 9717885277",
        phone3: "+91 8368448791",

    },
    copyright: "©2025 Step Events. All Rights Reserved"
};

export const GET = async () => {
  return NextResponse.json({
    footerData
  });
};