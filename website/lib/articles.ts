import articles from './articles.json';

// If changed, adapt the .github/ISSUE_TEMPLATE/article.yaml dropdown options
// and the types in .github/workflows/article-pr.yml accordingly
type Type = 'Blog Post' | 'Press Release' | 'Article' | 'Social Media Post' | 'News';

interface Article {
  title: string;
  url: string;
  type: Type;
  publisher: string;
  // YYYY-MM
  date: string;
}

export const ARTICLES = articles as Article[];
