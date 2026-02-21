import {
  Alert,
  AlertDescription,
  AlertTitle,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Progress,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
} from "@/src/ui";

export default function FeedbackTab() {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Alert</h2>
        <div className="flex max-w-xl flex-col gap-3">
          <Alert>
            <AlertTitle>デフォルト</AlertTitle>
            <AlertDescription>通常のメッセージ用のアラートです。</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>エラー</AlertTitle>
            <AlertDescription>問題が発生しました。もう一度お試しください。</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>成功</AlertTitle>
            <AlertDescription>処理が正常に完了しました。</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>注意</AlertTitle>
            <AlertDescription>実行前に内容を確認してください。</AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Progress</h2>
        <div className="flex max-w-md flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-zinc-600">25%</span>
            <Progress value={25} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-zinc-600">60%</span>
            <Progress value={60} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-zinc-600">100%</span>
            <Progress value={100} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Dialog</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">ダイアログを開く</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>タイトル</DialogTitle>
              <DialogDescription>
                これはモーダルダイアログです。オーバーレイをクリックするか閉じるボタンで閉じられます。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">キャンセル</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Sheet</h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">シートを開く（右から）</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>シートのタイトル</SheetTitle>
              <SheetDescription>横からスライドするパネルです。</SheetDescription>
            </SheetHeader>
            <p className="py-4 text-sm text-zinc-600">コンテンツをここに書けます。</p>
            <SheetFooter>
              <SheetClose asChild>
                <Button>閉じる</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Alert Dialog</h2>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">削除する</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>本当に削除しますか？</AlertDialogTitle>
              <AlertDialogDescription>
                この操作は取り消せません。よろしければ「続行」をクリックしてください。
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel asChild>
                <Button variant="outline">キャンセル</Button>
              </AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button variant="destructive">続行</Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Skeleton</h2>
        <div className="flex max-w-md flex-col gap-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-20 w-full" />
          <div className="flex gap-3">
            <Skeleton className="h-16 w-16 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
