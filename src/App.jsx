import "./index.css"

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">Precision Metal Fab</h1>
          <nav>
            <ul className="flex space-x-6">
              <li><a href="#home" className="hover:text-blue-400">Home</a></li>
              <li><a href="#about" className="hover:text-blue-400">About</a></li>
              <li><a href="#services" className="hover:text-blue-400">Services</a></li>
              <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <section id="home" className="relative bg-[url('./src/Assets/OIP.jpeg')] bg-cover bg-center py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Precision Metal Fabrication Solutions</h2>
          <p className="text-xl md:text-2xl mb-8">Expert cutting, welding, and assembly for industrial and custom projects.</p>
          <a href="#contact" className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg text-lg font-semibold">Know more</a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-8">About Us</h3>
          <p className="text-lg text-center max-w-2xl mx-auto">
            At Precision Metal Fab, we specialize in high-precision metal fabrication, delivering durable solutions for manufacturing, construction, and custom projects. With years of experience and state-of-the-art equipment, we ensure quality and efficiency in every job.
          </p>
        </div>
      </section>

      {/* Services*/}
      <section id="services" className="py-16 bg-gray-600">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-8">Our Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <h4 className="text-xl font-semibold mb-4">Cutting</h4>
              <p>Laser and plasma cutting for accurate metal shapes and sizes.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <h4 className="text-xl font-semibold mb-4">Welding & Assembly</h4>
              <p>Expert welding and assembly services for complex structures.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <h4 className="text-xl font-semibold mb-4">Custom Fabrication</h4>
              <p>Tailored solutions for unique metal fabrication needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/*Contact*/}
      <section id="contact" className="py-16 bg-gray-500 text-black">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-8">Contact Us</h3>
          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 rounded bg-gray-700 text-white" />
              <input type="email" placeholder="Your Email" className="w-full p-3 rounded bg-gray-700 text-white" />
              <textarea placeholder="Your Message" className="w-full p-3 rounded bg-gray-700 text-white h-32"></textarea>
              <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg font-semibold">Send Message</button>
            </form>
            <p className="text-center mt-4">Or call us at (123) 456-7890</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2023 Precision Metal Fab. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
