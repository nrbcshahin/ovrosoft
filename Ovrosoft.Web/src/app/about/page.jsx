export default function AboutUs() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white shadow-sm py-12 px-4">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-lg text-gray-600">
            At Gotokal, we bring you trending news, articles, and inspiring stories from around the world.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to provide accurate, inspiring, and engaging content across various categories—from finance to fashion, from technology to lifestyle.
            </p>
          </div>
          <img src="/images/mission.jpg" alt="Our Mission" className="rounded-xl shadow-lg w-full h-auto" />
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We ensure accuracy and honesty in all our content.' },
              { title: 'Creativity', desc: 'We believe in innovative storytelling.' },
              { title: 'Community', desc: 'We engage and grow together with our readers.' }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Timeline */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-9">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Journey
          </h2>
          <div className="space-y-8 border-l-4 border-blue-600 pl-6">
            {[
              { year: "2022", event: "Gotokal was founded" },
              { year: "2023", event: "Launched first AI-powered tools" },
              { year: "2024", event: "Reached 1M+ active users" },
              { year: "2025", event: "Expanding globally with new innovations" },
            ].map((milestone, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-9 top-1 w-6 h-6 bg-blue-600 rounded-full border-4 border-white"></div>
                <h3 className="text-xl font-semibold">{milestone.year}</h3>
                <p className="text-gray-600">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Shahin Khalifa', role: 'Founder & Editor', img: '/images/team1.jpg' },
              { name: 'Tumpa Jannat', role: 'Senior Writer', img: '/images/team2.jpg' },
              { name: 'Shaiyan Sami', role: 'Food & Lifestyle Writer', img: '/images/team3.jpg' }
            ].map((member, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow p-6">
                <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-xl font-semibold text-gray-700">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Get In Touch</h2>
          <p className="text-gray-600 mb-8">We’d love to hear from you! Send us a message below.</p>
          <form className="max-w-2xl mx-auto grid grid-cols-1 gap-6">
            <input type="text" placeholder="Your Name" className="border border-gray-300 rounded-lg p-3" />
            <input type="email" placeholder="Your Email" className="border border-gray-300 rounded-lg p-3" />
            <textarea placeholder="Your Message" rows="5" className="border border-gray-300 rounded-lg p-3"></textarea>
            <button type="submit" className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}
