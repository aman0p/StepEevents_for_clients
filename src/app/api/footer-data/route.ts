import { NextResponse } from "next/server";

const footerData = {
    brand: {
        name: "Step Events",
        tagline: "Empowering businesses with innovative solutions. Let's create something amazing together.",
        socialLinks: [
            {
                icon: "/images/home/footerSocialIcon/twitter.svg",
                dark_icon: "/images/home/footerSocialIcon/twitter_dark.svg",
                link: "https://twitter.com"
            },
            {
                icon: "/images/home/footerSocialIcon/linkedin.svg",
                dark_icon: "/images/home/footerSocialIcon/linkedin_dark.svg",
                link: "https://linkedin.com/in"
            },
            {
                icon: "/images/home/footerSocialIcon/whatsapp.svg",
                dark_icon: "/images/home/footerSocialIcon/whatsapp_dark.svg",
                link: "https://dribbble.com"
            },
            {
                icon: "/images/home/footerSocialIcon/instagram.svg",
                dark_icon: "/images/home/footerSocialIcon/instagram_dark.svg",
                link: "https://instagram.com"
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
        address: "81 Rivington Street London EC2A 3AY",
        email: "hello@step-events.com",
        phone: "0105 192 3556"
    },
    copyright: "©2025 Step Events. All Rights Reserved"
};

export const GET = async () => {
  return NextResponse.json({
    footerData
  });
};