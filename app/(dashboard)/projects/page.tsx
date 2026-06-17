import { redirect } from "next/navigation";
import { getUserProjects } from "@/lib/actions/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Plus } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default async function ProjectsPage() {
  const projects = await getUserProjects();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Projects</h1>
          <p className="text-muted-foreground mt-1">Organize your novels and manhwa chapters.</p>
        </div>
        <Link href="/projects/new">
          <Button variant="gradient" className="gap-2">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="py-16 text-center">
            <FolderOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No projects yet</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Create a project to start importing chapters and generating panels.
            </p>
            <Link href="/projects/new">
              <Button variant="gradient">Create Your First Project</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="glass-card h-full hover:border-studio-500/30 transition-all duration-300 group">
                <CardHeader>
                  <CardTitle className="group-hover:text-studio-300 transition-colors line-clamp-1">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {project.description || "No description"}
                  </p>
                  <Badge variant="outline">{formatDate(project.createdAt)}</Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
