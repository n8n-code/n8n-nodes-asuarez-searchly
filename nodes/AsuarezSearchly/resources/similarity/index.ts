import type { INodeProperties } from 'n8n-workflow';

export const similarityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Similarity"
					]
				}
			},
			"options": [
				{
					"name": "Src Searchly API v1 Controllers Similarity By Content",
					"value": "Src Searchly API v1 Controllers Similarity By Content",
					"action": "API endpoint to search similarity using content",
					"description": "Endpoint for an end-user client to search similarity by content.\n\nIf you want to run the /similarity/by_content operation, you can do so via an HTTP POST command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_content\n```\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/similarity/by_content"
						}
					}
				},
				{
					"name": "Src Searchly API v1 Controllers Similarity By Song",
					"value": "Src Searchly API v1 Controllers Similarity By Song",
					"action": "API endpoint to search similarity using a song identifier",
					"description": "Endpoint for an end-user client to search similarity by song identifier.\n\nIf you want to run the /similarity/by_song operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_song\n```\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/similarity/by_song"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /similarity/by_content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Similarity"
					],
					"operation": [
						"Src Searchly API v1 Controllers Similarity By Content"
					]
				}
			}
		},
		{
			"displayName": "Content",
			"name": "content",
			"type": "string",
			"default": "",
			"description": "Content for searching similarity.",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Similarity"
					],
					"operation": [
						"Src Searchly API v1 Controllers Similarity By Content"
					]
				}
			}
		},
		{
			"displayName": "GET /similarity/by_song",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Similarity"
					],
					"operation": [
						"Src Searchly API v1 Controllers Similarity By Song"
					]
				}
			}
		},
		{
			"displayName": "Song ID",
			"name": "song_id",
			"required": true,
			"description": "Song identifier.",
			"default": 234,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "song_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Similarity"
					],
					"operation": [
						"Src Searchly API v1 Controllers Similarity By Song"
					]
				}
			}
		},
];
