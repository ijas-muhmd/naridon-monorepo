"use client"

import * as React from "react"
import { Check, ChevronDown, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export interface ComboboxOption {
  value: string
  label: string
  image?: string | null
  score?: number
  description?: string
}

export interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  prefix?: React.ReactNode
  emptyMessage?: string
  className?: string
}

export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchValue = "",
  onSearchChange,
  prefix,
  emptyMessage = "No results found.",
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [internalSearch, setInternalSearch] = React.useState("")

  // Use controlled search value if provided, otherwise use internal state
  const currentSearch = onSearchChange ? searchValue : internalSearch
  const handleSearchChange = onSearchChange || setInternalSearch

  // Find selected option
  const selectedOption = options.find((option) => option.value === value)

  // Filter options based on search
  const filteredOptions = React.useMemo(() => {
    if (!currentSearch) return options
    const searchLower = currentSearch.toLowerCase()
    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(searchLower) ||
        option.value.toLowerCase().includes(searchLower)
    )
  }, [options, currentSearch])

  const handleSelect = (selectedValue: string) => {
    const newValue = selectedValue === value ? "" : selectedValue
    onValueChange?.(newValue)
    setOpen(false)
    handleSearchChange("")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between h-9 bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-normal",
            !selectedOption && "text-gray-500",
            className
          )}
          onClick={() => setOpen(true)}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {prefix && <span className="flex-shrink-0">{prefix}</span>}
            <span className="truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </div>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 border border-gray-200 shadow-lg" align="start">
        <Command className="bg-white rounded-lg">
          <CommandInput
            placeholder="Search..."
            value={currentSearch}
            onValueChange={handleSearchChange}
            className="h-9 border-0 border-b border-gray-200 focus:ring-0"
          />
          <CommandList className="max-h-[400px]">
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {filteredOptions.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={handleSelect}
                  className={cn(
                    "cursor-pointer px-2 py-1.5 aria-selected:bg-gray-100",
                    value === option.value && "bg-gray-50"
                  )}
                >
                  <div className="flex items-center gap-3 w-full">
                    {/* Image/Icon Container */}
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200 overflow-hidden">
                      {option.image ? (
                        <img
                          src={option.image}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = "none"
                          }}
                        />
                      ) : (
                        prefix || <Search className="w-4 h-4 text-gray-400" />
                      )}
                    </div>

                    {/* Label and Description */}
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-900 truncate">
                        {option.label}
                      </span>
                      {option.description && (
                        <span className="text-xs text-gray-500 truncate">
                          {option.description}
                        </span>
                      )}
                      {typeof option.score === "number" && (
                        <span className="text-xs text-gray-500">
                          Visibility: {option.score}%
                        </span>
                      )}
                    </div>

                    {/* Check Icon */}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4 flex-shrink-0",
                        value === option.value ? "opacity-100 text-gray-900" : "opacity-0"
                      )}
                    />
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

