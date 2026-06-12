import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AsuarezSearchlyApi implements ICredentialType {
        name = 'N8nDevAsuarezSearchlyApi';

        displayName = 'Asuarez Searchly API';

        icon: Icon = { light: 'file:../nodes/AsuarezSearchly/asuarez-searchly.svg', dark: 'file:../nodes/AsuarezSearchly/asuarez-searchly.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://searchly.asuarez.dev/api/v1',
                        required: true,
                        placeholder: 'https://searchly.asuarez.dev/api/v1',
                        description: 'The base URL of your Asuarez Searchly API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
