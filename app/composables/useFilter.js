export const useFilter = () => {
    const selectedCategory = useState('selectedCategory', () => 'all')

    return { selectedCategory }
}