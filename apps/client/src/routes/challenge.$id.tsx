// routes/challenge/$id.tsx
import {Box, Flex, Avatar, IconButton, Heading} from "@radix-ui/themes";
import {createFileRoute} from "@tanstack/react-router";
import {Cross2Icon} from "@radix-ui/react-icons";
import VSCodeLikeEditor from "../components/monaco-editor";

export const Route = createFileRoute("/challenge/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  // Sample question data
  const question = {
    title: "Two Sum Problem",
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

Example:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].`,
    initialCode: {
      javascript: "function twoSum(nums, target) {\n  // Your code here\n};",
      python: "def twoSum(nums, target):\n    # Your code here\n    pass",
      java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n    }\n}",
    },
  };

  return (
    <Box
      style={{
        // width: "100vw",
        height: "100dvh",
        overflow: "hidden",
        backgroundColor: "#1e1e1e",
      }}>
      <Flex style={{height: "100%"}}>
        {/* Left Zone - Editor (60%) */}
        <Box style={{width: "60%", height: "100%"}}>
          <Box>
            <Heading>User's Challenge</Heading>
          </Box>
          <VSCodeLikeEditor
            editorProps={{
              language: "javascript",
              value: question.initialCode.javascript,
              options: {},
            }}
          />
        </Box>

        {/* Right Zone (40%) */}
        <Box
          style={{
            width: "40%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderLeft: "1px solid #333",
          }}>
          {/* Top Section - Avatar (20%) */}
          <Box
            style={{
              height: "20%",
              padding: "16px",
              position: "relative",
              borderBottom: "1px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#252526",
            }}>
            <Avatar
              size="5"
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop"
              fallback="VS"
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                border: "3px solid #4f46e5",
              }}
            />

            {/* Close Button */}
            <IconButton
              size="3"
              variant="soft"
              color="red"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                cursor: "pointer",
              }}
              onClick={() => window.history.back()}>
              <Cross2Icon width="18" height="18" />
            </IconButton>
          </Box>

          {/* Bottom Section - Question (80%) */}
          <Box
            style={{
              height: "80%",
              padding: "24px",
              overflow: "auto",
              color: "#e0e0e0",
            }}>
            <h2
              style={{
                marginTop: 0,
                marginBottom: "16px",
                color: "#ffffff",
                fontSize: "20px",
                fontWeight: "600",
              }}>
              {question.title}
            </h2>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
                lineHeight: "1.5",
                marginBottom: "24px",
                backgroundColor: "#252526",
                padding: "16px",
                borderRadius: "6px",
              }}>
              {question.description}
            </pre>

            <h3
              style={{
                marginTop: "24px",
                marginBottom: "12px",
                color: "#ffffff",
                fontSize: "16px",
                fontWeight: "500",
              }}>
              Starter Code
            </h3>

            <Box
              style={{
                height: "200px",
                border: "1px solid #333",
                borderRadius: "6px",
                overflow: "hidden",
              }}>
              <VSCodeLikeEditor
                editorProps={{
                  height: "100%",
                  language: "javascript",
                  value: question.initialCode.javascript,
                  options: {
                    readOnly: true,
                    minimap: {enabled: false},
                    fontSize: 13,
                    lineNumbers: "off",
                    scrollBeyondLastLine: false,
                    renderLineHighlight: "none",
                    overviewRulerLanes: 0,
                    hideCursorInOverviewRuler: true,
                    glyphMargin: false,
                    folding: false,
                    lineNumbersMinChars: 0,
                    wordWrap: "on",
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
}
