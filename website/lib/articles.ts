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

// Ordered newest first. .github/workflows/article-pr.yml inserts entries here and relies on this formatting
export const ARTICLES: Article[] = [
  {
    title: 'W3C Web of Things (WoT) support in Azure IoT Operations',
    url: 'https://techcommunity.microsoft.com/blog/iotblog/w3c-web-of-things-wot-support-in-azure-iot-operations/4511215',
    type: 'Blog Post',
    publisher: 'Microsoft',
    date: '2026-04',
  },
  {
    title: 'Siemens enters collaboration with Microsoft to enhance IoT interoperability for buildings',
    url: 'https://press.siemens.com/global/en/pressrelease/siemens-enters-collaboration-microsoft-enhance-iot-interoperability-buildings',
    type: 'Press Release',
    publisher: 'Siemens',
    date: '2025-07',
  },
  {
    title: 'Standardization of digital twin languages (page 56, WoT-related)',
    url: 'https://iebmedia.com/ebooks/july-august-2024-industrial-ethernet-book/',
    type: 'Article',
    publisher: 'Industrial Ethernet Book Media',
    date: '2024-07',
  },
  {
    title: 'Siemens and Microsoft to converge Digital Twin Definition Language with W3C Thing Description Standard',
    url: 'https://press.siemens.com/global/en/pressrelease/siemens-and-microsoft-converge-digital-twin-definition-language-w3c-thing-description',
    type: 'Press Release',
    publisher: 'Siemens',
    date: '2024-04',
  },
  {
    title: 'Open W3C standard for IoT: Web of Things 1.1 specifications published',
    url: 'https://blogs.oracle.com/cloud-infrastructure/post/open-w3c-standard-for-iot-web-of-things',
    type: 'Blog Post',
    publisher: 'Oracle',
    date: '2024-03',
  },
  {
    title: 'Asset Interfaces Description Announcement',
    url: 'https://www.linkedin.com/posts/industrial-digital-twin-association_idta-02017-1-0-asset-interfaces-description-activity-7163204891027447808-zpL2/?utm_source=share&utm_medium=member_desktop',
    type: 'Social Media Post',
    publisher: 'IDTA',
    date: '2024-02',
  },
  {
    title: 'Enhanced Web of Things connects diverse IoT ecosystems',
    url: 'https://www.w3.org/press-releases/2023/enhanced-web-of-things-connects-diverse-iot-ecosystems/',
    type: 'Press Release',
    publisher: 'W3C',
    date: '2023-12',
  },
  {
    title: 'How the W3C Web of Things brings JSON Schema to the Internet of Things',
    url: 'https://json-schema.org/blog/posts/w3c-wot-case-study',
    type: 'Blog Post',
    publisher: 'JSON Schema',
    date: '2022-11',
  },
  {
    title: "(DE) WoT's up IoT - Schnelle IoT-Anwendungsentwicklung mit W3C Web of Things",
    url: 'https://www.heise.de/hintergrund/WoT-s-up-IoT-Schnelle-IoT-Anwendungsentwicklung-mit-W3C-Web-of-Things-6164567.html',
    type: 'News',
    publisher: 'Heise Medien',
    date: '2021-08',
  },
  {
    title: '(DE) IoT: Smartes Edge Device sucht Kontakte',
    url: 'https://new.siemens.com/de/de/unternehmen/stories/forschung-technologien/folder-topics/web-of-things.html',
    type: 'News',
    publisher: 'Siemens AG',
    date: '2020-06',
  },
  {
    title: 'Solution for Interoperability - W3C Web of Things (WoT)',
    url: 'https://www.w3.org/2020/04/pressrelease-wot-rec.html.en',
    type: 'Press Release',
    publisher: 'W3C',
    date: '2020-04',
  },
  {
    title: 'W3C and OPCF to integrate OPC-UA into the Web of Things',
    url: 'https://opcfoundation.org/news/press-releases/opc-foundation-and-w3c-agree-to-cooperate-together-to-ensure-interoperability-for-iot/',
    type: 'Press Release',
    publisher: 'OPC Foundation',
    date: '2016-04',
  },
];
