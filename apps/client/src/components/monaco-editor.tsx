import {useState} from "react";
import Editor, {EditorProps} from "@monaco-editor/react";
import {merge, omit} from "lodash";
import LanguageMenu from "./LanguageMenu";
import {Flex} from "@radix-ui/themes";

type VscodeLikeEditorProps = {editorProps?: EditorProps};

const VSCodeLikeEditor = ({editorProps}: VscodeLikeEditorProps) => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");

  return (
    <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
      <Flex justify="end" style={{padding: "10px", background: "#1e1e1e"}}>
        <LanguageMenu
          value={language}
          onChange={setLanguage}
          readOnly={!!editorProps?.options?.readOnly}
        />
      </Flex>
      <Editor
        {...merge(
          {
            height: "100%",
            language: language,
            value: code,
            theme: "vs-dark",
            onChange: (value: string) => setCode(value || ""),
            options: {
              minimap: {enabled: true},
              fontSize: 14,
              wordWrap: "on",
              automaticLayout: true,
              "semanticHighlighting.enabled": true,
              autoClosingBrackets: "languageDefined",
              autoIndent: "full",
              codeLens: true,
              cursorBlinking: "expand",
              detectIndentation: true,
              inDiffEditor: true,
              quickSuggestions: true,
            },
          } as EditorProps,
          omit(editorProps, "language")
        )}
      />
    </div>
  );
};

export default VSCodeLikeEditor;
