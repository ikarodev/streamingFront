import Link from "next/link";
import { GoHomeFill } from "react-icons/go";

export function Home() {
    return (
        <Link href="/">
            <GoHomeFill size={32}/>
        </Link>
    )
}
