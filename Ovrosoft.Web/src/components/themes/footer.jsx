import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 px-4 py-1 lg:py-7">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:px-5 lg:px-8 py-10">

        {/* Brand Info */}
        <section aria-labelledby="footer-brand">
          <h2 id="footer-brand" className="text-2xl font-bold text-white mb-3">
            GOTOKAL
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Stay updated with trending news, articles, and inspiring stories from around the world.
          </p>
        </section>

        {/* Navigation Links */}
        <nav aria-label="Footer Quick Links">
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/about"
                className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                Privacy
              </Link>
            </li>
          </ul>
        </nav>

        {/* Social Media */}
        <section aria-labelledby="footer-social">
          <h3 id="footer-social" className="text-lg font-semibold mb-4 text-white">
            Follow Us
          </h3>
          <div className="flex space-x-5">
            {[
              {
                href: "https://www.facebook.com/GotokalCom/",
                label: "Facebook",
                icon: Facebook,
                hoverColor: "hover:text-blue-500",
              },
              {
                href: "https://twitter.com",
                label: "Twitter",
                icon: Twitter,
                hoverColor: "hover:text-sky-400",
              },
              {
                href: "https://instagram.com",
                label: "Instagram",
                icon: Instagram,
                hoverColor: "hover:text-pink-500",
              },
              {
                href: "https://www.youtube.com/@Gotokal",
                label: "YouTube",
                icon: Youtube,
                hoverColor: "hover:text-red-600",
              },
              {
                href: "https://www.linkedin.com/company/gotokal/",
                label: "LinkedIn",
                icon: Linkedin, 
                hoverColor: "hover:text-blue-700",
              }
            ].map(({ href, label, icon: Icon, hoverColor }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded ${hoverColor}`}
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section aria-labelledby="footer-newsletter">
          <h3 id="footer-newsletter" className="text-lg font-semibold mb-4 text-white">
            Newsletter
          </h3>
          <form
            className="flexflex-row items-center gap-3 max-w"
            aria-label="Newsletter Subscription"
          >
            <label htmlFor="email" className="sr-only">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="Your email"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 text-sm border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 px-5 py-2 mt-3 rounded text-sm font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Subscribe
            </button>
          </form>
        </section>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-medium">Gotokal</span>. All rights reserved.
      </div>
    </footer>
  );
}
