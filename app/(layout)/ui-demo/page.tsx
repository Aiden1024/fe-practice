import { title } from "@/components/primitives";
import PassInput from "@/UI/PassInput";
import PostCard from "@/UI/Posts/PostCard";
export default function AboutPage() {
  return (
    <div className=" flex flex-wrap gap-4 w-full  ">
      <PassInput />
      <PostCard />
    </div>
  );
}
