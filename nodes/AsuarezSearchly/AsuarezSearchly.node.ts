import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { similarityDescription } from './resources/similarity';
import { songDescription } from './resources/song';

export class AsuarezSearchly implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Asuarez Searchly',
                name: 'N8nDevAsuarezSearchly',
                icon: { light: 'file:./asuarez-searchly.svg', dark: 'file:./asuarez-searchly.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Introduction',
                defaults: { name: 'Asuarez Searchly' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAsuarezSearchlyApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Similarity",
					"value": "Similarity",
					"description": ""
				},
				{
					"name": "Song",
					"value": "Song",
					"description": ""
				}
			],
			"default": ""
		},
		...similarityDescription,
		...songDescription
                ],
        };
}
