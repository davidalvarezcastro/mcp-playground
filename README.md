# MCP Playground

This repository contains experiments and prototypes based on the Model Context Protocol. Includes examples of MCP setup, configuration, and execution in VSCode and Playwright.


## Dev

```
$ npx @modelcontextprotocol/inspector@0.9.0 npx tsx main.ts
```

## Vscode

Add to `mcp.json`:

```json
{
	"servers": {
		"weather": {
			"command": "npx",
			"args": [
				"-y",
				"tsx",
				"${PATH_MCP_PROJECT}main.ts"
			]
		}
	}
}
```

## TODO

Update `@modelcontextprotocol/sdk` and `@modelcontextprotocol/sdk` to latest version.