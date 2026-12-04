#!/usr/bin/env python3
"""Make index.html and en/index.html with independent, crawler-readable metadata."""
from html import escape
import json
from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
words=json.loads((root/"src/words.json").read_text())
origin="https://dos.gr/seismoradio/"
for i,lang in enumerate(("el","en")):
    english=i==1
    base="../" if english else "./"
    url=origin+("en/" if english else "")
    image=f"{origin}assets/og-{lang}.png"
    locale="en_GB" if english else "el_GR"
    alt="el_GR" if english else "en_GB"
    description=words['description'][i]
    title=words["title"][i]
    brand=words["brand"][i]
    head=f'''<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)}</title>
<meta name="description" content="{escape(description,quote=True)}">
<meta name="author" content="dOs.Gr">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#070e1b">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="el" href="{origin}">
<link rel="alternate" hreflang="en" href="{origin}en/">
<link rel="alternate" hreflang="x-default" href="{origin}">
<link rel="icon" href="{base}assets/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="{base}assets/favicon.svg">
<link rel="apple-touch-icon" href="{base}assets/apple-touch-icon.png">
<link rel="license" href="{base}LICENSE">
<link rel="stylesheet" href="{base}src/style.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{brand}">
<meta property="og:title" content="{escape(title,quote=True)}">
<meta property="og:description" content="{escape(description,quote=True)}">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="{locale}">
<meta property="og:locale:alternate" content="{alt}">
<meta property="og:image" content="{image}">
<meta property="og:image:secure_url" content="{image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{escape(words['imageAlt'][i],quote=True)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{escape(title,quote=True)}">
<meta name="twitter:description" content="{escape(description,quote=True)}">
<meta name="twitter:image" content="{image}">
<meta name="twitter:image:alt" content="{escape(words['imageAlt'][i],quote=True)}">'''
    graph={"@context":"https://schema.org","@graph":[
        {"@type":"WebSite","@id":origin+"#site","name":brand,"alternateName":words["brand"][1-i],"url":origin,"inLanguage":["el","en"]},
        {"@type":"WebApplication","@id":url+"#application","name":brand,"alternateName":words["brand"][1-i],"url":url,"inLanguage":lang,
         "description":description,"applicationCategory":"MultimediaApplication","operatingSystem":"Web",
         "softwareVersion":"2.0.2","isAccessibleForFree":True,"image":image,"isPartOf":{"@id":origin+"#site"},
         "provider":{"@type":"Organization","name":"dOs.Gr","url":"https://dos.gr/"}}]}
    head+=f'\n<script type="application/ld+json">{json.dumps(graph,ensure_ascii=False)}</script>'
    template=(root/"tools/page.html").read_text()
    template=template.replace("@HEAD@",head).replace("@BASE@",base).replace("@LANG@",lang).replace("@README@","README.md" if english else "README.el.md")
    pattern=re.compile(r'\{\{([A-Za-z0-9]+)\}\}')
    output=pattern.sub(lambda m:escape(words[m.group(1)][i],quote=True),template)
    (root/("en/index.html" if english else "index.html")).write_text(output)
