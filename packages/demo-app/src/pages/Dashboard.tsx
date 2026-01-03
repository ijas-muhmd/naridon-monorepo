import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from 'ui-components/src/components/ui/dialog'
import { Button } from 'ui-components/src/components/ui/button'
import { Card } from 'ui-components/src/components/ui/card'
import { Input } from 'ui-components/src/components/ui/input'
import { Label } from 'ui-components/src/components/ui/label'
import { Checkbox } from 'ui-components/src/components/ui/checkbox'
import { Alert, AlertDescription } from 'ui-components/src/components/ui/alert'
import { AlertCircle, Check, ArrowRight, Info } from 'lucide-react'

export function Dashboard() {
  const [modelsModalOpen, setModelsModalOpen] = useState(false)
  const [brandName, setBrandName] = useState("Never Summer")
  const [pendingFixes] = useState(91) // Mock data to match Polaris
  const [selectedModels, setSelectedModels] = useState<string[]>([
    "perplexity-sonar",
    "chatgpt-search",
    "google-search-gemini",
  ])

  const AVAILABLE_MODELS = [
    { id: "perplexity-sonar", label: "Perplexity", type: "Hybrid", logo: "", disabled: false },
    { id: "chatgpt-search", label: "ChatGPT Search", type: "Hybrid", logo: "", disabled: false },
    { id: "google-search-gemini", label: "Google AI Overview", type: "Hybrid", logo: "", disabled: false },
  ]

  const handleModelsModalChange = () => {
    setModelsModalOpen(!modelsModalOpen)
  }

  const handleSaveModels = () => {
    console.log("Saving configuration:", { brandName, selectedModels })
    setModelsModalOpen(false)
  }

  const toggleModel = (id: string) => {
    setSelectedModels((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    )
  }

  return (
    <div className="Polaris-Page mx-auto py-0 px-0 min-[490px]:px-6 max-w-4xl">
      <div className="flex flex-col gap-8 w-full">
        {/* HERO HEADER - Matching Polaris structure */}
        <div className="pt-4 px-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-semibold text-gray-900">
                Welcome back, {brandName}.
              </h1>
              <Button variant="secondary" onClick={handleModelsModalChange}>
                Configure Models
        </Button>
      </div>
            <p className="text-base text-gray-600">
              Your daily briefing on AI Search Performance.
            </p>
          </div>
      </div>

        <div className="px-4">
          <div className="Polaris-Grid grid grid-cols-12 gap-4">
            {/* 1. CRITICAL ACTION - Loaded Immediately - Matching Polaris lines 394-476 */}
            <div className="Polaris-Grid__Cell w-full col-span-6 sm:col-span-6 lg:col-span-12 xl:col-span-12">
              <Card className="p-0">
                {/* Header */}
                <div
                  className="bg-white border-b border-[#e1e3e5] rounded-t-lg"
                >
                  <div className="p-4">
                    <div className="flex flex-col gap-1.5">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {pendingFixes > 0
                          ? "Attention Required"
                          : "All Systems Go"}
                      </h2>
                      <p className="text-base text-gray-600">
                        {pendingFixes > 0
                          ? `You have ${pendingFixes} unaddressed issues affecting your AI visibility. Fixing these is the fastest way to improve your score.`
                          : "Great job! You've resolved all critical issues. Enable Autopilot to maintain this state."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="p-3 rounded-full"
                        style={{
                          background:
                            pendingFixes > 0
                              ? "#fef2f2"
                              : "#f0fdf4",
                        }}
                      >
                        {pendingFixes > 0 ? (
                          <AlertCircle className={`w-5 h-5 ${pendingFixes > 0 ? "text-red-600" : "text-green-600"}`} />
                        ) : (
                          <Check className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 className="text-sm font-semibold text-gray-900">
                          {pendingFixes > 0
                            ? "Critical Fixes Waiting"
                            : "Optimized"}
                        </h3>
                        <span className="text-sm text-gray-600">
                          {pendingFixes > 0
                            ? "Meta tags & Descriptions"
                            : "Monitoring active"}
                        </span>
                      </div>
                    </div>

                    <Button
                      size="lg"
                      variant="primary"
                      icon={ArrowRight}
                      onClick={() => {
                        console.log("Navigate to fixes")
                      }}
                    >
                      {pendingFixes > 0
                        ? `Fix ${pendingFixes} Issues`
                        : "Configure Autopilot"}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={modelsModalOpen} onOpenChange={handleModelsModalChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configure Active Models</DialogTitle>
            <DialogClose />
          </DialogHeader>

          <div className="px-6 py-4">
            <div className="flex flex-col gap-4">
              <Alert className="bg-blue-50 border-blue-200">
                <Info className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-900">
                  Select the AI models you want to track. Ensure you have added
                  the necessary API keys in your environment configuration.
                </AlertDescription>
              </Alert>

              <div className="flex flex-col gap-2">
                <Label htmlFor="brand-name">Brand Name</Label>
                <Input
                  id="brand-name"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  autoComplete="off"
                />
                <p className="text-sm text-gray-600">
                  The brand name to track in sentiment analysis (e.g. 'Nike', 'Apple')
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-gray-900">
                  Hybrid (Search + AI)
                </h3>
                {AVAILABLE_MODELS.filter((m) => m.type === "Hybrid").map((model) => (
                  <div
                    key={model.id}
                    className="flex items-center gap-3 py-1"
                  >
                    <Checkbox
                      id={model.id}
                    checked={selectedModels.includes(model.id)}
                      onCheckedChange={() => toggleModel(model.id)}
                    disabled={model.disabled}
                  />
                    <Label
                      htmlFor={model.id}
                      className="text-base font-normal cursor-pointer"
                    >
                      {model.label}
                    </Label>
                </div>
              ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="secondary"
              onClick={handleModelsModalChange}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveModels}
            >
              Save Configuration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

