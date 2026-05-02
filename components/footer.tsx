import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-8 md:py-12">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-3 md:mb-4">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-base md:text-lg">V</span>
              </div>
              <span className="font-bold text-lg md:text-xl text-card-foreground">VRTEX</span>
            </Link>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed max-w-md">
              Virtual Reality for Technological and Educational Excellence. A
              program of the LIVE Lab at Texas A&amp;M University bringing
              immersive learning to students across Texas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-card-foreground text-sm md:text-base mb-3 md:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <Link
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  About VRTEX
                </Link>
              </li>
              <li>
                <Link
                  href="#programs"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="#learning"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  Learning Experience
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-card-foreground text-sm md:text-base mb-3 md:mb-4">Programs</h4>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <Link
                  href="#programs"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  School Setup
                </Link>
              </li>
              <li>
                <Link
                  href="#programs"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  Homeschool Setup
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs md:text-sm"
                >
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-6 md:mt-8 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <p className="text-muted-foreground text-[10px] md:text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} VRTEX / LIVE Lab, Texas A&amp;M
            University. All rights reserved.
          </p>
          <div className="flex items-center gap-3 md:gap-4 text-[10px] md:text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
