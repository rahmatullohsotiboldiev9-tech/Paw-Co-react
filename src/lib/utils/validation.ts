export type CustomerDetails = {
    memberNick?: string;
    memberPhone?: string;
    memberAddress?: string;
};

const FIELD_LABELS: Record<keyof CustomerDetails, string> = {
    memberNick: "Name",
    memberPhone: "Phone number",
    memberAddress: "Address (including postcode)",
};

export function getMissingFields(details?: CustomerDetails | null): string[] {
    return (Object.keys(FIELD_LABELS) as (keyof CustomerDetails)[])
        .filter((key) => !details?.[key]?.toString().trim())
        .map((key) => FIELD_LABELS[key]);
}