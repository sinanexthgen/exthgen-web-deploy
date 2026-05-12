import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

const teamMembers = [
  {
    id: 1,
    name: "Shaheed PM",
    role: "CEO",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568329/ChatGPT_Image_May_12_2026_12_14_07_PM_lkpemr.png",
  },
  {
    id: 2,
    name: "Raees Althaf",
    role: "COO",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568335/ChatGPT_Image_May_12_2026_12_14_12_PM_wrng1x.png",
  },
  {
    id: 3,
    name: "Vishak",
    role: "Finance Manager",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778571977/ChatGPT_Image_May_12_2026_01_13_40_PM_h5uh62.png",
  },
  {
    id: 4,
    name: "Jaseem",
    role: "ERP Analyst",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778577406/ChatGPT_Image_May_12_2026_02_46_16_PM_hsu4cm.png",
  },
  {
    id: 5,
    name: "Sahal",
    role: "Business Analyst",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568336/ChatGPT_Image_May_12_2026_12_13_26_PM_jrxyip.png",
  },
  {
    id: 6,
    name: "Arshak",
    role: "Backend Architect",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568331/ChatGPT_Image_May_12_2026_12_13_34_PM_rjllae.png",
  },
  {
    id: 7,
    name: "Dilshad",
    role: "Frontend Developer",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568329/ChatGPT_Image_May_12_2026_12_13_51_PM_ytj7lm.png",
  },
  {
    id: 8,
    name: "Mukthar",
    role: "Mobile Developer",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568342/ChatGPT_Image_May_12_2026_12_13_07_PM_gkjfzb.png",
  },
  {
    id: 9,
    name: "Sinan",
    role: "DevOps Engineer",
    image: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778568341/ChatGPT_Image_May_12_2026_12_13_58_PM_ydfmsm.png",
  },
];

export default function TeamPage() {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center font-light font-hedvig-serif mb-9">
            Our{" "}
            <span className="bg-gradient-to-r from-[#FD169C] via-[#FE497A] to-[#FE7B59] bg-clip-text text-transparent">
              Team
            </span>
          </h1>
        </div>
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex flex-col items-center">
                <Image
                  className="w-96 h-[30rem] rounded-[32px] object-cover"
                  src={member.image}
                  alt={member.name}
                  width={384}
                  height={288}
                  unoptimized
                />
                <h3 className="mt-4 text-2xl font-normal font-hedvig-serif">
                  {member.name}
                </h3>
                <p className="text-base font-medium bg-gradient-to-r from-[#FD169C] via-[#FE497A] to-[#FE7B59] bg-clip-text text-transparent">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 mb-24 flex space-x-4 font-visby justify-center">
          <Link
            href="/Careers"
            className="bg-exthgen-gradient text-white py-3 px-6 hover:bg-pink-600 rounded-full text-base font-bold leading-6 flex items-center"
          >
            Join The Team <FaArrowRightLong className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
