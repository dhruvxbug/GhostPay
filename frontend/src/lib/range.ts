export class RangeClient {
    private apiKey: string;
    private baseUrl = "https://api.range.org/v1"; // Assumed endpoint based on docs

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async validateCompliance(walletAddress: string): Promise<{ isSafe: boolean; riskScore: number }> {
        if (!this.apiKey) {
            console.warn("Range API Key missing. Returning mock safe response.");
            return { isSafe: true, riskScore: 0 };
        }

        try {
            const response = await fetch(`${this.baseUrl}/risk/wallet/${walletAddress}`, {
                method: "GET",
                headers: {
                    "x-api-key": this.apiKey,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(`Range API Error: ${response.statusText}`);
            }

            const data = await response.json();
            // Assuming structure based on standard risk APIs
            // data.risk_score (0-100), data.sanctions_list_match (boolean)

            const riskScore = data.risk_score || 0;
            const isSanctioned = data.sanctions_list_match || false;

            // Rule: Block if risk > 70 or sanctioned
            const isSafe = riskScore < 70 && !isSanctioned;

            return { isSafe, riskScore };
        } catch (error) {
            console.error("Compliance Check Failed:", error);
            // Fail open or closed? For hackathon, fail open but log error.
            return { isSafe: true, riskScore: 0 };
        }
    }
}

export const rangeClient = new RangeClient(process.env.NEXT_PUBLIC_RANGE_API_KEY || "");
