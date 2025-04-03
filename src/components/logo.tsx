import Image from 'next/image'

export const Logo = ({ className }: { className?: string }) => {
    return (
        <Image
            src={'/logo.png'}
            alt='Logo'
            width={50}
            height={25}
            className={className}
        />
    )
}

export const LogoStroke = ({ className }: { className?: string }) => {
    return (
        <Image
            src={'/logo.png'}
            alt='Logo'
            width={100}
            height={100}
            className={className}
        />
    )
}