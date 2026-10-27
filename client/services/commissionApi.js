export const submitCommission = async (data) => {
    const response = await fetch("/api/commissions", {
        method: "POST",
        body: data
    });
    const result = await response.json();
    return result;
};