// import Image from "next/image";

// type Props = {
//   name: string;
//   url: string;
//   img: string;
//   site: string;
// };

// export default function SiteCard({ name, url, img, site }: Props) {
//   return (
//     <div className="flex mx-auto justify-center flex-col lg:flex-col-2 w-fit h-20 md:w-100 lg:w-100 lg:h-25 xl:w-100 xl:h-25 mb-2 rounded-full xl:hover:shadow-2xl bg-white/80 xl:hover:bg-white xl:hover:shadow-red-100 xl:duration-300 xl:transform xl:hover:scale-110 xl:ease-in-out transition">
//       <a href={url} target="_blank" rel="noopener noreferrer">
//         <div className="flex px-4 mx-auto gap-2 h-25">
//           <Image
//             src={img}
//             width={100}
//             height={100}
//             alt="logos"
//             className="my-auto rounded-xl w-10 h-10 lg:w-15 lg:h-15 xl:w-15 xl:h-15"
//             loading="eager"
//           />
//           <div className="flex flex-col mx-auto my-auto">
//             <h2 className="text-sm md:text-lg lg:text-xl w-70 md:w-70 text-left font-sans text-red-900  font-bold">
//               {name}
//             </h2>
//             <p className="text-xs w-70  md:w-70 text-left font-sans font-semibold text-gray-600">
//               {site}
//             </p>
//           </div>
//         </div>
//       </a>
//     </div>
//   );
// }
// components/SiteCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type SiteCardProps = {
  name: string;
  url: string;
  img: string;
  site: string;
};

export default function SiteCard({ name, url, img, site }: SiteCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="w-full max-w-[320px]"
    >
      <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block h-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 
                   shadow-xl hover:border-white/30 hover:bg-white/15 
                   transition-all duration-300 overflow-hidden"
      >
        {/* Logo area */}
        <div className="flex items-center justify-center h-40 sm:h-44 px-6 pt-6 pb-4">
          <Image
            src={img}
            alt={name}
            width={180}
            height={120}
            loading="eager"
            className="max-h-28 w-auto object-contain drop-shadow-md 
                       transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="px-5 pb-6 text-center">
          <h3 className="text-lg font-semibold text-white leading-snug">
            {name}
          </h3>
          <p className="mt-1.5 text-sm text-white/60 truncate">{site}</p>

          <span
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium 
                       text-white/80 group-hover:text-white transition-colors"
          >
            Visit site
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}