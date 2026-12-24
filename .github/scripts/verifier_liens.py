"""Vérifie les liens du site : adresses externes autorisées, sans espace, et fichiers internes existants."""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
LISTE = RACINE / ".github" / "liens.txt"
autorises = {l.strip() for l in LISTE.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.liens, self.ids = [], set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("href") is not None:
            self.liens.append(a["href"])
        if tag in ("img", "script") and a.get("src"):
            self.liens.append(a["src"])
        if tag == "link" and a.get("rel") == "stylesheet":
            self.liens.append(a.get("href", ""))


def lire(chemin):
    page = Page()
    page.feed(chemin.read_text(encoding="utf-8"))
    return page


erreurs, vus = [], set()
for fichier in sorted(RACINE.rglob("*.html")):
    nom = fichier.relative_to(RACINE)
    for lien in lire(fichier).liens:
        if re.search(r"\s", lien):
            erreurs.append(f"{nom} : espace dans l'adresse « {lien} »")
        elif lien.startswith("https://fonts."):
            continue
        elif re.match(r"(https?:|mailto:)", lien):
            vus.add(lien)
            if lien not in autorises:
                erreurs.append(f"{nom} : adresse inconnue ou modifiée « {lien} »")
        else:
            chemin, _, ancre = lien.partition("#")
            cible = (fichier.parent / chemin).resolve() if chemin else fichier
            if not cible.is_file():
                erreurs.append(f"{nom} : fichier introuvable « {lien} »")
            elif ancre and ancre not in lire(cible).ids:
                erreurs.append(f"{nom} : section introuvable « {lien} »")

for lien in sorted(autorises - vus):
    erreurs.append(f"Lien disparu du site « {lien} » (le retirer de .github/liens.txt si c'est voulu)")

for e in erreurs:
    print(f"::error::{e}")
print("Tous les liens sont corrects." if not erreurs else f"{len(erreurs)} problème(s) de lien.")
sys.exit(bool(erreurs))
