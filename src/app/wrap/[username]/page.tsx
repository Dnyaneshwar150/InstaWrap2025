import WrapStory from "@/components/WrapStory";

export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  return <WrapStory username={username} />;
}
