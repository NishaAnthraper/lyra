import { Checkbox, Input, Label, Radio, RadioGroup, Switch, Textarea } from "../src"

export function Forms() {
  return (
    <section id="forms" className="flex w-80 flex-col gap-6">
      <Input label="Email" placeholder="you@example.com" helpText="We only use it to sign you in." />
      <Input label="Username" defaultValue="lyra!" errorMessage="Use letters and numbers only." />
      <Input label="Disabled" defaultValue="Input value" disabled />
      <div className="flex flex-col gap-1">
        <Label htmlFor="city">Separate label</Label>
        <Input id="city" />
      </div>
      <Textarea label="Message" placeholder="Write something" />
      <Checkbox label="Accept terms" helpText="You can change this later." />
      <Checkbox label="Checked and disabled" defaultChecked disabled />
      <RadioGroup label="Plan" defaultValue="free">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
        <Radio value="team" label="Team (unavailable)" disabled />
      </RadioGroup>
      <Switch label="Show app notifications" />
      <Switch label="Weekly digest" defaultChecked />
    </section>
  )
}
