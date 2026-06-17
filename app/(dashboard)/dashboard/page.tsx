import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { projects, chapters, characters } from "@/lib/db/schema";
import { eq, sql, inArray } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, BookOpen, Users, Image, Folder } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;

  const userProjects = await db.query.projects.findMany({
    where: eq(projects.userId, userId),
    orderBy: (projects, { desc }) => [desc(projects.createdAt)],
    limit: 5,
  });

  const projectIds = userProjects.map((p) => p.id);

  const chapterCount = projectIds.length
    ? await db
        .select({ count: sql<number>`count(*)`.mapWith(Number) })
        .from(chapters)
        .where(inArray(chapters.projectId, projectIds))
        .then((r) => r[0].count)
    : 0;

  const characterCount = projectIds.length
    ? await db
        .select({ count: sql<number>`count(*)`.mapWith(Number) })
        .from(characters)
        .where(inArray(characters.projectId, projectIds))
        .then((r) => r[0].count)
    : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Studio Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {session.user?.name?.split(" ")[0] || "Creator"}. Manage your manhwa projects.
          </p>
        </div>
        <Link href="/projects/new">
          <Button variant="gradient" className="gap-2">
            <Sparkles className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Projects" value={userProjects.length} icon={<Folder className="h-5 w-5" />} />
        <StatCard title="Chapters" value={chapterCount} icon={<BookOpen className="h-5 w-5" />} />
        <StatCard title="Characters" value={characterCount} icon={<Users className="h-5 w-5" />} />
        <StatCard title="Generated Panels" value="—" icon={<Image className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Folder className="h-5 w-5 text-studio-400" />
              Recent Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userProjects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No projects yet. Create your first manhwa project.</p>
                <Link href="/projects/new" className="mt-4 inline-block">
                  <Button variant="gradient">Create Project</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {userProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] transition-colors group"
                  >
                    <div>
                      <h3 className="font-medium group-hover:text-studio-300 transition-colors">{project.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                    </div>
                    <Badge variant="outline">{formatDate(project.createdAt)}</Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-studio-400" />
              Quick Start
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Turn your novel into a webtoon in 4 steps:
            </p>
            <ol className="space-y-3 text-sm">
              {[
                "Create a new project",
                "Add character references",
                "Import a novel chapter",
                "Generate storyboard & panels",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-studio-600 text-xs font-medium text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="glass-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio-500/20 text-studio-300">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
