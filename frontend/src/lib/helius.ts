
export interface DasAsset {
    id: string;
    content: {
        json_uri: string;
        files: { uri: string; mime: string }[];
        metadata: {
            name: string;
            symbol: string;
        };
        links: {
            image: string;
        };
    };
}

export class HeliusClient {
    private rpcUrl: string;

    constructor() {
        // Fallback to a standard Helius free tier endpoint if env is missing for demo
        this.rpcUrl = process.env.NEXT_PUBLIC_HELIUS_RPC_URL || "https://mainnet.helius-rpc.com/?api-key=00000000-0000-0000-0000-000000000000";
    }

    async getAssetsByOwner(ownerAddress: string): Promise<DasAsset[]> {
        try {
            const response = await fetch(this.rpcUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    jsonrpc: "2.0",
                    id: "ghostpay-das",
                    method: "getAssetsByOwner",
                    params: {
                        ownerAddress: ownerAddress,
                        page: 1,
                        limit: 5,
                        displayOptions: {
                            showNativeBalance: false,
                            showInsolvency: false,
                            showZeroBalance: false,
                        },
                    },
                }),
            });

            const { result } = await response.json();
            return result?.items || [];
        } catch (error) {
            console.error("Helius DAS Error:", error);
            return [];
        }
    }
}

export const heliusClient = new HeliusClient();
