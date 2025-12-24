import {Select} from "@radix-ui/themes";
import {languageMap} from "../uitls/lang";

type LangMenuProps = {
  value?: string;
  onChange: (x: string) => void;
  readOnly?: boolean;
};

function LanguageMenu({onChange, value, readOnly}: LangMenuProps) {
  return (
    <Select.Root
      size="1"
      disabled={readOnly}
      onValueChange={onChange}
      defaultValue={value || "default"}>
      <Select.Trigger />
      <Select.Content>
        <Select.Item value="default">Select Language</Select.Item>
        {Object.keys(languageMap).map((i) => (
          <Select.Item key={i} value={i}>
            {languageMap[i as keyof typeof languageMap]}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export default LanguageMenu;
