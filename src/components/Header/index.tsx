import { useEffect, useRef, useState } from "react";

const Header = () => {
  const headerRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<string>("about");
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef<number>(0);
  const ticking = useRef<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;

      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          // hide when scrolling down and past a small threshold
          if (currentY > lastScrollY.current && currentY > 80) {
            setHidden(true);
          } else {
            setHidden(false);
          }

          if (headerRef.current) {
            if (currentY > 60) {
              headerRef.current.classList.add("shadow-md", "bg-bg/60");
            } else {
              headerRef.current.classList.remove("shadow-md", "bg-bg/60");
            }
          }

          lastScrollY.current = currentY;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "about",
      "skills",
      "experience",
      "projects",
      "contact-form",
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "0px 0px 0px 0px", threshold: 0.5 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hidden) {
      setMobileMenuOpen(false);
    }
  }, [hidden]);

  const items = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact-form", label: "Contact" },
  ];

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      ref={headerRef}
      className={`w-full fixed h-[68px] px-[1rem] flex items-center justify-between bg-bg z-50 top-0 left-0 transform transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } xl:px-[8rem] lg:px-[6rem] md:px-[3rem]`}
    >
      <div className="h-[40px] w-[40px] max-w-[40px] bg-card-bg-1 text-card-text-1 rounded-sm flex items-center justify-center">
        MS
      </div>
      <nav
        className="hidden items-center text-text font-semibold gap-8 h-full sm:flex"
        aria-label="Main"
      >
        {items.map((it) => {
          const isActive = active === it.id;
          return (
            <div
              key={it.id}
              role="button"
              tabIndex={0}
              onClick={() => handleClick(it.id)}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && handleClick(it.id)
              }
              aria-current={isActive ? "page" : undefined}
              className={`cursor-pointer transition-colors duration-150 font-semibold ${
                isActive ? "text-card-bg-1" : ""
              }`}
            >
              {it.label}
            </div>
          );
        })}
      </nav>

      <div
        className="h-[40px] w-[40px] max-w-[40px] p-2 bg-card-bg-1 rounded-sm flex flex-col items-center justify-around cursor-pointer sm:hidden"
        onClick={handleMobileMenuToggle}
      >
        <div className="w-[80%] h-[12%] rounded-sm bg-card-text-1" />
        <div className="w-[80%] h-[12%] rounded-sm bg-card-text-1" />
        <div className="w-[80%] h-[12%] rounded-sm bg-card-text-1" />
      </div>
      {mobileMenuOpen ? (
        <nav
          className="bg-bg pb-4 absolute top-[100%] left-0 w-full h-fit flex flex-col text-text font-semibold gap-4 sm:hidden"
          aria-label="Main"
        >
          {items.map((it) => {
            const isActive = active === it.id;
            return (
              <div
                key={it.id}
                role="button"
                tabIndex={0}
                onClick={() => handleClick(it.id)}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && handleClick(it.id)
                }
                aria-current={isActive ? "page" : undefined}
                className={`px-[1rem] py-[0.5rem] text-center cursor-pointer transition-colors duration-150 font-semibold ${
                  isActive ? "text-card-bg-1" : ""
                } hover:text-card-bg-1`}
              >
                {it.label}
              </div>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
};

export default Header;
