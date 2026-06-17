import { redirect } from "next/navigation";
import { createProject } from "@/lib/actions/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewProjectPage() {
  async function handleCreate(formData: FormData) {
    "use server";
    const project = await createProject(formData);
    redirect(`/projects/${project.id}`);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Projects
      </Link>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl gradient-text">Create New Project</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input id="title" name="title" placeholder="e.g., The Legend of Azure" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Brief description of your novel or webtoon..."
                rows={4}
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Link href="/projects">
                <Button type="button" variant="ghost">Cancel</Button>
              </Link>
              <Button type="submit" variant="gradient">Create Project</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
