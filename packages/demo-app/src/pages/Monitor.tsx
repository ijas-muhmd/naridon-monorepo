import { useState } from 'react'
import { toast } from 'sonner'
import { Badge } from 'ui-components/src/components/ui/badge'
import { Card } from 'ui-components/src/components/ui/card'
import { Combobox } from 'ui-components/src/components/ui/combobox'
import { FilterPopover } from 'ui-components/src/components/ui/filter-popover'
import { Button } from 'ui-components/src/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'ui-components/src/components/ui/tabs'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from 'ui-components/src/components/ui/table'
import { ViewConfigButton } from 'ui-components/src/components/ui/view-config-button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from 'ui-components/src/components/ui/collapsible'
import { CompetitorGrid } from 'ui-components/src/components/ui/competitor-grid'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from 'ui-components/src/components/ui/tooltip'
import { Home, Search, User, Link2, MessageCircle, TrendingUp, Globe, Users, Hash, Calendar, ChevronDown, ChevronUp, MoreHorizontal, FileText, Info } from 'lucide-react'

const tabs = [
  { id: 'dashboard', content: 'Dashboard', icon: Home },
  { id: 'tracking', content: 'Prompts', icon: Search },
  { id: 'competitors', content: 'Competitor', icon: User },
  { id: 'citations', content: 'Citations', icon: Link2 },
  { id: 'mentions', content: 'Social', icon: MessageCircle },
  { id: 'sentiment', content: 'Sentiment', icon: TrendingUp },
  { id: 'platforms', content: 'Platforms', icon: Globe },
  { id: 'personas', content: 'Personas', icon: Users },
]

// Sample data for prompts
const samplePrompts = [
  {
    id: "1",
    text: "Best Snowboards",
    visibility: 50,
    avgVisibility: 43,
    sentiment: 50,
    avgSentiment: 72,
    rank: 5,
    avgRank: 9,
    mentions: ["source1", "source2", "source3"],
    volume: "Medium",
    topic: "best snowboard",
    sources: 10,
    status: "ACTIVE"
  },
  {
    id: "2",
    text: "Snowboard for Beginners",
    visibility: 35,
    avgVisibility: 28,
    sentiment: 65,
    avgSentiment: 58,
    rank: 8,
    avgRank: 12,
    mentions: ["source1", "source2"],
    volume: "Low",
    topic: "snowboarding-equipment",
    sources: 5,
    status: "ACTIVE"
  },
  {
    id: "3",
    text: "Best Winter Jackets",
    visibility: 72,
    avgVisibility: 65,
    sentiment: 80,
    avgSentiment: 75,
    rank: 2,
    avgRank: 4,
    mentions: ["source1", "source2", "source3", "source4"],
    volume: "High",
    topic: "winter-gear",
    sources: 15,
    status: "ACTIVE"
  },
]

// Sample data for competitors
const sampleCompetitors = [
  {
    id: "1",
    name: "Rome",
    domain: "rome.com",
    visibility: 100,
    sentiment: 0,
    position: 1,
    type: "COMPETITOR"
  },
  {
    id: "2",
    name: "Burton",
    domain: "burton.com",
    visibility: 67,
    sentiment: 0,
    position: 2,
    type: "COMPETITOR"
  },
  {
    id: "3",
    name: "Salomon",
    domain: "salomon.com",
    visibility: 67,
    sentiment: 0,
    position: 3,
    type: "COMPETITOR"
  },
  {
    id: "4",
    name: "Capita",
    domain: "capita.com",
    visibility: 67,
    sentiment: 0,
    position: 4,
    type: "COMPETITOR"
  },
  {
    id: "5",
    name: "YES",
    domain: "yes.com",
    visibility: 67,
    sentiment: 0,
    position: 10,
    type: "COMPETITOR"
  },
  {
    id: "6",
    name: "Jones",
    domain: "jones.com",
    visibility: 67,
    sentiment: 0,
    position: 11,
    type: "COMPETITOR"
  },
]

export function Monitor() {
  const [selectedTab, setSelectedTab] = useState("dashboard")
  const [selectedProduct, setSelectedProduct] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"list" | "grouped">("list")
  const [competitorViewMode, setCompetitorViewMode] = useState<"list" | "grid">("list")

  // Example: Show toast when a competitor is selected
  const handleCompetitorSelect = (competitor: any) => {
    console.log('Selected competitor:', competitor)
    try {
      toast.success('Suggestion accepted')
    } catch (error) {
      console.error('Toast error:', error)
    }
  }
  
  // Group prompts by topic
  const groupedPrompts = samplePrompts.reduce((acc, prompt) => {
    const topic = prompt.topic || "General"
    if (!acc[topic]) {
      acc[topic] = []
    }
    acc[topic].push(prompt)
    return acc
  }, {} as Record<string, typeof samplePrompts>)
  
  // State for open/closed groups
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(
    Object.keys(groupedPrompts).reduce((acc, topic) => {
      acc[topic] = true // All groups open by default
      return acc
    }, {} as Record<string, boolean>)
  )
  
  const toggleGroup = (topic: string) => {
    setOpenGroups(prev => ({
      ...prev,
      [topic]: !prev[topic]
    }))
  }
  
  // Filter states
  const [topicPopoverActive, setTopicPopoverActive] = useState(false)
  const [timeRangePopoverActive, setTimeRangePopoverActive] = useState(false)
  const [regionPopoverActive, setRegionPopoverActive] = useState(false)
  const [platformPopoverActive, setPlatformPopoverActive] = useState(false)
  
  // Search states
  const [topicSearch, setTopicSearch] = useState('')
  const [timeRangeSearch, setTimeRangeSearch] = useState('')
  const [regionSearch, setRegionSearch] = useState('')
  const [platformSearch, setPlatformSearch] = useState('')
  
  // Selected values
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [selectedTimeRange, setSelectedTimeRange] = useState<string>("7")
  const [selectedRegions, setSelectedRegions] = useState<string[]>([])
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])

  
  // Filter options - defined before handlers
  const topicOptions = [
    { value: "gift-cards", label: "Gift Cards" },
    { value: "snowboard-alternatives", label: "Snowboard Alternatives" },
    { value: "snowboard-repair", label: "Snowboard Repair" },
    { value: "snowboarding-equipment", label: "Snowboarding Equipment" },
    { value: "store-favorites", label: "Store Favorites" },
    { value: "best-snowboard", label: "best snowboard" },
  ]
  
  const timeRangeOptions = [
    { value: "7", label: "Last 7 Days" },
    { value: "30", label: "Last 30 Days" },
    { value: "90", label: "Last 90 Days" },
    { value: "all", label: "All Time" },
  ]
  
  const regionOptions = [
    { value: "US", label: "United States" },
    { value: "UK", label: "United Kingdom" },
    { value: "CA", label: "Canada" },
    { value: "AU", label: "Australia" },
    { value: "DE", label: "Germany" },
    { value: "FR", label: "France" },
  ]
  
  const platformOptions = [
    { value: "perplexity-sonar", label: "Perplexity", category: "Hybrid" },
    { value: "chatgpt-search", label: "ChatGPT Search", category: "Hybrid" },
    { value: "google-search-gemini", label: "Google AI Overview", category: "Hybrid" },
  ]
  
  // Filter handlers
  const toggleTopic = (value: string) => {
    setSelectedTopics(prev => 
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    )
  }
  
  const toggleRegion = (value: string) => {
    setSelectedRegions(prev => 
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    )
  }
  
  const togglePlatform = (value: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    )
  }
  
  const handleTimeRangeChange = (value: string) => {
    setSelectedTimeRange(value)
  }
  
  const handleSelectAllTopics = () => {
    const allTopicValues = topicOptions.map(t => t.value)
    if (selectedTopics.length === allTopicValues.length) {
      setSelectedTopics([])
    } else {
      setSelectedTopics(allTopicValues)
    }
  }
  
  const handleSelectAllRegions = () => {
    const allRegionValues = regionOptions.map(r => r.value)
    if (selectedRegions.length === allRegionValues.length) {
      setSelectedRegions([])
    } else {
      setSelectedRegions(allRegionValues)
    }
  }
  
  const handleSelectAllPlatforms = () => {
    const allPlatformValues = platformOptions.map(p => p.value)
    if (selectedPlatforms.length === allPlatformValues.length) {
      setSelectedPlatforms([])
    } else {
      setSelectedPlatforms(allPlatformValues)
    }
  }
  
  // Labels
  const topicLabel = selectedTopics.length === 0 || selectedTopics.length === topicOptions.length
    ? "All Topics"
    : `${selectedTopics.length} Topics`
  
  const regionLabel = selectedRegions.length === 0 || selectedRegions.length === regionOptions.length
    ? "All Regions"
    : `${selectedRegions.length} Regions`
  
  const platformLabel = selectedPlatforms.length === 0 || selectedPlatforms.length === platformOptions.length
    ? "All Platforms"
    : `${selectedPlatforms.length} Platforms`
  
  const selectedTimeRangeLabel = timeRangeOptions.find(o => o.value === selectedTimeRange)?.label || "Last 7 Days"
  
  const allTopicsSelected = selectedTopics.length === 0 || selectedTopics.length === topicOptions.length
  const allRegionsSelected = selectedRegions.length === 0 || selectedRegions.length === regionOptions.length
  const allPlatformsSelected = selectedPlatforms.length === 0 || selectedPlatforms.length === platformOptions.length

  // Sample product data matching Polaris structure
  const productOptions = [
    { 
      value: "all", 
      label: "All Products", 
      image: null, 
      description: "Show metrics for all products" 
    },
    { 
      value: "product-1", 
      label: "Premium Snowboard", 
      image: "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=100",
      score: 85 
    },
    { 
      value: "product-2", 
      label: "Winter Jacket", 
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100",
      score: 72 
    },
    { 
      value: "product-3", 
      label: "Ski Boots", 
      image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=100",
      score: 68 
    },
  ]

  return (
    <div className="Polaris-Page mx-auto py-0 px-0 min-[490px]:px-6 max-w-4xl">
      <div className="flex flex-col gap-8 w-full">
        {/* Header */}
        <div className="pt-4 px-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold text-gray-900">Monitor</h1>
            <p className="text-base text-gray-600">Market Intelligence Hub</p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="px-4">
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_4px_#32cd32]" />
              <span className="text-xs font-semibold text-gray-600">ACTIVE</span>
              <span className="text-xs text-gray-600">Next scheduled scan: 2:00 AM EST</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 mb-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList>
              {tabs.map((tab) => {
                const IconComponent = tab.icon
                return (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex-shrink-0">
                    <IconComponent className="w-4 h-4" />
                    {tab.id !== 'dashboard' && <span>{tab.content}</span>}
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {/* Dashboard Content */}
            <TabsContent value="dashboard" className="mt-0">
          <div className="px-4">
            {/* Data Filters Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-3 mb-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-[250px]">
                  <Combobox
                    options={productOptions}
                    value={selectedProduct}
                    onValueChange={setSelectedProduct}
                    placeholder="All Products"
                    prefix={<Search className="w-4 h-4 text-gray-500" />}
                    emptyMessage="No products found."
                  />
                </div>
                
                {/* Filter Buttons */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <FilterPopover
                    active={topicPopoverActive}
                    onToggle={() => setTopicPopoverActive(!topicPopoverActive)}
                    activator={
                      <Button
                        variant="secondary"
                        onClick={() => setTopicPopoverActive(!topicPopoverActive)}
                        className="gap-2"
                      >
                        <Hash className="w-4 h-4" />
                        {topicLabel}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    }
                    title="Topics"
                    searchValue={topicSearch}
                    onSearchChange={setTopicSearch}
                    options={topicOptions}
                    selectedValues={selectedTopics}
                    onToggleValue={toggleTopic}
                    onSelectAll={handleSelectAllTopics}
                    allSelected={allTopicsSelected}
                    showOnlyButton={true}
                    onOnlyClick={(value) => setSelectedTopics([value])}
                  />
                  
                  <FilterPopover
                    active={timeRangePopoverActive}
                    onToggle={() => setTimeRangePopoverActive(!timeRangePopoverActive)}
                    activator={
                      <Button
                        variant="secondary"
                        onClick={() => setTimeRangePopoverActive(!timeRangePopoverActive)}
                        className="gap-2"
                      >
                        <Calendar className="w-4 h-4" />
                        {selectedTimeRangeLabel}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    }
                    title="Time Range"
                    searchValue={timeRangeSearch}
                    onSearchChange={setTimeRangeSearch}
                    options={timeRangeOptions}
                    selectedValues={[selectedTimeRange]}
                    onToggleValue={handleTimeRangeChange}
                    onSelectAll={() => {}}
                    allSelected={false}
                    hideSelectAll={true}
                    singleSelect={true}
                    hideSearch={true}
                  />
                  
                  <FilterPopover
                    active={regionPopoverActive}
                    onToggle={() => setRegionPopoverActive(!regionPopoverActive)}
                    activator={
                      <Button
                        variant="secondary"
                        onClick={() => setRegionPopoverActive(!regionPopoverActive)}
                        className="gap-2"
                      >
                        <Globe className="w-4 h-4" />
                        {regionLabel}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    }
                    title="Regions"
                    searchValue={regionSearch}
                    onSearchChange={setRegionSearch}
                    options={regionOptions}
                    selectedValues={selectedRegions}
                    onToggleValue={toggleRegion}
                    onSelectAll={handleSelectAllRegions}
                    allSelected={allRegionsSelected}
                    showOnlyButton={true}
                    onOnlyClick={(value) => setSelectedRegions([value])}
                  />
                  
                  <FilterPopover
                    active={platformPopoverActive}
                    onToggle={() => setPlatformPopoverActive(!platformPopoverActive)}
                    activator={
                      <Button
                        variant="secondary"
                        onClick={() => setPlatformPopoverActive(!platformPopoverActive)}
                        className="gap-2"
                      >
                        <Link2 className="w-4 h-4" />
                        {platformLabel}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    }
                    title="Platforms"
                    searchValue={platformSearch}
                    onSearchChange={setPlatformSearch}
                    options={platformOptions}
                    selectedValues={selectedPlatforms}
                    onToggleValue={togglePlatform}
                    onSelectAll={handleSelectAllPlatforms}
                    allSelected={allPlatformsSelected}
                    showOnlyButton={true}
                    onOnlyClick={(value) => setSelectedPlatforms([value])}
                    grouped={true}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Visibility Score Card */}
              <div className="col-span-12 sm:col-span-6 lg:col-span-4">
                <Card className="p-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-center gap-1">
                      <h3 className="text-sm font-semibold text-gray-600">Visibility Score</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-gray-500 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>The percentage of times your brand appears in the top 5 AI search results for your tracked prompts.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-center">
                        <p className="text-sm text-gray-400">No data</p>
                        <p className="text-xs text-gray-500">Market Avg: 45%</p>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-600">
                      Share of Voice in AI answers.
                    </p>
                  </div>
                </Card>
              </div>

              {/* Brand Defense Card - with Badge */}
              <div className="col-span-12 sm:col-span-6 lg:col-span-4">
                <Card className="p-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-600">Brand Defense</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-gray-900">0%</span>
                      <Badge variant="outline" className="bg-yellow-100 border-yellow-300 text-yellow-800">
                        At Risk
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div className="bg-blue-500 h-1 rounded-full" style={{ width: '0%' }} />
                    </div>
                    <p className="text-xs text-center text-gray-600">
                      Dominance on your own brand keywords.
                    </p>
                  </div>
                </Card>
              </div>

              {/* Avg. Sentiment Card */}
              <div className="col-span-12 sm:col-span-6 lg:col-span-4">
                <Card className="p-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-center gap-1">
                      <h3 className="text-sm font-semibold text-gray-600">Avg. Sentiment</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-gray-500 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>The average sentiment score (0-100) of all AI mentions of your brand. Higher is better.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-center">
                        <p className="text-sm text-gray-400">No data</p>
                        <p className="text-xs text-gray-500">Market Avg: 60%</p>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-600">
                      Overall quality of AI mentions.
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Badge Examples Section */}
            <div className="mt-8">
              <Card className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Badge Examples</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="outline" className="bg-yellow-100 border-yellow-300 text-yellow-800">
                    At Risk
                  </Badge>
                  <Badge variant="outline" className="bg-green-100 border-green-300 text-green-800">
                    Active
                  </Badge>
                  <Badge variant="outline" className="bg-red-100 border-red-300 text-red-800">
                    Critical
                  </Badge>
                </div>
              </Card>
            </div>
          </div>
            </TabsContent>

            {/* Prompts Tab */}
            <TabsContent value="tracking" className="mt-0">
              <div className="px-4">
                <div className="mb-4">
                  <ViewConfigButton
                    label={viewMode === 'list' ? "Table view" : "Grouped view"}
                    options={[
                      { value: 'list', label: 'List', icon: FileText },
                      { value: 'grouped', label: 'Grouped', icon: Globe },
                    ]}
                    selectedValue={viewMode}
                    onSelect={(value) => setViewMode(value as "list" | "grouped")}
                  />
                </div>

                {viewMode === 'list' ? (
                  <Card className="p-0 border border-[#e1e3e5]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Prompt</TableHead>
                          <TableHead>Visibility</TableHead>
                          <TableHead>Sentiment</TableHead>
                          <TableHead>Rank</TableHead>
                          <TableHead>Mentions</TableHead>
                          <TableHead>Volume</TableHead>
                          <TableHead>Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {samplePrompts.map((prompt) => (
                          <TableRow key={prompt.id}>
                            <TableCell>
                              <div className="flex flex-col gap-1">
                                <span className="font-semibold text-gray-900">{prompt.text}</span>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    {prompt.topic}
                                  </Badge>
                                  <span className="text-xs text-gray-600">{prompt.sources} sources</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-semibold">{prompt.visibility}% ({prompt.avgVisibility}%)</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Badge 
                                  variant="outline" 
                                  className={prompt.sentiment >= 70 ? "bg-green-100 border-green-300 text-green-800" : prompt.sentiment >= 40 ? "bg-yellow-100 border-yellow-300 text-yellow-800" : "bg-red-100 border-red-300 text-red-800"}
                                >
                                  {prompt.sentiment}%
                                </Badge>
                                <span className="text-xs text-gray-600">({prompt.avgSentiment}%)</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="bg-green-100 border-green-300 text-green-800">
                                  #{prompt.rank}
                                </Badge>
                                <span className="text-xs text-gray-600">(#{prompt.avgRank})</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                {prompt.mentions.slice(0, 3).map((_, idx) => (
                                  <div key={idx} className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
                                    <Globe className="w-3 h-3 text-gray-600" />
                                  </div>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((level) => (
                                  <div
                                    key={level}
                                    className={`w-2 h-4 rounded ${
                                      level <= (prompt.volume === "High" ? 5 : prompt.volume === "Medium" ? 3 : 2)
                                        ? "bg-yellow-400"
                                        : "bg-gray-200"
                                    }`}
                                  />
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                ) : (
                  <div className="flex flex-col gap-4">
                    {Object.entries(groupedPrompts).map(([topic, prompts]) => (
                      <Card key={topic} className="p-0 border border-[#e1e3e5]">
                        <Collapsible
                          open={openGroups[topic]}
                          onOpenChange={() => toggleGroup(topic)}
                        >
                          <CollapsibleTrigger asChild>
                            <div
                              className="px-4 py-3 cursor-pointer flex items-center justify-between bg-[#f9fafb] border-b border-[#e1e3e5]"
                              onClick={() => toggleGroup(topic)}
                            >
                              <div className="flex items-center gap-2">
                                {openGroups[topic] ? (
                                  <ChevronUp className="w-4 h-4 text-gray-500" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-gray-500" />
                                )}
                                <h3 className="text-sm font-semibold text-gray-900">{topic}</h3>
                                <Badge variant="outline" className="text-xs">
                                  {prompts.length}
                                </Badge>
                              </div>
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Prompt</TableHead>
                                  <TableHead>Visibility</TableHead>
                                  <TableHead>Sentiment</TableHead>
                                  <TableHead>Rank</TableHead>
                                  <TableHead>Mentions</TableHead>
                                  <TableHead>Volume</TableHead>
                                  <TableHead>Action</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {prompts.map((prompt) => (
                                  <TableRow key={prompt.id}>
                                    <TableCell>
                                      <div className="flex flex-col gap-1">
                                        <span className="font-semibold text-gray-900">{prompt.text}</span>
                                        <div className="flex items-center gap-2">
                                          <Badge variant="outline" className="text-xs">
                                            {prompt.topic}
                                          </Badge>
                                          <span className="text-xs text-gray-600">{prompt.sources} sources</span>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <span className="font-semibold">{prompt.visibility}% ({prompt.avgVisibility}%)</span>
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex items-center gap-2">
                                        <Badge 
                                          variant="outline" 
                                          className={prompt.sentiment >= 70 ? "bg-green-100 border-green-300 text-green-800" : prompt.sentiment >= 40 ? "bg-yellow-100 border-yellow-300 text-yellow-800" : "bg-red-100 border-red-300 text-red-800"}
                                        >
                                          {prompt.sentiment}%
                                        </Badge>
                                        <span className="text-xs text-gray-600">({prompt.avgSentiment}%)</span>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="bg-green-100 border-green-300 text-green-800">
                                          #{prompt.rank}
                                        </Badge>
                                        <span className="text-xs text-gray-600">(#{prompt.avgRank})</span>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex items-center gap-1">
                                        {prompt.mentions.slice(0, 3).map((_, idx) => (
                                          <div key={idx} className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
                                            <Globe className="w-3 h-3 text-gray-600" />
                                          </div>
                                        ))}
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((level) => (
                                          <div
                                            key={level}
                                            className={`w-2 h-4 rounded ${
                                              level <= (prompt.volume === "High" ? 5 : prompt.volume === "Medium" ? 3 : 2)
                                                ? "bg-yellow-400"
                                                : "bg-gray-200"
                                            }`}
                                          />
                                        ))}
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="w-4 h-4" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </CollapsibleContent>
                        </Collapsible>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Competitors Tab */}
            <TabsContent value="competitors" className="mt-0">
              <div className="px-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">Competitor Watchlist</h3>
                  <ViewConfigButton
                    label="Table Config"
                    options={[
                      { value: 'grid', label: 'Grid', icon: Globe },
                      { value: 'list', label: 'List', icon: FileText },
                    ]}
                    selectedValue={competitorViewMode}
                    onSelect={(value) => setCompetitorViewMode(value as "list" | "grid")}
                  />
                </div>

                {competitorViewMode === 'list' ? (
                  <Card className="p-0 border border-[#e1e3e5]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Brand</TableHead>
                          <TableHead>Visibility</TableHead>
                          <TableHead>Sentiment</TableHead>
                          <TableHead>Position</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sampleCompetitors.map((competitor) => (
                          <TableRow 
                            key={competitor.id}
                            onClick={() => handleCompetitorSelect(competitor)}
                          >
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <img
                                  src={`https://www.google.com/s2/favicons?domain=${competitor.domain}&sz=32`}
                                  alt={competitor.name}
                                  className="w-7 h-7 rounded"
                                />
                                <div className="flex flex-col">
                                  <span className="font-semibold text-gray-900">{competitor.name}</span>
                                  <span className="text-xs text-gray-600">{competitor.domain}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-semibold">{competitor.visibility}%</span>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant="outline" 
                                className={competitor.sentiment >= 50 ? "bg-green-100 border-green-300 text-green-800" : "bg-red-100 border-red-300 text-red-800"}
                              >
                                {competitor.sentiment}%
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {competitor.position === 1 && (
                                <Badge variant="outline" className="bg-yellow-100 border-yellow-300 text-yellow-800">
                                  🏆 #{competitor.position}
                                </Badge>
                              )}
                              {competitor.position === 2 && (
                                <Badge variant="outline" className="bg-gray-100 border-gray-300 text-gray-800">
                                  🥈 #{competitor.position}
                                </Badge>
                              )}
                              {competitor.position === 3 && (
                                <Badge variant="outline" className="bg-orange-100 border-orange-300 text-orange-800">
                                  🥉 #{competitor.position}
                                </Badge>
                              )}
                              {competitor.position > 3 && competitor.position <= 10 && (
                                <Badge variant="outline" className="bg-green-100 border-green-300 text-green-800">
                                  #{competitor.position}
                                </Badge>
                              )}
                              {competitor.position > 10 && (
                                <span className="text-gray-600">#{competitor.position}</span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                ) : (
                  <CompetitorGrid
                    competitors={sampleCompetitors}
                    onSelectCompetitor={handleCompetitorSelect}
                  />
                )}
              </div>
            </TabsContent>

            {/* Other Tabs Placeholder */}
            {tabs.filter(tab => tab.id !== 'dashboard' && tab.id !== 'tracking' && tab.id !== 'competitors').map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0">
                <div className="px-4">
                  <Card className="p-8">
                    <div className="text-center">
                      <p className="text-gray-600">{tab.content} tab content coming soon...</p>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  )
}
