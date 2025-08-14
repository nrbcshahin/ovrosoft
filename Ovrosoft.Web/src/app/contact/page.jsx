import {
  Mail,
  Phone,
  MapPin,
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <section
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 overflow-hidden"
        aria-label="Contact section"
      >
        {/* Left Panel: Contact Info */}
        <article className="p-5 sm:p-12 flex flex-col justify-center text-gray-900 space-y-5 sm:space-y-10">
          <header>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Get in Touch
            </h1>
            <p className="mt-3 text-base sm:text-lg max-w-md leading-relaxed">
              Whether you want to say hello, discuss a blog post, or explore collaborations, feel free to reach out.
            </p>
          </header>

          <address className="not-italic space-y-4 sm:space-y-5 text-base sm:text-lg">
            <ContactInfo icon={<Phone aria-hidden="true" />} label="Phone" text="+1 (555) 123-4567" />
            <ContactInfo icon={<Mail aria-hidden="true" />} label="Email" text="hello@yourblog.com" />
            <ContactInfo icon={<MapPin aria-hidden="true" />} label="Address" text="123 Blog Street, Blog City" />
          </address>

          <nav aria-label="Social media links" className="flex space-x-4 sm:space-x-6 mt-4 sm:mt-5">
            <SocialLink href="https://twitter.com" label="Twitter">
              <Twitter aria-hidden="true" />
            </SocialLink>
            <SocialLink href="https://github.com" label="GitHub">
              <Github aria-hidden="true" />
            </SocialLink>
            <SocialLink href="https://linkedin.com" label="LinkedIn">
              <Linkedin aria-hidden="true" />
            </SocialLink>
          </nav>
        </article>

        {/* Right Panel: Contact Form */}
        <section
          className="p-8 sm:p-12 bg-gray-50"
          aria-label="Contact form section"
        >
          <form className="space-y-6 sm:space-y-8" noValidate>
            <FloatingInput label="Full Name" id="name" type="text" required />
            <FloatingInput label="Email Address" id="email" type="email" required />
            <FloatingTextarea label="Message" id="message" rows={5} required />

            <button
              type="submit"
              className="w-full py-3 sm:py-4 bg-gray-700 text-white font-semibold rounded-lg shadow-lg 
                         hover:bg-gray-800 hover:scale-[1.03] transform transition duration-300
                         focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-70"
              aria-label="Send your message"
            >
              Send Message
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

// Contact info row component
function ContactInfo({ icon, label, text }) {
  return (
    <div className="flex items-center space-x-3 font-medium text-gray-800">
      <div className="p-2 bg-gray-300 rounded-lg flex items-center justify-center text-gray-700">
        {icon}
      </div>
      <div>
        <dt className="sr-only">{label}</dt>
        <dd>{text}</dd>
      </div>
    </div>
  );
}

// Social link wrapper
function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-2 sm:p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
    >
      {children}
    </a>
  );
}

// Floating label input
function FloatingInput({ label, id, type, required }) {
  return (
    <div className="relative z-0 w-full group">
      <input
        type={type}
        name={id}
        id={id}
        required={required}
        placeholder=" "
        className="block py-3 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-600 appearance-none
                   focus:outline-none focus:ring-0 focus:border-gray-800 peer text-base sm:text-lg"
        style={{ caretColor: '#4B5563' }}  // Tailwind gray-700 hex
        aria-required={required}
        aria-describedby={`${id}-desc`}
      />
      <label
        htmlFor={id}
        className="absolute text-gray-600 text-sm duration-300 transform -translate-y-7 scale-90 top-3 origin-[0] peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
                   peer-focus:-translate-y-7 peer-focus:scale-90 peer-focus:text-gray-800"
      >
        {label}
      </label>
      <span id={`${id}-desc`} className="sr-only">
        {required ? `${label} is required` : label}
      </span>
    </div>
  );
}

// Floating label textarea
function FloatingTextarea({ label, id, rows, required }) {
  return (
    <div className="relative z-0 w-full group">
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        placeholder=" "
        className="block py-3 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-600 resize-y appearance-none
                   focus:outline-none focus:ring-0 focus:border-gray-800 peer text-base sm:text-lg"
        style={{ caretColor: '#4B5563' }}
        aria-required={required}
        aria-describedby={`${id}-desc`}
      ></textarea>
      <label
        htmlFor={id}
        className="absolute text-gray-600 text-sm duration-300 transform -translate-y-7 scale-90 top-3 origin-[0] peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
                   peer-focus:-translate-y-7 peer-focus:scale-90 peer-focus:text-gray-800"
      >
        {label}
      </label>
      <span id={`${id}-desc`} className="sr-only">
        {required ? `${label} is required` : label}
      </span>
    </div>
  );
}
