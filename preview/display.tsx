import {
  Alert, Avatar, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Progress, Separator,
} from "../src"

const picture = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><circle cx='20' cy='20' r='14' fill='orange'/></svg>"

export function Display() {
  return (
    <section className="flex w-96 flex-col gap-6">
      <div className="flex gap-2">
        <Badge>Badge</Badge>
        <Badge variant="secondary">Badge</Badge>
        <Badge variant="destructive">Badge</Badge>
        <Badge variant="outline">Badge</Badge>
      </div>
      <div className="flex gap-2">
        <Avatar name="Priya Joshi" initials="PJ" />
        <Avatar name="Sam Lee" initials="SL" src={picture} />
      </div>
      <Separator />
      <div className="flex h-6 gap-3">
        Docs
        <Separator orientation="vertical" />
        Source
      </div>
      <Alert title="Alert Title">This is the alert description to shows some information.</Alert>
      <Alert variant="destructive" title="Alert Title">This is the alert description to shows some information.</Alert>
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>Main Content</CardContent>
        <CardFooter>
          <Button variant="outline" size="sm">Action</Button>
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Progress aria-label="Not started" value={0} />
      <Progress aria-label="Uploading" value={27} />
      <Progress aria-label="Done" value={100} />
    </section>
  )
}
