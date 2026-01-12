export const fetchCats = async (limit = 10) => {
    try {
        const response = await fetch(`https://cataas.com/api/cats?limit=${limit}`);
        if (!response.ok) {
            throw new Error('Failed to fetch cats');
        }
        const data = await response.json();
        return data.map(cat => ({
            id: cat.id,
            url: `https://cataas.com/cat/${cat.id}`,
            tags: cat.tags || []
        }));
    } catch (error) {
        console.error('Error fetching cats:', error);
        return [];
    }
};
