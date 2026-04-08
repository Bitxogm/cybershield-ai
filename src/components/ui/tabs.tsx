"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TabsContextProps {
  value?: string
  onValueChange?: (value: string) => void
}

const TabsContext = React.createContext<TabsContextProps>({})

const Tabs = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { 
    defaultValue?: string
    value?: string
    onValueChange?: (value: string) => void 
  }
>(({ className, defaultValue, value: controlledValue, onValueChange, ...props }, ref) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue || "")
  
  const value = controlledValue !== undefined ? controlledValue : activeTab
  
  const handleValueChange = React.useCallback((newValue: string) => {
    if (controlledValue === undefined) {
      setActiveTab(newValue)
    }
    onValueChange?.(newValue)
  }, [controlledValue, onValueChange])

  return (
    <TabsContext.Provider value={{ value, onValueChange: handleValueChange }}>
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      />
    </TabsContext.Provider>
  )
})
Tabs.displayName = "Tabs"

const TabsList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-[#09090b] border border-white/5 p-1 text-white/40",
      className
    )}
    {...props}
  />
))
TabsList.displayName = "TabsList"

const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string; isActive?: boolean }
>(({ className, value: triggerValue, isActive: manualIsActive, onClick, ...props }, ref) => {
  const context = React.useContext(TabsContext)
  const isSelected = manualIsActive ?? context.value === triggerValue

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={isSelected}
      data-state={isSelected ? "active" : "inactive"}
      onClick={(e) => {
        context.onValueChange?.(triggerValue)
        onClick?.(e)
      }}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        isSelected
          ? "bg-[#00ff41]/10 text-[#00ff41] shadow-[0_0_10px_rgba(0,255,65,0.1)]"
          : "hover:bg-white/5 hover:text-white",
        className
      )}
      {...props}
    />
  )
})
TabsTrigger.displayName = "TabsTrigger"

const TabsContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string; isActive?: boolean }
>(({ className, value: contentValue, isActive: manualIsActive, ...props }, ref) => {
  const context = React.useContext(TabsContext)
  const isSelected = manualIsActive ?? context.value === contentValue

  if (!isSelected) return null

  return (
    <div
      ref={ref}
      role="tabpanel"
      data-state={isSelected ? "active" : "inactive"}
      className={cn(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      {...props}
    />
  )
})
TabsContent.displayName = "TabsContent"

export { Tabs, TabsList, TabsTrigger, TabsContent }
