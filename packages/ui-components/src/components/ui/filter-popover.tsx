"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export interface FilterPopoverOption {
  value: string
  label: string
  icon?: React.ReactNode
  prefix?: React.ReactNode
  showInfoIcon?: boolean
  category?: string
}

export interface FilterPopoverProps {
  active: boolean
  onToggle: () => void
  activator: React.ReactElement
  title?: string
  searchValue: string
  onSearchChange: (value: string) => void
  options: FilterPopoverOption[]
  selectedValues: string[]
  onToggleValue: (value: string) => void
  onSelectAll: () => void
  allSelected: boolean
  showOnlyButton?: boolean
  onOnlyClick?: (value: string) => void
  hideSelectAll?: boolean
  singleSelect?: boolean
  hideSearch?: boolean
  grouped?: boolean
}

export function FilterPopover({
  active,
  onToggle,
  activator,
  searchValue,
  onSearchChange,
  options,
  selectedValues,
  onToggleValue,
  onSelectAll,
  allSelected,
  showOnlyButton = false,
  onOnlyClick,
  hideSelectAll = false,
  singleSelect = false,
  hideSearch = false,
  grouped = false,
}: FilterPopoverProps) {
  const [hoveredOption, setHoveredOption] = React.useState<string | null>(null)

  // Filter options based on search
  const filteredOptions = React.useMemo(() => {
    if (!searchValue) return options
    const regex = new RegExp(searchValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")
    return options.filter((opt) => regex.test(opt.label))
  }, [options, searchValue])

  // Group options by category if grouped is true
  const groupedOptions = React.useMemo(() => {
    if (!grouped) return null
    const groups: Record<string, typeof filteredOptions> = {}
    filteredOptions.forEach((opt) => {
      const category = opt.category || "Other"
      if (!groups[category]) {
        groups[category] = []
      }
      groups[category].push(opt)
    })
    return groups
  }, [filteredOptions, grouped])

  const categoryLabels: Record<string, string> = {
    Hybrid: "Hybrid (Search + AI)",
  }

  const handleOptionClick = (value: string, e: React.MouseEvent) => {
    if (singleSelect) {
      e.preventDefault()
      e.stopPropagation()
      onToggleValue(value)
      setTimeout(() => {
        onToggle()
      }, 0)
    } else {
      onToggleValue(value)
    }
  }

  return (
    <Popover open={active} onOpenChange={onToggle}>
      <PopoverTrigger asChild>{activator}</PopoverTrigger>
      <PopoverContent
        className="w-[280px] max-w-[320px] p-0 border border-gray-200 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
        align="start"
      >
        <div className="flex flex-col max-h-[400px] overflow-y-auto">
          {/* Search Bar */}
          {!hideSearch && (
            <div className="p-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search"
                  className="pl-8 h-9 bg-white border-gray-300"
                  autoComplete="off"
                />
              </div>
            </div>
          )}

          {/* Select All */}
          {!hideSelectAll && (
            <div
              className="px-3 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-50 flex items-center"
              onClick={onSelectAll}
            >
              <Checkbox
                checked={allSelected}
                onCheckedChange={() => {}}
                className="mr-2"
              />
              <span className="text-sm text-gray-900">Select all</span>
            </div>
          )}

          {/* Options List */}
          {grouped && groupedOptions ? (
            // Render grouped options
            Object.entries(groupedOptions).map(([category, categoryOptions], categoryIndex) => {
              const isLastCategory = categoryIndex === Object.keys(groupedOptions).length - 1
              return (
                <div key={category}>
                  {/* Category Header */}
                  <div
                    className={cn(
                      "px-3 py-2 bg-gray-50 border-t border-b border-gray-200",
                      categoryIndex === 0 && "border-t-0"
                    )}
                  >
                    <span className="text-xs font-semibold text-gray-600">
                      {categoryLabels[category] || category}
                    </span>
                  </div>
                  {/* Category Options */}
                  {categoryOptions.map((option, index) => {
                    const isSelected = singleSelect
                      ? selectedValues[0] === option.value
                      : allSelected || selectedValues.includes(option.value)
                    const isLast = index === categoryOptions.length - 1 && isLastCategory
                    const isHovered = hoveredOption === option.value
                    const shouldShowOnlyButton = showOnlyButton && onOnlyClick && isHovered && !singleSelect

                    return (
                      <div
                        key={option.value}
                        className={cn(
                          "px-3 py-2 cursor-pointer flex items-center",
                          !isLast && "border-b border-transparent",
                          isSelected && singleSelect && "bg-blue-50"
                        )}
                        onClick={(e) => handleOptionClick(option.value, e)}
                        onMouseEnter={() => setHoveredOption(option.value)}
                        onMouseLeave={() => setHoveredOption(null)}
                      >
                        {!singleSelect && (
                          <div
                            onClick={(e) => {
                              e.stopPropagation()
                              onToggleValue(option.value)
                            }}
                            className="flex-shrink-0 mr-2"
                          >
                            <Checkbox checked={isSelected} onCheckedChange={() => {}} />
                          </div>
                        )}
                        {option.icon && (
                          <div className="w-4 h-4 mr-2 flex-shrink-0 flex items-center justify-center">
                            {option.icon}
                          </div>
                        )}
                        {option.prefix && (
                          <div className="flex-shrink-0 mr-2">{option.prefix}</div>
                        )}
                        <span className="flex-1 text-sm text-gray-900 min-w-0 truncate">
                          {option.label}
                        </span>
                        {shouldShowOnlyButton && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onOnlyClick?.(option.value)
                            }}
                            className="ml-auto px-2 py-0.5 text-xs font-normal text-gray-900 bg-transparent border border-gray-200 rounded hover:bg-gray-100 flex-shrink-0 whitespace-nowrap"
                          >
                            only
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )
            })
          ) : (
            // Render flat list
            filteredOptions.map((option, index) => {
              const isSelected = singleSelect
                ? selectedValues[0] === option.value
                : allSelected || selectedValues.includes(option.value)
              const isLast = index === filteredOptions.length - 1
              const isHovered = hoveredOption === option.value
              const shouldShowOnlyButton = showOnlyButton && onOnlyClick && isHovered && !singleSelect

              return (
                <div
                  key={option.value}
                  className={cn(
                    "px-3 py-2 cursor-pointer flex items-center",
                    !isLast && "border-b border-transparent",
                    isSelected && singleSelect && "bg-blue-50",
                    isHovered && !isSelected && "bg-gray-50"
                  )}
                  onClick={(e) => handleOptionClick(option.value, e)}
                  onMouseEnter={() => setHoveredOption(option.value)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {!singleSelect && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleValue(option.value)
                      }}
                      className="flex-shrink-0 mr-2"
                    >
                      <Checkbox checked={isSelected} onCheckedChange={() => {}} />
                    </div>
                  )}
                  {option.icon && (
                    <div className="w-4 h-4 mr-2 flex-shrink-0 flex items-center justify-center">
                      {option.icon}
                    </div>
                  )}
                  {option.prefix && (
                    <div className="flex-shrink-0 mr-2">{option.prefix}</div>
                  )}
                  <span className="flex-1 text-sm text-gray-900 min-w-0 truncate">
                    {option.label}
                  </span>
                  {shouldShowOnlyButton && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onOnlyClick?.(option.value)
                      }}
                      className="ml-auto px-2 py-0.5 text-xs font-normal text-gray-900 bg-transparent border border-gray-200 rounded hover:bg-gray-100 flex-shrink-0 whitespace-nowrap"
                    >
                      only
                    </button>
                  )}
                </div>
              )
            })
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

