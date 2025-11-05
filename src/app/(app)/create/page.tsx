import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CreateScenarioPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageHeader title="Create a Custom Scenario" />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Designer</CardTitle>
              <CardDescription>
                Craft your own cultural challenge to practice or share with others. Provide the details for your custom scenario below.
              </CardDescription>
            </CardHeader>
            <form>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Scenario Title</Label>
                  <Input id="title" placeholder="e.g., Dinner Invitation in France" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Scenario Description</Label>
                  <Textarea id="description" placeholder="Describe the situation and the characters involved." rows={4}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="question">Core Question</Label>
                  <Textarea id="question" placeholder="What is the key question or decision the user must make?" rows={2}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="culturalContext">Cultural Context</Label>
                  <Textarea id="culturalContext" placeholder="Explain the relevant cultural nuances and potential pitfalls." rows={3}/>
                </div>
              </CardContent>
              <CardFooter>
                <Button>Submit for Review</Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
