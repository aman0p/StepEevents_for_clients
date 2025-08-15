import { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
    title: "Privacy Policy | Step Events",
};

export default function Page() {
    return (
        <section>
            <div
                className="relative w-full pt-44 2xl:pb-20 pb-10 before:absolute before:w-full before:h-full before:bg-linear-to-r before:from-blue_gradient before:via-white before:to-yellow_gradient before:rounded-full before:top-24 before:blur-3xl before:-z-10 dark:before:from-dark_blue_gradient dark:before:via-black dark:before:to-dark_yellow_gradient dark:before:rounded-full dark:before:blur-3xl dark:before:-z-10"
            >
                <div className="container relative z-10">
                    <div className='flex flex-col gap-5'>
                        <h1 className='md:text-6xl text-4xl font-medium text-center'>
                            Privacy Policy
                        </h1>
                        <div className="bg-white dark:bg-dark_black p-8 rounded-2xl">
                            

                            <p className="text-opacity-60">At Step Events, we value your privacy and are committed to protecting your personal data. This policy outlines how we collect, use, and store your information.
                            </p>

                            <div className="my-6">
                                <h4 className="font-semibold">Information We Collect: </h4>
                                <p className="mt-6">
                                - Personal details (name, email, phone number, etc.) provided during registration or contact forms
                                </p>
                                <p className="font-semibold">- Volunteer information (availability, skills, etc.) for event coordination
                                </p>
                                <p className="font-semibold">- Client information (event details, requirements, etc.) for event planning
                                </p>
                            
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">How We Use Your Information:  </h4>
                                <p className="mt-6 text-opacity-60">- To manage events, coordinate logistics, and communicate with you</p>
                                <p className="font-semibold">- To send newsletters, updates, and promotional materials (you can opt-out anytime)</p>
                                <p className="font-semibold">- To improve our services and tailor experiences to your needs</p>

                                
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">Data Sharing: </h4>
                                <p className="mt-6 text-opacity-60">- We share data with event partners, vendors, and authorities only as necessary for event execution. </p>
                                <p>- We ensure our partners and vendors adhere to similar data protection standards</p>
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">Data Security:  </h4>
                                <p className="mt-6 text-opacity-60">- We implement robust security measures to protect your data.</p>
                                <p>- We regularly update our systems to prevent unauthorized access</p>
                               
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">Your Rights: </h4>
                                <p className="mt-6 text-opacity-60">
                                - You can access, modify, or delete your personal data by contacting us
                                </p>
                                <p>- You can opt-out of marketing communications anytime</p>

                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">Changes to This Policy: </h4>
                                <p className="mt-6 text-opacity-60">
                                    - We may update this policy to reflect changes in our practices or laws.</p>
                                <p>- We'll notify you of significant changes</p>
                                
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">Contact Us: </h4>
                                <p className="mt-6 text-opacity-60">
                                If you have questions or concerns about our privacy policy, please contact us at [insert contact email or phone number].</p>
                                <p>By using our website and services, you agree to this privacy policy</p>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};
