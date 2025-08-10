import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { z } from "zod"

// 1. Create server instance
const server = new McpServer({
    name: "demo",
    version: "1.0.0"
})


// 2. Add addition tools
server.tool(
    "fetch-weather",
    "Tool to fetch the weather of a city",
    {
        city: z.string().describe("City name"),
    },
    async ({ city }) => {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`)
        const data = await response.json()
        if (data.results.length === 0) {
            return {
                content: [
                    {
                        type: "text",
                        text: `No data information for city ${city}`
                    }
                ]
            }
        }

        const { latitude, longitude } = data.results[0]
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=precipitation,temperature_2m,is_day,rain&forecast_days=1`)

        const weatherData = await weatherResponse.json()

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(weatherData, null, 2)
                }
            ]
        }
    }
)

// 3. Listen for incoming requests
const transport = new StdioServerTransport();
await server.connect(transport);