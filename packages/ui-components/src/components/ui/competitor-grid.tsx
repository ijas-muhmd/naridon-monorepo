"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface Competitor {
  id: string
  name: string
  domain: string
  visibility: number
  sentiment: number
  position: number | null
  type?: string
}

interface CompetitorGridProps {
  competitors: Competitor[]
  onSelectCompetitor?: (competitor: Competitor) => void
}

// Helper function to get rank badge
const getRankBadge = (position: number | null | undefined) => {
  if (!position) return null
  if (position === 1) {
    return (
      <Badge variant="outline" className="bg-yellow-100 border-yellow-300 text-yellow-800">
        🏆 #{position}
      </Badge>
    )
  }
  if (position === 2) {
    return (
      <Badge variant="outline" className="bg-gray-100 border-gray-300 text-gray-800">
        🥈 #{position}
      </Badge>
    )
  }
  if (position === 3) {
    return (
      <Badge variant="outline" className="bg-orange-100 border-orange-300 text-orange-800">
        🥉 #{position}
      </Badge>
    )
  }
  if (position <= 10) {
    return (
      <Badge variant="outline" className="bg-green-100 border-green-300 text-green-800">
        #{position}
      </Badge>
    )
  }
  return <span className="text-gray-600">#{position}</span>
}

export function CompetitorGrid({
  competitors,
  onSelectCompetitor,
}: CompetitorGridProps) {
  const handleSelectCompetitor = (competitor: Competitor) => {
    if (onSelectCompetitor) {
      onSelectCompetitor(competitor)
    }
  }

  return (
    <div className="grid grid-cols-12 gap-4">
      {competitors.map((competitor) => (
        <div
          key={competitor.id}
          className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4 xl:col-span-4"
        >
          <Card className="p-0 border border-[#e1e3e5] shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex flex-col h-full" onClick={() => handleSelectCompetitor(competitor)}>
              {/* Top Section with Brand Color */}
              <div
                className="px-4 pt-7 pb-4 flex justify-end items-start relative"
                style={{
                  backgroundColor: '#f0f0f0', // Light background, can be customized with brand color
                  borderTopLeftRadius: '8px',
                  borderTopRightRadius: '8px',
                }}
              >
                {/* Logo positioned to overlap */}
                <div className="absolute left-4 -bottom-4 w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-md z-10">
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${competitor.domain}&sz=32`}
                    alt={competitor.name}
                    className="w-7 h-7 rounded"
                  />
                </div>
                {getRankBadge(competitor.position)}
              </div>

              {/* Content Section */}
              <div className="px-4 pt-8 pb-4 flex flex-col gap-4 flex-1">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-semibold text-gray-900">{competitor.name}</h3>
                      {competitor.type === "YOU" && (
                        <Badge variant="outline" className="text-xs">You</Badge>
                      )}
                    </div>
                    <span className="text-xs text-gray-600">{competitor.domain}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Visibility</span>
                    <span className="text-sm font-semibold text-gray-900">{competitor.visibility}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Sentiment</span>
                    <Badge
                      variant="outline"
                      className={competitor.sentiment >= 50 ? "bg-green-100 border-green-300 text-green-800" : "bg-red-100 border-red-300 text-red-800"}
                    >
                      {competitor.sentiment}%
                    </Badge>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSelectCompetitor(competitor)
                  }}
                >
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  )
}

