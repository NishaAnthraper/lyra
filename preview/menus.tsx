import {
  Accordion, AccordionItem, AccordionPanel, AccordionTrigger, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, ContextMenu, ContextMenuTrigger, DropdownMenu, DropdownMenuTrigger, Menubar, MenubarMenu, MenubarTrigger, MenuCheckboxItem, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuSub, MenuSubContent, MenuSubTrigger, Pagination, Tabs, TabsList, TabsPanel, TabsTab,
  Button,
} from "../src"

export function Menus() {
  return (
    <section aria-label="Menus and navigation" className="flex w-128 flex-col items-start gap-6">
      <Accordion className="w-full" defaultValue={["one"]}>
        <AccordionItem value="one">
          <AccordionTrigger>What is a micro-interaction?</AccordionTrigger>
          <AccordionPanel>Micro-interactions are events which have one main task.</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>Where are they found?</AccordionTrigger>
          <AccordionPanel>All over your device and within apps.</AccordionPanel>
        </AccordionItem>
      </Accordion>
      <Tabs defaultValue="account">
        <TabsList aria-label="Settings">
          <TabsTab value="account">Account</TabsTab>
          <TabsTab value="password">Password</TabsTab>
        </TabsList>
        <TabsPanel value="account">Account settings</TabsPanel>
        <TabsPanel value="password">Password settings</TabsPanel>
      </Tabs>
      <Breadcrumb aria-label="Breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#home">Home</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Pagination aria-label="Pagination" previousLabel="Previous" nextLabel="Next" pageCount={10} />
      <Menubar aria-label="Application">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenuContent>
            <MenuItem shortcut="⌘N">New tab</MenuItem>
            <MenuItem>New window</MenuItem>
          </MenuContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenuContent>
            <MenuItem shortcut="⌘Z">Undo</MenuItem>
          </MenuContent>
        </MenubarMenu>
      </Menubar>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuLabel>My account</MenuLabel>
            <MenuItem shortcut="⇧⌘P">Profile</MenuItem>
            <MenuItem disabled>Billing</MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuCheckboxItem value="toolbar" defaultChecked>Show toolbar</MenuCheckboxItem>
          <MenuRadioGroup defaultValue="top">
            <MenuRadioItem value="top">Top</MenuRadioItem>
            <MenuRadioItem value="bottom">Bottom</MenuRadioItem>
          </MenuRadioGroup>
          <MenuSub>
            <MenuSubTrigger inset>More</MenuSubTrigger>
            <MenuSubContent>
              <MenuItem>Invite people</MenuItem>
            </MenuSubContent>
          </MenuSub>
        </MenuContent>
      </DropdownMenu>
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-dashed border-border p-6 text-sm">
          Right-click here
        </ContextMenuTrigger>
        <MenuContent aria-label="Page actions">
          <MenuItem inset>Back</MenuItem>
          <MenuItem inset>Reload</MenuItem>
        </MenuContent>
      </ContextMenu>
    </section>
  )
}
