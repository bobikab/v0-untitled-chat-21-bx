"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Label } from "@/components/ui/label"
import { Pie, PieChart, Cell } from "recharts"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const chartConfig = {
  female: {
    label: "Жени",
    color: "hsl(var(--foreground))", // Black for female
  },
  male: {
    label: "Мъже",
    color: "hsl(var(--muted-foreground))", // Gray for male
  },
}

interface WorkforceData {
  name: string
  value: number
  color: string
}

const workforceData = {
  overall: [
    { name: "female", value: 35, color: "hsl(var(--foreground))" },
    { name: "male", value: 64, color: "hsl(var(--muted-foreground))" },
  ],
  leadership: [
    { name: "female", value: 30, color: "hsl(var(--foreground))" },
    { name: "male", value: 70, color: "hsl(var(--muted-foreground))" },
  ],
  r_d: [
    { name: "female", value: 25, color: "hsl(var(--foreground))" },
    { name: "male", value: 75, color: "hsl(var(--muted-foreground))" },
  ],
  non_r_d: [
    { name: "female", value: 40, color: "hsl(var(--foreground))" },
    { name: "male", value: 60, color: "hsl(var(--muted-foreground))" },
  ],
  retail: [
    { name: "female", value: 50, color: "hsl(var(--foreground))" },
    { name: "male", value: 50, color: "hsl(var(--muted-foreground))" },
  ],
}

export function WorkforceChart() {
  const [activeTab, setActiveTab] = React.useState<keyof typeof workforceData>("overall")
  const chartData = workforceData[activeTab]

  return (
    <Card className="w-full max-w-4xl mx-auto bg-white dark:bg-[#1c1c1e] border-none shadow-lg rounded-2xl">
      <CardContent className="flex flex-col items-center p-6 md:p-8">
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as keyof typeof workforceData)}
          className="w-full mb-8"
        >
          <TabsList className="grid w-full grid-cols-5 h-auto bg-gray-100 dark:bg-gray-800 rounded-full p-1">
            <TabsTrigger
              value="overall"
              className="rounded-full data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Общо
            </TabsTrigger>
            <TabsTrigger
              value="leadership"
              className="rounded-full data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Ръководство
            </TabsTrigger>
            <TabsTrigger
              value="r_d"
              className="rounded-full data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              НИРД
            </TabsTrigger>
            <TabsTrigger
              value="non_r_d"
              className="rounded-full data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Не-НИРД
            </TabsTrigger>
            <TabsTrigger
              value="retail"
              className="rounded-full data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Търговия на дребно
            </TabsTrigger>
          </TabsList>
          {Object.keys(workforceData).map((key) => (
            <TabsContent key={key} value={key} className="mt-8">
              <div className="text-center text-2xl font-semibold mb-6 text-black dark:text-white">Пол</div>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <PieChart>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={80}
                    outerRadius={120}
                    strokeWidth={0}
                    className="[&_.recharts-pie-sector]:outline-none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="flex justify-center gap-8 mt-8">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-black dark:bg-white" />
                  <Label className="text-black dark:text-white">Жени {chartData[0].value}%</Label>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gray-400 dark:bg-gray-600" />
                  <Label className="text-black dark:text-white">Мъже {chartData[1].value}%</Label>
                </div>
              </div>
              <div className="text-center text-gray-600 dark:text-gray-400 mt-4">Глобално</div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
