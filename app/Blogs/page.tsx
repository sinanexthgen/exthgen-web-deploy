import BlogHeader from "../AppComponents/BlogHeader";
import BlogList from "../AppComponents/BlogList";
import BuyMeACoffee from "../AppComponents/BuyMeACoffee";
import JoinUs from "../AppComponents/JoinUs";
import { staticBlogs } from "../data/blogs";

export default function Blogs() {
  return (
    <div className="flex flex-col">
      <BlogHeader />
      <BlogList blogs={staticBlogs} />
      <JoinUs />
      <BuyMeACoffee url="./footer-vid.mp4" />
    </div>
  );
}
