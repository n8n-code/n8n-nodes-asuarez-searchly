import type { INodeProperties } from 'n8n-workflow';

export const songDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Song"
					]
				}
			},
			"options": [
				{
					"name": "Src Searchly API v1 Controllers Song Search",
					"value": "Src Searchly API v1 Controllers Song Search",
					"action": "API endpoint to search songs from the database given a query",
					"description": "Endpoint for an end-user client to search songs from the database given a String query.\n\nIf you want to run the /song/search operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/song/search\n```\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/song/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /song/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Song"
					],
					"operation": [
						"Src Searchly API v1 Controllers Song Search"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "Query.",
			"default": "Miley Cyrus",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Song"
					],
					"operation": [
						"Src Searchly API v1 Controllers Song Search"
					]
				}
			}
		},
];
