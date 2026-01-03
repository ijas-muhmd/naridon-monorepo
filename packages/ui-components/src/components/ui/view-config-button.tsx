"use client"

import * as React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface ViewOption {
  value: string
  label: string
  icon: LucideIcon
}

interface ViewConfigButtonProps {
  label: string
  icon?: LucideIcon
  options: ViewOption[]
  selectedValue: string
  onSelect: (value: string) => void
}

export function ViewConfigButton({
  label,
  icon: IconComponent,
  options,
  selectedValue,
  onSelect,
}: ViewConfigButtonProps) {
  const [open, setOpen] = React.useState(false)
  const selectedOption = options.find((opt) => opt.value === selectedValue)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="secondary"
          className="gap-2"
          onClick={() => setOpen(!open)}
        >
          {label}
          {open ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[280px] p-4 border border-gray-200 shadow-lg rounded-xl bg-white"
        align="start"
      >
        <div className="flex gap-3">
          {options.map((option) => {
            const isSelected = selectedValue === option.value
            const OptionIcon = option.icon

            return (
              <button
                key={option.value}
                onClick={() => {
                  onSelect(option.value)
                  setOpen(false)
                }}
                className={cn(
                  "flex flex-col items-center justify-center p-4 flex-1 rounded-lg cursor-pointer transition-all duration-200 gap-2",
                  isSelected
                    ? "border-2 border-gray-900 bg-white"
                    : "border border-gray-200 bg-white hover:border-gray-300"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center text-2xl",
                    isSelected ? "text-gray-900" : "text-gray-500"
                  )}
                >
                  <OptionIcon className="w-7 h-7" />
                </div>
                <span
                  className={cn(
                    "text-sm",
                    isSelected ? "font-semibold text-gray-900" : "font-normal text-gray-700"
                  )}
                >
                  {option.label}
                </span>
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

