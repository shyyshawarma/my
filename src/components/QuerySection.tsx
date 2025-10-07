import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 🔑 Insert your Gemini API key here
const GEMINI_API_KEY = "AIzaSyAmAVy3etJuhpaP34WJ6Gkq9NnNzbe3w9k";

const QuerySection = () => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!query.trim()) {
      toast({
        title: "Query Required",
        description: "Please enter a geological query to analyze.",
        variant: "destructive",
      });
      return;
    }

    if (!GEMINI_API_KEY) {
      toast({
        title: "API Key Missing",
        description: "Gemini API key is not set in the code.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse(null);

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const planningPrompt = `
      You are a Mine Geotechnical Specialist responding to a query from a field worker.

      USER QUERY: "${query}"

      TASK: Generate a simple "INVESTIGATE" plan. The output must be a clean JSON object with clear steps for the worker and the responsible team.

      STRICT JSON OUTPUT FORMAT:
      {
        "responseTitle": "Investigation Plan Initiated",
        "summary": "Received query regarding '${query}'. An investigation plan has been created.",
        "immediateActionsForWorker": [
          "Do not approach the area of concern.",
          "Maintain a safe distance and await further instructions.",
          "Confirm your location via radio."
        ],
        "actionsForGeotechnicalTeam": [
          { "action": "Review the submitted query and any associated images immediately.", "responsible": "Lead Geologist" },
          { "action": "Dispatch a field inspector or drone for visual confirmation within the hour.", "responsible": "Geotechnical Team" },
          { "action": "Correlate the observation with sensor data from the reported area.", "responsible": "Control Room" }
        ]
      }
      Do NOT add any introductory text or markdown.
      `;

      const result = await model.generateContent(planningPrompt);
      const text = result.response.text();

      // Extract JSON portion from Gemini output
      const match = text.match(/\{[\s\S]*\}/);
      const jsonData = match ? JSON.parse(match[0]) : { raw: text };

      setResponse(jsonData);

      toast({
        title: "Analysis Complete",
        description: "Rockfall prediction generated successfully.",
      });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      toast({
        title: "Error",
        description: "Failed to generate prediction. Check API key or input.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-4 p-6 bg-dashboard-bg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Rockfall Query System</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Enter geological parameters for real-time rockfall risk assessment
          </p>
        </div>
      </div>

      <Card className="flex-1 flex flex-col p-6 bg-dashboard-card shadow-lg">
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex-1 flex flex-col gap-3">
            <label className="text-sm font-medium text-foreground">
              Query Input
            </label>
            <Textarea
              placeholder="Enter location coordinates, geological parameters, or area description for rockfall prediction analysis..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-h-[120px] resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Generate Prediction
              </>
            )}
          </Button>

          {response && (
            <div className="flex flex-col gap-3 mt-4">
              <label className="text-sm font-medium text-foreground">
                Prediction Result
              </label>
              <Card className="p-4 bg-muted/50 border-l-4 border-l-primary space-y-3">
                <p className="font-semibold text-foreground">
                  {response.responseTitle || "Rockfall Analysis Result"}
                </p>
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {response.summary || "No summary provided."}
                </p>

                {response.immediateActionsForWorker && (
                  <div>
                    <p className="font-medium mt-2">Immediate Actions for Worker:</p>
                    <ul className="list-disc pl-6 text-sm text-foreground">
                      {response.immediateActionsForWorker.map((a: string, idx: number) => (
                        <li key={idx}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {response.actionsForGeotechnicalTeam && (
                  <div>
                    <p className="font-medium mt-2">Actions for Geotechnical Team:</p>
                    <ul className="list-disc pl-6 text-sm text-foreground">
                      {response.actionsForGeotechnicalTeam.map((a: any, idx: number) => (
                        <li key={idx}>
                          {a.action} — <span className="italic">{a.responsible}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default QuerySection;
