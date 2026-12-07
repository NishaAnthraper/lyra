import {
  Button, Calendar, Carousel, CarouselItem, Combobox, Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput,
  CommandItem, CommandList, DatePicker, InputOTP, ScrollArea, Select, SelectGroup, SelectItem, SelectLabel, Slider, Table,
  TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow, toast, Toaster, Toggle, ToggleGroup,
} from "../src"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "grape", label: "Grape" },
]

export function Complex() {
  return (
    <section aria-label="Complex components" className="flex w-128 flex-col items-start gap-6">
      <div className="flex w-72 flex-col gap-4">
        <Select label="Fruit" placeholder="Select option" helpText="Help Text">
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
        </Select>
        <Combobox label="Favourite" options={fruits} placeholder="Pick a fruit" searchLabel="Search fruits" emptyMessage="No fruit found." />
        <DatePicker label="Due date" placeholder="Pick a date" locale="en-US" defaultValue="2026-03-13" />
      </div>
      <Command>
        <CommandInput aria-label="Search commands" placeholder="Search commands" />
        <CommandEmpty>No commands found.</CommandEmpty>
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>Suggestions</CommandGroupLabel>
            <CommandItem value="new" shortcut="⌘N">New file</CommandItem>
            <CommandItem value="open">Open file</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <Calendar aria-label="Stay" mode="range" locale="en-US" defaultValue={["2026-03-13", "2026-03-19"]} />
      <Table>
        <TableHeader>
          <TableRow><TableHead>Invoice</TableHead><TableHead>Amount</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          <TableRow><TableCell>INV001</TableCell><TableCell>$250</TableCell></TableRow>
          <TableRow><TableCell>INV002</TableCell><TableCell>$150</TableCell></TableRow>
        </TableBody>
        <TableFooter>
          <TableRow><TableCell>Total</TableCell><TableCell>$400</TableCell></TableRow>
        </TableFooter>
      </Table>
      <Carousel aria-label="Numbers" previousLabel="Previous slide" nextLabel="Next slide" className="w-96">
        <CarouselItem><span className="text-xl font-semibold">1</span></CarouselItem>
        <CarouselItem><span className="text-xl font-semibold">2</span></CarouselItem>
      </Carousel>
      <Slider thumbLabels={["Volume"]} defaultValue={50} />
      <Slider thumbLabels={["Lowest price", "Highest price"]} defaultValue={[20, 80]} />
      <div className="flex gap-3">
        <Toggle defaultPressed>Bold</Toggle>
        <Toggle variant="outline" size="sm">Italic</Toggle>
        <Toggle size="lg" disabled>Underline</Toggle>
        <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
          <Toggle value="left" variant="outline">Left</Toggle>
          <Toggle value="right" variant="outline">Right</Toggle>
        </ToggleGroup>
      </div>
      <InputOTP label="Verification code" helpText="Help Text" />
      <ScrollArea aria-label="Release notes" className="h-24 w-60 rounded-md border border-solid border-border">
        <div className="p-3">{Array.from({ length: 12 }, (_, i) => <div key={i}>Version 1.{12 - i}</div>)}</div>
      </ScrollArea>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => toast("Event created", { description: "Friday at 10:00", action: { label: "Undo", onAction: () => {} } })}>Show toast</Button>
        <Button variant="outline" onClick={() => { toast.success("Saved"); toast.info("Heads up"); toast.warning("Almost full"); toast.error("Upload failed") }}>Show all types</Button>
      </div>
      <Toaster aria-label="Notifications" richColors />
    </section>
  )
}
