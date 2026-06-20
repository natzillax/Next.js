import Image from "next/image";
import Link from "next/link";

const routes = [
  { name: "Home", href: "/" },
  { name: "Users", href: "/users" },
  { name: "Products", href: "/products" },
];

const user = {
  name: "Natzilla",
  avatarUrl: "/image/20260504-DSCF0352.jpg",
};

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M3 20c4-8 11-8 15 0s11 8 15 0"
        stroke="#818cf8"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M3 12c4-8 11-8 15 0s11 8 15 0"
        stroke="#6366f1"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-slate-300 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Logo />
        
        {/* ใส่ลิงค์ */}
        <ul className="flex items-center gap-1">    
          {routes.map((route) => (
            <li key={route.href}>
              <Link
                href={route.href}
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-colors hover:text-white"
              >
                {route.name}
              </Link>

              {/* <a 
                href={route.href}
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-colors hover:text-white"
                >
                  {route.name}
              </a> */}

            </li>
          ))}
        </ul>
      
      </div>

      <div className="flex items-center gap-4">
        <Image
          src={user.avatarUrl}
          alt={user.name}
          width={37}
          height={37}
          unoptimized
          // เพิ่ม aspect-square (สี่เหลี่ยมจัตุรัส) และ object-cover (ครอปตรงกลาง) ลงไป
          className="rounded-full aspect-square object-cover"
        />
      </div>
    </nav>
  );
}