import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AspectRatio,
  Avatar,
  AvatarFallback,
  Badge,
  Blockquote,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Code,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  HoverCard,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Pre,
  ScrollArea,
  Separator,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
} from "@/src/ui";

export default function DisplayTab() {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Button</h2>
        <div className="flex flex-wrap gap-3">
          <Button className="border border-black bg-black text-white">デフォルト</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Toggle</h2>
        <div className="flex flex-wrap gap-2">
          <Toggle>オフ</Toggle>
          <Toggle pressed>オン</Toggle>
          <Toggle variant="outline">Outline</Toggle>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Badge</h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Tooltip</h2>
        <div className="flex flex-wrap gap-4">
          <Tooltip content="ホバーで表示">
            <Button variant="outline">ホバーしてね</Button>
          </Tooltip>
          <Tooltip content="右に表示" side="right">
            <Button variant="secondary">Right</Button>
          </Tooltip>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Card</h2>
        <div className="flex flex-wrap gap-4">
          <Card className="w-[280px]">
            <CardHeader>
              <CardTitle>カードタイトル</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600">
                カードの本文です。説明や補足をここに書けます。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Avatar</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar>
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>山田</AvatarFallback>
          </Avatar>
          <Avatar className="h-14 w-14">
            <AvatarFallback className="text-lg">大</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Separator</h2>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-zinc-600">横方向の区切り線</p>
          <Separator />
          <div className="flex h-8 items-center gap-2">
            <span className="text-sm">左</span>
            <Separator orientation="vertical" />
            <span className="text-sm">中央</span>
            <Separator orientation="vertical" />
            <span className="text-sm">右</span>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Accordion</h2>
        <Accordion defaultValue="item-1" className="max-w-xl">
          <AccordionItem value="item-1">
            <AccordionTrigger value="item-1">アコーディオン 1</AccordionTrigger>
            <AccordionContent value="item-1">
              開閉できるコンテンツです。クリックで展開・折りたたみできます。
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger value="item-2">アコーディオン 2</AccordionTrigger>
            <AccordionContent value="item-2">
              2つ目のパネル。単一選択なので1つだけ開きます。
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Collapsible</h2>
        <Collapsible defaultOpen className="max-w-xl space-y-2">
          <CollapsibleTrigger asChild>
            <Button variant="outline">開閉トリガー</Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-600">
              折りたたみ可能な単一ブロックです。クリックで表示・非表示を切り替えられます。
            </p>
          </CollapsibleContent>
        </Collapsible>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Popover</h2>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">ポップオーバーを開く</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p className="text-sm">
              クリックで開くポップオーバーです。外側をクリックすると閉じます。
            </p>
          </PopoverContent>
        </Popover>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Hover Card</h2>
        <HoverCard
          content={
            <div className="text-sm">
              <p className="font-medium">ホバーカード</p>
              <p className="text-zinc-500">マウスを乗せると表示されます。</p>
            </div>
          }
        >
          <Button variant="outline">ホバーしてね</Button>
        </HoverCard>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Toggle Group</h2>
        <div className="flex flex-col gap-4">
          <ToggleGroup type="single" defaultValue="center">
            <ToggleGroupItem value="left">左</ToggleGroupItem>
            <ToggleGroupItem value="center">中央</ToggleGroupItem>
            <ToggleGroupItem value="right">右</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="multiple" defaultValue={["bold"]}>
            <ToggleGroupItem value="bold">B</ToggleGroupItem>
            <ToggleGroupItem value="italic">I</ToggleGroupItem>
            <ToggleGroupItem value="underline">U</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Pagination</h2>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Table</h2>
        <Table className="max-w-xl">
          <TableHeader>
            <TableRow>
              <TableHead>名前</TableHead>
              <TableHead>種別</TableHead>
              <TableHead>備考</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>サンプル A</TableCell>
              <TableCell>表示系</TableCell>
              <TableCell>カードやバッジなど</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>サンプル B</TableCell>
              <TableCell>入力系</TableCell>
              <TableCell>フォーム要素</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Breadcrumb</h2>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">ホーム</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">コンポーネント</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>表示系</BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Blockquote</h2>
        <Blockquote>
          これは引用ブロックです。重要な説明や引用文を目立たせて表示できます。
        </Blockquote>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">ScrollArea</h2>
        <ScrollArea className="h-32 w-full max-w-md rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
          <p className="text-sm text-zinc-600">
            スクロール可能なエリアです。長いコンテンツを一定の高さに収めたいときに使います。
            行がたくさんあってもこの枠内でスクロールできます。
            <br />
            2行目。3行目。4行目。5行目。6行目。7行目。8行目。9行目。10行目。
          </p>
        </ScrollArea>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">AspectRatio</h2>
        <div className="flex max-w-md flex-col gap-2">
          <AspectRatio ratio={16 / 9} className="rounded-md bg-zinc-200 dark:bg-zinc-800">
            <div className="flex h-full items-center justify-center text-sm text-zinc-500">
              16:9
            </div>
          </AspectRatio>
          <AspectRatio ratio={1} className="rounded-md bg-zinc-200 dark:bg-zinc-800">
            <div className="flex h-full items-center justify-center text-sm text-zinc-500">1:1</div>
          </AspectRatio>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Code</h2>
        <div className="flex max-w-xl flex-col gap-2">
          <p className="text-sm text-zinc-600">
            インライン: <Code>const x = 1;</Code> や <Code>className</Code>
          </p>
          <Pre>
            <code>{`function hello() {\n  console.log("Hello");\n}`}</code>
          </Pre>
        </div>
      </section>
    </div>
  );
}
