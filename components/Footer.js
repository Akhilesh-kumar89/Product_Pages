
import Link from "next/link";
import { Github, Globe } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { categories } from "@/data/products";

const socials = [
  { name: "LeetCode", Icon: SiLeetcode, url: "https://leetcode.com/u/Akhilesh_kumar108/" },
  { name: "GitHub", Icon: Github, url: "https://github.com/Akhilesh-kumar89" },
  { name: "Portfolio", Icon: Globe, url: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#022a5e] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-9 sm:grid-cols-3 md:px-10">
        <div>
          <h2 className="mb-4 text-xl font-bold">Filters</h2>
          <div className="flex flex-wrap gap-4">
            {categories.map((c) => (
              <Link key={c} href={`/?category=${c.toLowerCase()}`} className="hover:underline">{c}</Link>
            ))}
          </div>
        </div>
        <div id="about">
          <h2 className="mb-4 text-xl font-bold">About Us</h2>
          <p className="mb-3">A simple store for everyday products.</p>
          <h3 className="font-semibold">Contact</h3>
          <a href="mailto:support@example.com" className="hover:underline">support@example.com</a>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-bold">Follow Us</h2>
          <div className="flex gap-4">
            {socials.map(({ name, Icon, url }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="rounded-full bg-[#0758a8] p-2 hover:bg-blue-500">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <p>© {new Date().getFullYear()} Whatbytes Store</p>
      </div>
    </footer>
  );
}


// import Link from "next/link";
// import { Facebook, Instagram, Twitter } from "lucide-react";
// import { categories } from "@/data/products";

// const socials = [
//   { name: "Facebook", Icon: Facebook, url: "https://facebook.com" },
//   { name: "Twitter", Icon: Twitter, url: "https://twitter.com" },
//   { name: "Instagram", Icon: Instagram, url: "https://instagram.com" },
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-[#022a5e] text-white">
//       <div className="mx-auto grid max-w-6xl gap-8 px-4 py-9 sm:grid-cols-3 md:px-10">
//         <div>
//           <h2 className="mb-4 text-xl font-bold">Filters</h2>
//           <div className="flex flex-wrap gap-4">
//             {categories.map((c) => (
//               <Link key={c} href={`/?category=${c.toLowerCase()}`} className="hover:underline">{c}</Link>
//             ))}
//           </div>
//         </div>
//         <div id="about">
//           <h2 className="mb-4 text-xl font-bold">About Us</h2>
//           <p className="mb-3">A simple store for everyday products.</p>
//           <h3 className="font-semibold">Contact</h3>
//           <a href="mailto:support@example.com" className="hover:underline">support@example.com</a>
//         </div>
//         <div>
//           <h2 className="mb-4 text-xl font-bold">Follow Us</h2>
//           <div className="flex gap-4">
//             {socials.map(({ name, Icon, url }) => (
//               <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="rounded-full bg-[#0758a8] p-2 hover:bg-blue-500"><Icon size={20} /></a>
//             ))}
//           </div>
//         </div>
//         <p>© {new Date().getFullYear()} Whatbytes Store</p>
//       </div>
//     </footer>
//   );
// }
