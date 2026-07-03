import Image from "next/image" // Usando un Framework en lugar de un <img />

export default function Logo() {
    return (
        <Image 
            src='/logo.svg' 
            alt="Logo CashTrackr" 
            width={0} 
            height={0} 
            className="w-full" 
            priority/>        
    )
}
