export interface SearchConnectSectionProps {
  onSearch?: (query: string) => void;
  onFilterClick?: () => void;
  onCategoryClick?: (category: string) => void;
  className?: string;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
}


