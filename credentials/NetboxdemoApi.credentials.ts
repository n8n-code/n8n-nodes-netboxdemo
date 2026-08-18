import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class NetboxdemoApi implements ICredentialType {
        name = 'N8nDevNetboxdemoApi';

        displayName = 'Netboxdemo API';

        icon: Icon = { light: 'file:../nodes/Netboxdemo/netboxdemo.svg', dark: 'file:../nodes/Netboxdemo/netboxdemo.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://netboxdemo.com/api',
                        required: true,
                        placeholder: 'https://netboxdemo.com/api',
                        description: 'The base URL of your Netboxdemo API server',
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
