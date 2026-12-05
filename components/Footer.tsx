/*
 * File: components/Footer.tsx
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This component displays the footer at the bottom of the application.
 * It includes general information and contact details for the company.
 * The footer is included in the main layout so it appears across the
 * different pages of the application.
 */

import Image from "next/image";
export default function Footer() {

    return (
        <div className="bg-primary w-full p-5">
            <div className="flex flex-col justify-evenly">
                {/* <div className="fg-primary text-2xl font-mono font-bold m-auto">IMR</div> */}
                <div className="flex flex-row justify-evenly">
                    <div>
                        <h1 className="text-xl text-white font-mono">Our Info:</h1>
                        <ul>
                            <li className="li-txt">FAQ</li>
                            <li className="li-txt">Download Our App</li>
                            <li className="li-txt">Career Opportunities</li>
                        </ul>
                    </div>
                    <Image  className="items-center" src={"/filmy.jpg"} alt="IMR Logo" width={150} height={150}></Image>
                    <div>
                        <h1 className="text-xl text-white font-mono">Contact Us:</h1>
                        <ul>
                            <li className="li-txt">support@IMR.com</li>
                            <li className="li-txt">1-204-867-5309</li>
                            <li className="li-txt">Bluesky</li>
                        </ul>
                    </div>
                </div>
            </div>
            </div>
    );
}