import Link from "next/link";
export default function Navbar() {

    return (
        <div className="bg-primary p-4 w-full">
            <div className="flex flex-row gap-10">
            <div className="fg-primary text-2xl font-bold font-mono text-decoration-line: underline">Internet Movie Rental Co.</div>
            <Link href={""}><div className="fg-primary text-xl font-bold font-mono hover:underline">Movies</div></Link>
            <Link href={""}><div className="fg-primary text-xl font-bold font-mono hover:underline">Logout</div></Link>
            </div> 
        </div>
);
}
