/* eslint-disable @next/next/no-img-element */
import { LogoStroke } from '@/components/logo'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'


export default function HeroSection() {
    return (
        <>
            <main>
                <section className="pt-16 md:pt-32">
                    <div aria-hidden>
                        <div className="bg-linear-to-t from-background -z-9 absolute inset-x-0 top-0 h-2/3 max-h-96 to-transparent"></div>
                        <div className="absolute top-0 -z-10 h-2/3 max-h-96 w-full bg-[radial-gradient(var(--color-foreground)_1px,transparent_1px)] bg-[size:56px_56px] opacity-45"></div>
                    </div>
                    <div className="mx-auto max-w-5xl px-6 pt-32 lg:px-0">
                        <div className="mx-auto max-w-2xl space-y-6 text-center">
                            <h1 className="text-balance text-center text-4xl font-medium lg:text-7xl">Shaping the Future of Gaming</h1>
                            <p>{"HypeProject is more than a community; it's an ecosystem for FiveM, Rust, and Minecraft players, creators, and innovators"}</p>
                        </div>
                    </div>
                </section>
                <section className="py-16 md:py-32">
                    <div className="mx-auto max-w-5xl space-y-16 px-6 md:space-y-32">
                        <img className="rounded-(--radius) grayscale" src="banner.jpg" alt="team image" height="" width="" loading="lazy" />

                        <div className="mx-auto grid max-w-lg gap-6 md:gap-12">
                            <span className="text-muted-foreground text-sm">Our Mission</span>
                            <h2 className="text-4xl font-medium">At HypeProject, we strive to build an immersive gaming environment powered by technology and creativity.</h2>
                            <div className="space-y-6">
                                <p>Our goal is to connect players and developers, fostering innovation across our supported platforms.</p>

                                <Button asChild variant="secondary" size="sm" className="gap-1 pr-1.5">
                                    <Link href="#">
                                        <span>Learn More</span>
                                        <ChevronRight className="size-2" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-6 py-10 md:py-32">
                    <div className="mx-auto max-w-lg">
                        <h2 className="mb-8 text-4xl font-medium md:mb-16">Our Story</h2>
                        <div aria-hidden className="relative -mx-4 mb-8 aspect-video md:mb-16">
                            <div className="bg-background absolute inset-0 m-auto size-fit p-8">
                                <LogoStroke className="h-fit w-20 text-blue-500" />
                            </div>
                            <div className="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-foreground)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                        </div>
                        <p className="text-accent-foreground">HypeProject began as a vision to create a community-driven gaming hub. Today, we empower players and developers by providing the tools, resources, and connections needed to thrive in FiveM, Rust, and Minecraft.</p>
                    </div>
                </section>

                <section className="py-16 md:py-32">
                    <div className="mx-auto max-w-5xl px-6">
                        <div className="text-center">
                            <h2 className="text-balance text-4xl font-semibold lg:text-5xl">Join Us Today</h2>
                            <p className="mt-4">Become part of the HypeProject community and start building the next big thing in gaming.</p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Button asChild size="lg">
                                    <Link href="/">
                                        <span>Get Started</span>
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
