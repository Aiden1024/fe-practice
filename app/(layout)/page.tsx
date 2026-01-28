'use client'
import PostCard from "@/UI/Posts/PostCard";
import SearchInput from "@/UI/SearchInput";
import { useFetch } from "@/hooks/useFetch";
import { getPosts } from "@/api-utils/services/posts";
import { Button } from "@heroui/button";

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default function Home() {
  const { data: posts, loading, error, refetch } = useFetch<Post[]>({
    fetchFunction: getPosts,
    initialData: null, // 改为 null，不是空数组
  });

  // 处理搜索
  const handleSearch = (searchTerm: string) => {
    console.log('搜索:', searchTerm);
  };

  // 加载状态
  if (loading) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <SearchInput />
        <div className="w-full columns-2 md:columns-3 lg:columns-4 *:mb-4">
          {/* 显示骨架屏 */}
          {[...Array(8)].map((_, index) => (
            <PostCard key={index} isLoading />
          ))}
        </div>
      </section>
    );
  }

  // 错误状态
  if (error) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="w-full flex flex-col items-center justify-center h-64">
          <div className="text-lg text-red-500 mb-2">加载失败</div>
          <div className="text-gray-600 mb-4">{error.message}</div>
          <Button
            onPress={() => refetch()}
            color="primary"
            variant="solid"
            className="mt-4"
          >
            重新加载
          </Button>
        </div>
      </section>
    );
  }

  // 没有数据的情况
  if (posts?.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="w-full flex flex-col items-center justify-center h-64">
          <div className="text-lg text-gray-500 mb-4">暂无数据</div>
          <Button
            onPress={() => refetch()}
            color="primary"
            variant="flat"
          >
            刷新数据
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <SearchInput />

      <div className="w-full columns-2 md:columns-3 lg:columns-4 *:mb-4">
        {posts?.slice(0, 20).map((post) => (
          <PostCard
            key={post.id}
            userId={post.userId}
            title={post.title}
            content={post.body}
          />
        ))}
      </div>
    </section>
  );
}