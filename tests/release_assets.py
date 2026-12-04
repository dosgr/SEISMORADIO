#!/usr/bin/env python3
"""Check crawler-readable paths and social-image headers after packaging."""
from html.parser import HTMLParser
import json
import re
from pathlib import Path
import struct
import sys
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

ROOT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent.parent


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags={}
        self.links=[]
        self.schema=None
        self.in_schema=False
    def handle_starttag(self,tag,attributes):
        values=dict(attributes)
        if tag=="meta":
            key=values.get("property", values.get("name"))
            if key:
                self.tags[key]=values.get("content")
        if tag=="html":
            self.tags["language"]=values["lang"]
        if tag in ("link","script","a","img"):
            attr=values.get("href",values.get("src"))
            if attr:
                self.links.append((values,attr))
        if tag=="script" and values.get("type")=="application/ld+json":
            self.in_schema=True
    def handle_endtag(self,tag):
        if tag=="script":self.in_schema=False
    def handle_data(self,value):
        if self.in_schema:self.schema=json.loads(value)


def test(path,language,suffix):
    page=Page()
    html=path.read_text()
    page.feed(html)
    brand="Σεισμοράδιο" if language=="el" else "SEISMORADIO"
    subtitle="Ο ήχος του πλανήτη μας." if language=="el" else "The Sound of Our Planet."
    url="https://dos.gr/seismoradio/"+suffix
    assert page.tags["language"]==language
    assert page.tags["og:url"]==url
    assert page.tags["og:site_name"]==brand
    assert page.tags["og:title"].startswith(brand+" — ")
    assert all(phrase in html for phrase in (f'data-copy="brand">{brand}',subtitle,
        "Infinite Music. One Planet.","Developed in Greece 🇬🇷 — Powered by the Earth 🌍",
        'href="https://github.com/dosgr/SEISMORADIO"'))
    creator="Λυκούργος Κεκεμπάνος" if language=="el" else "Lykourgos Kekempanos"
    assert all(phrase in html for phrase in (creator,"2026–27","(ↄ)",
        'href="https://lyk.gr/"','href="https://en.wikipedia.org/wiki/Copyleft"',
        'id="support-creativity"','id="professional"','id="donate-button"'))
    assert not re.search(r"earth[\s-]*fm|seismo[\s-]+radio",html,re.IGNORECASE)
    assert page.tags["og:image"]==f"https://dos.gr/seismoradio/assets/og-{language}.png"
    assert page.tags["og:image:width"]=="1200" and page.tags["og:image:height"]=="630"
    assert page.schema["@graph"][1]["url"]==url
    assert page.schema["@graph"][1]["inLanguage"]==language
    assert all(item["name"]==brand for item in page.schema["@graph"])
    assert sum(attributes.get("rel")=="canonical" and href==url for attributes,href in page.links)==1
    assert {attributes["hreflang"] for attributes,_ in page.links if attributes.get("rel")=="alternate"}=={"el","en","x-default"}
    for _,link in page.links:
        parsed=urlparse(link)
        if not parsed.scheme and parsed.path:
            assert (path.parent/parsed.path).exists(), link
    image=(ROOT/f"assets/og-{language}.png").read_bytes()
    assert image[:8]==b"\x89PNG\r\n\x1a\n" and struct.unpack(">2I",image[16:24])==(1200,630)


if __name__=="__main__":
    test(ROOT/"index.html","el","")
    test(ROOT/"en/index.html","en","en/")
    assert len(ET.parse(ROOT/"sitemap.xml").getroot())==2
    assert (ROOT/"assets/og-el.png").read_bytes()!=(ROOT/"assets/og-en.png").read_bytes()
    print("Both localized pages, local links, sitemap and 1200 × 630 social images verified.")
