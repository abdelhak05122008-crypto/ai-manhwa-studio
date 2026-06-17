import { notFound } from "next/navigation";
import { getChapter } from "@/lib/actions/chapters";
import { getChapterExports } from "@/lib/actions/exports";
import { ExportPanel } from "@/components/export/export-panel";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ExportPageProps {
  params: Promise<{ chapterId: string }>;
}

export default async function ExportPage({ params }: ExportPageProps) {
  const { chapterId } = await params;
  const id = parseInt(chapterId);
  const chapter = await getChapter(id).catch(() => notFound());
  const exports = await getChapterExports(id);

  return (
    <div className="space-y-6 animate-fade-in">
      <Link
        href={`/chapters/${id}/storyboard`}
        className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Storyboard
      </Link>

      <ExportPanel chapter={chapter} exports={exports} />
    </div>
  );
}
