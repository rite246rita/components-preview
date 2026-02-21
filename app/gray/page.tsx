"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/ui";
import { useRouter } from "next/navigation";
import DisplayTab from "../_tab-content/display-tab";
import FeedbackTab from "../_tab-content/feedback-tab";
import InputTab from "../_tab-content/input-tab";

export default function GrayPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-500 font-sans">
      <div className="flex w-full justify-start p-8">
        <button
          onClick={() => router.push("/")}
          className="rounded-md bg-black px-4 py-2 text-white"
        >
          戻る
        </button>
      </div>
      <div className="container flex flex-1 flex-col bg-gray-300 p-6">
        <h1 className="text-3xl font-bold text-black">Gray Page</h1>
        <p className="mt-1 text-zinc-600">shadcn 風 UI コンポーネントのサンプル一覧</p>

        <Tabs defaultValue="display" className="mt-6 w-full flex-1">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="display">表示系</TabsTrigger>
            <TabsTrigger value="input">入力系</TabsTrigger>
            <TabsTrigger value="feedback">フィードバック系</TabsTrigger>
          </TabsList>

          <TabsContent value="display">
            <DisplayTab />
          </TabsContent>

          <TabsContent value="input">
            <InputTab />
          </TabsContent>

          <TabsContent value="feedback">
            <FeedbackTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
