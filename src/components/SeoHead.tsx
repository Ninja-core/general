import React, { useEffect } from 'react';
import { SHOP_CONFIG } from '../config/shopConfig';

interface SeoHeadProps {
  title: string;
  description?: string;
  jsonLd?: Record<string, unknown> | null;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, jsonLd }) => {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }

    const existingScript = document.getElementById('dynamic-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'dynamic-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById('dynamic-jsonld');
      if (cleanup) cleanup.remove();
    };
  }, [title, description, jsonLd]);

  useEffect(() => {
    if (!description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', SHOP_CONFIG.seo.defaultDescription);
    }
  }, [description]);

  return null;
};
