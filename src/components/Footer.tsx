import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold">Filters</h3>
          <ul className="mt-4 space-y-2 text-white/80">
            <li>
              <Link href="/?category=all" className="hover:text-white">
                All
              </Link>
            </li>
            <li>
              <Link href="/?category=electronics" className="hover:text-white">
                Electronics
              </Link>
            </li>
            <li>
              <Link href="/?category=clothing" className="hover:text-white">
                Clothing
              </Link>
            </li>
            <li>
              <Link href="/?category=home" className="hover:text-white">
                Home
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold">About Us</h3>
          <ul className="mt-4 space-y-2 text-white/80">
            <li>
              <Link href="/" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand transition hover:bg-white hover:text-brand-navy"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand transition hover:bg-white hover:text-brand-navy"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand transition hover:bg-white hover:text-brand-navy"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-4 py-4 text-sm text-white/70 sm:px-6">
          © {new Date().getFullYear()} Storefront. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
