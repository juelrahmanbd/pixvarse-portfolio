export interface GrafitPageData {
  route: string;
  title: string;
  description: string;
  ogImage: string;
  cssFiles: string[];
  moduleScripts: string[];
  inlineScripts: string[];
  mainAttrs: string;
  mainHtml: string;
  hasChrome: boolean;
  navSolid?: boolean;
}

export interface GrafitShellData {
  navbarHtml: string;
  footerHtml: string;
}
