"use client";
import { useRouter } from "next/navigation";
import { staticBlogs } from "../data/blogs";

export default function RelatedBlogs() {
  const router = useRouter();

  const handleBlogClick = (blogId: number) => {
    router.push(`/blogs-details/${blogId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto py-16">
      <h2 className="text-4xl font-light text-center mb-12 font-hedvig-serif">
        Related blogs
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8">
        {staticBlogs.map((card, index) => (
          <div
            key={index}
            className="flex flex-col rounded-[30px] overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => handleBlogClick(card.id)}
          >
            <div className="h-64 overflow-hidden">
              <img
                src={card.blogCoverImage.url}
                alt={card.blogTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <h3 className="text-xl text-[#1F2937] font-hedvig-serif">
                {card.blogTitle}
              </h3>
              <p className="text-[#374151] font-extralight">
                {card.blogDescription}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
