import {
  Checkbox,
  Input,
  Label,
  RadioGroup,
  RadioItem,
  Select,
  Slider,
  Switch,
  Textarea,
} from "@/src/ui";

export default function InputTab() {
  return (
    <div className="mt-6 flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Input / Label</h2>
        <div className="flex max-w-md flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="sample-input">ラベル（Input）</Label>
            <Input id="sample-input" placeholder="プレースホルダー" />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Select</h2>
        <div className="flex max-w-md flex-col gap-2">
          <Label htmlFor="sample-select">選択肢</Label>
          <Select id="sample-select">
            <option value="">選んでください</option>
            <option value="a">オプション A</option>
            <option value="b">オプション B</option>
            <option value="c">オプション C</option>
          </Select>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Slider</h2>
        <div className="flex max-w-md flex-col gap-2">
          <Label>スライダー</Label>
          <Slider defaultValue={50} min={0} max={100} />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">RadioGroup</h2>
        <RadioGroup name="sample-radio">
          <RadioItem value="opt1" label="選択肢 1" />
          <RadioItem value="opt2" label="選択肢 2" />
          <RadioItem value="opt3" label="選択肢 3" defaultChecked />
        </RadioGroup>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Textarea</h2>
        <div className="flex max-w-md flex-col gap-2">
          <Label htmlFor="sample-textarea">ラベル（Textarea）</Label>
          <Textarea id="sample-textarea" placeholder="複数行の入力欄です。" rows={4} />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-black">Checkbox / Switch</h2>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Checkbox id="cb1" />
            <Label htmlFor="cb1">チェックボックス 1</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="cb2" defaultChecked />
            <Label htmlFor="cb2">チェックボックス 2（初期チェック）</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch />
            <Label>スイッチ（オフ）</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch defaultChecked />
            <Label>スイッチ（オン）</Label>
          </div>
        </div>
      </section>
    </div>
  );
}
