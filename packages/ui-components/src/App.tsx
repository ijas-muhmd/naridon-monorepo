import { useState } from "react"
import { Modal } from "@/components/shared/Modal"
import { Button } from "@/components/ui/button"
import { BlockStack } from "@/components/shared/BlockStack"
import { Banner } from "@/components/shared/Banner"
import { TextField } from "@/components/shared/TextField"
import { Text } from "@/components/shared/Text"
import { Checkbox } from "@/components/shared/Checkbox"

// Mock data matching Shopeec structure
const AVAILABLE_MODELS = [
  {
    id: "perplexity-sonar",
    label: "Perplexity",
    type: "Hybrid",
    logo: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64",
    disabled: false,
  },
  {
    id: "chatgpt-search",
    label: "ChatGPT Search",
    type: "Hybrid",
    logo: "https://www.google.com/s2/favicons?domain=openai.com&sz=64",
    disabled: false,
  },
  {
    id: "google-search-gemini",
    label: "Google AI Overview",
    type: "Hybrid",
    logo: "https://www.google.com/s2/favicons?domain=google.com&sz=64",
    disabled: false,
  },
]

function App() {
  const [modelsModalOpen, setModelsModalOpen] = useState(false)
  const [configBrandName, setConfigBrandName] = useState("Acme Brand")
  const [selectedModels, setSelectedModels] = useState<string[]>(["perplexity-sonar"])

  const handleSaveModels = () => {
    console.log("Saving configuration:", {
      brandName: configBrandName,
      selectedModels,
    })
    setModelsModalOpen(false)
  }

  const toggleModel = (modelId: string) => {
    setSelectedModels((prev) =>
      prev.includes(modelId)
        ? prev.filter((id) => id !== modelId)
        : [...prev, modelId]
    )
  }

  const hybridModels = AVAILABLE_MODELS.filter((m) => m.type === "Hybrid")

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          Modal Component Demo
        </h1>
        <p className="text-gray-600 mb-6">
          Click the button below to open the Configure Active Models modal.
        </p>

        <Button onClick={() => setModelsModalOpen(true)}>
          Configure Active Models
        </Button>

        <Modal
          open={modelsModalOpen}
          onClose={() => setModelsModalOpen(false)}
          title="Configure Active Models"
          primaryAction={{
            content: "Save Configuration",
            onAction: handleSaveModels,
          }}
          secondaryActions={[
            {
              content: "Cancel",
              onAction: () => setModelsModalOpen(false),
            },
          ]}
        >
          <Modal.Section>
            <BlockStack gap="400">
              <Banner tone="info">
                <p>
                  Select the AI models you want to track. Ensure you have added
                  the necessary API keys in your environment configuration.
                </p>
              </Banner>

              <TextField
                label="Brand Name"
                value={configBrandName}
                onChange={setConfigBrandName}
                autoComplete="off"
                helpText="The brand name to track in sentiment analysis (e.g. 'Nike', 'Apple')"
              />

              <BlockStack gap="200">
                <Text variant="headingSm" as="h3">
                  Hybrid (Search + AI)
                </Text>
                {hybridModels.map((model) => (
                  <div
                    key={model.id}
                    className="flex items-center gap-3 py-1"
                  >
                    <Checkbox
                      label={
                        <div className="flex items-center gap-2">
                          <img
                            src={model.logo}
                            alt={model.label}
                            className="w-5 h-5 object-contain rounded"
                          />
                          <Text as="span" variant="bodyMd">
                            {model.label}
                          </Text>
                        </div>
                      }
                      checked={selectedModels.includes(model.id)}
                      onChange={() => toggleModel(model.id)}
                      disabled={model.disabled}
                    />
                  </div>
                ))}
              </BlockStack>
            </BlockStack>
          </Modal.Section>
        </Modal>
      </div>
    </div>
  )
}

export default App

