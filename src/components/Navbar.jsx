const Navbar = () => {
  return (
    <nav className="fixed w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-5 px-6">
        <h1 className="text-2xl font-bold text-blue-400">Ria Kristi</h1>

        <ul className="hidden md:flex gap-8 text-lg">
          <li>
            <a href="#home" className="hover:text-blue-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#education" className="hover:text-blue-400 duration-300">
              Education
            </a>
          </li>

          <li>
            <a href="#training" className="hover:text-blue-400 duration-300">
              Training
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-blue-400 duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-400 duration-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
