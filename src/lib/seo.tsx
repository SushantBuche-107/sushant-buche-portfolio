import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { completedExperienceYears } from "@/lib/career-duration";
import {
  getArticleBySlug,
  getPersonalProfile,
  getSiteConfig,
  getVisibleExperience,
  getVisibleSkills,
} from "@/lib/portfolio";
import { buildMetadata, type MetadataContext } from "@/lib/seo-copy";
import { getSiteUrl } from "@/lib/url";

function metadataContext(): MetadataContext {
  const site = getSiteConfig();
  const personal = getPersonalProfile();
  const [locality, region] = personal.location.split(",").map((part) => part.trim());
  return {
    origin: getSiteUrl(site.domain) ?? window.location.origin,
    brand: site.shortTitle,
    locale: site.locale,
    experienceYears: completedExperienceYears(getVisibleExperience().map((role) => role.startDate)),
    person: {
      name: personal.name,
      jobTitle: personal.title,
      image: personal.profileImage,
      locality,
      region,
      socials: Object.values(personal.socials),
      skills: [
        ...new Set(
          getVisibleSkills().flatMap((category) => category.items.map((item) => item.name)),
        ),
      ],
    },
  };
}

export function Seo(): null {
  const { pathname } = useLocation();
  useEffect(() => {
    const post = /^\/blog\/([^/]+)\/?$/.exec(pathname);
    const meta = buildMetadata(
      pathname,
      metadataContext(),
      post ? getArticleBySlug(post[1]) : undefined,
    );
    const head = document.head;
    head
      .querySelectorAll("[data-page-meta], title, meta[name=description]")
      .forEach((node) => node.remove());
    const fragment = document.createDocumentFragment();
    const add = (tag: string, attributes: Record<string, string>, text?: string): void => {
      const element = document.createElement(tag);
      element.setAttribute("data-page-meta", "");
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
      if (text) element.textContent = text;
      fragment.append(element);
    };
    add("title", {}, meta.title);
    add("link", { rel: "canonical", href: meta.canonical });
    meta.entries.forEach(([kind, key, content]) => add("meta", { [kind]: key, content }));
    if (meta.structured["@graph"].length)
      add("script", { type: "application/ld+json" }, JSON.stringify(meta.structured));
    head.append(fragment);
    document.documentElement.lang = meta.lang;
  }, [pathname]);
  return null;
}
