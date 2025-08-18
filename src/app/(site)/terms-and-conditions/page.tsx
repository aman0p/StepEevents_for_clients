import { Metadata } from "next";
export const metadata: Metadata = {
    title: "Step Events | Terms & Conditions",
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
                            Terms & Conditions
                        </h1>
                        <div className="bg-white dark:bg-dark_black p-8 rounded-2xl">
                            <p>
                            Welcome to Step Events. These Terms & Conditions (“Terms”) govern your use of our website, our services, and your participation as a volunteer or client. By accessing our website, registering as a volunteer, or hiring Step Events, you agree to comply with these Terms. If you do not agree, please refrain from using our site or services.
                            </p>
                            
                            <div className="my-6">
                                <h4 className="font-semibold">1. Volunteer Terms</h4>
                                <ul className="mt-6">
                                    <li>
                                        <p>
                                            <span className="font-semibold">1. </span>
                                            You agree to comply with our Code of Conduct and all event guidelines provided by the Step Events team.
                                         </p>
                                    </li>
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">2. </span>
                                             You understand that your role is to support the event team and follow reasonable instructions from event supervisors.</p>
                                    </li>
                                    <li className="mt-5">
                                        <p><span className="font-semibold">3. </span>You acknowledge that you will receive compensation (if applicable) only as agreed upon before the event.</p>
                                    </li>
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">4. </span>
                                            You consent to Step Events using your image, name, or likeness in promotional materials, including photos and videos, taken during events.
                                        </p>
                                    </li>
                                    
                                </ul>
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">2. Client Terms</h4>
                                <ul className="mt-6">
                                    
                                    <li>
                                        <p>
                                            <span className="font-semibold">1. </span>{" "}
                                            You agree to provide accurate and complete information regarding your event requirements.</p>
                                    </li>
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">2. </span>{" "}
                                            You understand that Step Events will provide event management services strictly as agreed upon in our written contract.
                                        </p>
                                    </li>
                                    
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">3. </span>{" "}
                                            You agree to pay all fees and charges as outlined in the signed agreement or invoice.
                                       </p>
                                    </li>
                                    
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">4. </span>{" "}
                                            You acknowledge that Step Events is not responsible for unforeseen circumstances beyond our reasonable control, such as extreme weather, government restrictions, or provider cancellations.
                                         </p>
                                    </li>
                                </ul>
                            </div>
                            <div className="my-6">
                                <h4 className="font-semibold">3. General Terms</h4>
                                <ul className="mt-6">
                                    
                                    <li>
                                        <p>
                                            <span className="font-semibold">1. </span>{" "}
                                            Step Events reserves the right to cancel, postpone, or modify events due to unforeseen circumstances. </p>
                                    </li>
                                    <li className="mt-5">
                                        <p>
                                            <span className="font-semibold">2. </span>{" "}
                                            Step Events is not liable for damages, losses, or injuries arising from events, except in cases of proven gross negligence or intentional misconduct.</p>
                                    </li>
                                    
                                </ul>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
