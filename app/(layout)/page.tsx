'use client'
import PostCard from "@/UI/Posts/PostCard";
import SearchInput from "@/UI/SearchInput";
import { useFetch } from "@/hooks/useFetch"; // 导入我们创建的 hook
import { getPosts } from "@/api-utils/services/posts";
import { Button } from "@heroui/button";
// 定义 Post 数据类型
interface Post {
  id: number;
  userId: number;
  title: string;
  body: string; // 对应 content prop
}

export default function Home() {
  // 使用 useFetch hook
  const { data: posts, loading, error, refetch } = useFetch<Post[]>({
    fetchFunction: getPosts,
    initialData: [],
  });

  // 处理搜索
  const handleSearch = (searchTerm: string) => {
    // 这里可以实现搜索逻辑
    console.log('搜索:', searchTerm);
    // 如果需要根据搜索重新获取数据：
    // refetch();
  };

  // 加载状态
  if (loading) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">

        <div className="w-full columns-2 md:columns-3 lg:columns-4 *:mb-4">
          {/* TODO: Add search/pagination functionality */}
          {posts.slice(0, 8).map(() => ( // 只显示前20个
            <PostCard isLoading
            />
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
          <div className="text-lg text-red-500">错误: {error.message}</div>
          <Button
            onPress={() => refetch()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            重新加载
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <SearchInput />

      {(!posts || posts.length === 0) ? (
        <div className="w-full flex justify-center items-center h-64">
          <div className="text-lg text-gray-500">暂无数据</div>
        </div>
      ) : (
        <div className="w-full columns-2 md:columns-3 lg:columns-4 *:mb-4">
          {/* TODO: Add search/pagination functionality */}
          {posts.slice(0, 20).map((post) => ( // 只显示前20个
            <PostCard
              key={post.id}
              userId={post.userId}
              title={post.title}
              content={post.body}
            />
          ))}
        </div>
      )}
    </section>
  );
}