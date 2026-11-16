export const submitCommission = async (data) => {
    try {
        const response = await fetch("/api/commissions", {
            method: "POST",
            body: data
        });

        let result;
        try {
            result = await response.json();
        } catch {
            return {
                success: false,
                message: "The submission service returned an invalid response."
            };
        }

        if (!response.ok || !result || result.success !== true) {
            return {
                success: false,
                message: "There was an error with your submission."
            };
        }

        return result;
    } catch {
        return {
            success: false,
            message: "The submission could not be reached. Please try again."
        };
    }
};
