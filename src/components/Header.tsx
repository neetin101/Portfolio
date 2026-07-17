import { Link, NavLink } from 'react-router';
import ListIcon from '../icons/ListIcon';
import { useState } from 'react';

const links = [
  ['Home', '/'],
  // ['About', '/about'],
  // ['Experience', '/experience'],
  // ['Projects', '/projects'],
  // ['Blogs', '/blogs'],
  // ['Skills', '/skills'],
  ['Contact', '/contact'],
];

export default function Header() {
  const [navOpen, setNavOpen] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-100 flex items-center justify-between px-2 backdrop-blur-md">
      <Link to="/">
        <h1 className="p-2 text-4xl font-extrabold">neetin/</h1>
      </Link>

      <nav className="fixed top-3 left-1/2 hidden w-fit -translate-x-1/2 zoom-105 items-center justify-center gap-1 rounded-full bg-green-700/50 px-4 py-2 shadow-2xl backdrop-blur-lg md:flex">
        {links.map(([name, url]) => (
          <NavLink
            key={url}
            to={url}
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-sm font-medium text-white hover:bg-emerald-900 ${isActive ? 'bg-emerald-950/40' : ''}`
            }
          >
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="md:hidden">
        <button
          className="cursor-pointer rounded-full bg-green-800/30 p-3 shadow-2xl hover:bg-green-700/30"
          onClick={() => setNavOpen((o) => !o)}
        >
          <ListIcon className="size-5 shrink-0 bg-transparent text-white" />
        </button>
        {navOpen && (
          <ul
            className="absolute top-13 right-0"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
          >
            {links.map(([name, url]) => (
              <li key={url} className="text-right">
                <NavLink
                  to={url}
                  onClick={() => setNavOpen(false)}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-lg font-medium text-white hover:bg-green-800 ${isActive ? 'bg-emerald-950/40' : ''}`
                  }
                >
                  {name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
