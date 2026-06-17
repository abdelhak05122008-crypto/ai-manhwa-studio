import { notFound } from "next/navigation";
import { getProject } from "@/lib/actions/projects";
import { getProjectChapters } from "@/lib/actions/chapters";
import { getProjectCharacters } from "@/lib/actions/characters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Users, Plus, Sparkles, ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/utils";
import { CreateChapterForm } from "@/components/forms/create-chapter-form";
import { CreateCharacterForm } from "@/components/forms/create-character-form";

interface ProjectPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const id = parseInt(projectId);
  const project = await getProject(id).catch(() => notFound());
  const chapters = await getProjectChapters(id);
  const characters = await getProjectCharacters(id);

  return (
    <div className="space-y-8 animate-fade-in">
      <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Projects
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">{project.title}</h1>
          <p className="text-muted-foreground mt-1 max-w-2xl">{project.description || "No description"}</p>
        </div>
        <Badge variant="outline" className="self-start md:self-auto">
          {formatDate(project.createdAt)}
        </Badge>
      </div>

      <Tabs defaultValue="chapters" className="space-y-6">
        <TabsList className="bg-white/5">
          <TabsTrigger value="chapters" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Chapters ({chapters.length})
          </TabsTrigger>
          <TabsTrigger value="characters" className="gap-2">
            <Users className="h-4 w-4" />
            Characters ({characters.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chapters" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {chapters.length === 0 ? (
                <Card className="glass-card">
                  <CardContent className="py-12 text-center">
                    <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium">No chapters yet</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Import your first chapter to begin AI analysis.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                chapters.map((chapter) => (
                  <Link key={chapter.id} href={`/chapters/${chapter.id}/storyboard`}>
                    <Card className="glass-card hover:border-studio-500/30 transition-all duration-300 group mb-4">
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium group-hover:text-studio-300 transition-colors">
                              Chapter {chapter.chapterNumber}: {chapter.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                              {chapter.content.slice(0, 120)}...
                            </p>
                          </div>
                          <Badge variant={chapter.status === "completed" ? "success" : "processing"}>
                            {chapter.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              )}
            </div>

            <div>
              <CreateChapterForm projectId={id} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="characters" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {characters.length === 0 ? (
                <Card className="glass-card sm:col-span-2">
                  <CardContent className="py-12 text-center">
                    <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium">No characters yet</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Add character references to maintain visual consistency.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                characters.map((character) => (
                  <Card key={character.id} className="glass-card overflow-hidden">
                    <div className="aspect-[4/3] relative bg-black/50">
                      {character.referenceImageUrl ? (
                        <Image
                          src={character.referenceImageUrl}
                          alt={character.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          <Users className="h-10 w-10" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium">{character.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{character.description}</p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            <div>
              <CreateCharacterForm projectId={id} />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
