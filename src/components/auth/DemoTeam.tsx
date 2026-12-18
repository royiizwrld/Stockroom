import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoUpgradeDialog } from "./DemoUpgradeDialog";

export function DemoTeam() {
  const [action, setAction] = useState<string | null>(null);
  return <>
    <PageHeader title="Team & workspace" subtitle="Sample workspace · Guest access" />
    <Card><CardHeader><CardTitle className="text-base">Your sample workspace</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">Explore inventory freely. With a full account, you can save your own workspace and invite teammates as Admin, Manager, Staff or Viewer.</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setAction("create a workspace")}>Create workspace</Button>
          <Button variant="outline" onClick={() => setAction("rename a workspace")}>Rename workspace</Button>
          <Button variant="outline" onClick={() => setAction("invite your team")}>Invite member</Button>
          <Button variant="outline" onClick={() => setAction("manage team permissions")}>Manage roles & price visibility</Button>
        </div>
      </CardContent></Card>
    <Card className="mt-6"><CardHeader><CardTitle className="text-base">Workspace administration</CardTitle></CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setAction("delete a workspace")}>Delete workspace permanently</Button>
        <Button variant="outline" onClick={() => setAction("manage your account")}>Delete my account</Button>
      </CardContent></Card>
    <DemoUpgradeDialog open={action !== null} onOpenChange={(v) => { if (!v) setAction(null); }} action={action ?? undefined} />
  </>;
}