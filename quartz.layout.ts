import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.PageTitle(), Component.SiteTagline(), Component.Darkmode()],
  afterBody: [Component.PageFootnote(), Component.Search()],
  footer: Component.SiteFooter(),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ShopNav(),
    Component.ArticleTitle(),
    Component.PageCaption(),
    Component.ConditionalRender({
      component: Component.ShopHome(),
      condition: (page) => page.fileData.slug === "index",
    }),
    Component.ItemGallery(),
    Component.ItemMeta(),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => !page.fileData.slug?.startsWith("items/"),
    }),
    Component.ItemCategory(),
    Component.TagList(),
    Component.TagFeed(),
  ],
  left: [],
  right: [],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [],
  right: [],
}
