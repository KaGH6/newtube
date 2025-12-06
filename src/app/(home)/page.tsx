import { HydrateClient, trpc } from "@/trpc/server";
import { HomeView } from "@/modules/home/ui/views/home-view";

export const dynamic = "force-dynamic";

// interface PageProps {
//   searchParams: Promise<[
//     categoryId?: string;
//   ]>
// };
interface PageProps {
  searchParams?: {
    categoryId?: string;
  };
}

const Page = async ({ searchParams }: PageProps) => {
  // const { categoryId } = await searchParams;
  const categoryId = searchParams?.categoryId;

  void trpc.categories.getMany.prefetch();

  return (
    <HydrateClient>
      <HomeView categoryId={categoryId} />
    </HydrateClient>
  );
};

export default Page;
