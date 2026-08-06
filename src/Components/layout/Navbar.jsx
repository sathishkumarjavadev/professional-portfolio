import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import navigation from "../../data/navigation";
// import navigation from "../../data/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }

    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-slate-800"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}

        <h1
          onClick={() => scrollToSection("home")}
          className="cursor-pointer text-3xl font-bold tracking-wide"
        >
          <span className="text-blue-500">&lt;</span>
          SK
          <span className="text-cyan-400"> /&gt;</span>
        </h1>

        {/* Desktop Menu */}

        <nav className="hidden gap-8 lg:flex">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Side */}

        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={() => scrollToSection("contact")}
            className="rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Button */}

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 lg:hidden">
          <div className="flex flex-col">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="border-b border-slate-800 px-6 py-4 text-left transition hover:bg-slate-900"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => scrollToSection("contact")}
              className="m-5 rounded-xl bg-blue-600 py-3 font-medium transition hover:bg-blue-700"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
