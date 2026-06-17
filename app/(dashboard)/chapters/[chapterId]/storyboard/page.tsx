import { notFound } from "next/navigation";
import { getChapter } from "@/lib/actions/chapters";
import { getChapterScenes } from "@/lib/actions/scenes";
import { getProjectCharacters } from "@/lib/actions/characters";
import { StoryboardViewer } from "@/components/storyboard/storyboard-viewer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface StoryboardPageProps {
  params: Promise<{ chapterId: string }>;
}

export default async function StoryboardPage({ params }: StoryboardPageProps) {
  const { chapterId } = await params;
  const id = parseInt(chapterId);
  const chapter = await getChapter(id).catch(() => notFound());
  const scenes = await getChapterScenes(id);
  const characters = await getProjectCharacters(chapter.projectId);

  return (
    <div className="space-y-6 animate-fade-in">
      <Link
        href={`/projects/${chapter.projectId}`}
        className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Project
      </Link>

      <StoryboardViewer chapter={chapter} scenes={scenes} characters={characters} />
    </div>
  );
}
