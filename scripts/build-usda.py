import csv
import json
from pathlib import Path

base = Path("/tmp/ciqual/FoodData_Central_sr_legacy_food_csv_2018-04")
lines = """
karotte|Karotte, roh|Gemüse|Carrots, raw
spinat|Spinat, roh|Gemüse|Spinach, raw
brokkoli|Brokkoli, roh|Gemüse|Broccoli, raw
tomate|Tomate, roh|Gemüse|Tomatoes, red, ripe, raw, year round average
kartoffel|Kartoffel, roh|Gemüse|Potatoes, flesh and skin, raw
zwiebel|Zwiebel, roh|Gemüse|Onions, raw
knoblauch|Knoblauch, roh|Gemüse|Garlic, raw
gurke|Gurke, mit Schale, roh|Gemüse|Cucumber, with peel, raw
romanasalat|Romanasalat, roh|Gemüse|Lettuce, cos or romaine, raw
weisskohl|Weißkohl, roh|Gemüse|Cabbage, raw
blumenkohl|Blumenkohl, roh|Gemüse|Cauliflower, raw
zucchini|Zucchini, roh|Gemüse|Squash, summer, zucchini, includes skin, raw
aubergine|Aubergine, roh|Gemüse|Eggplant, raw
paprika-rot|Paprika, rot, roh|Gemüse|Peppers, sweet, red, raw
kuerbis|Kürbis, roh|Gemüse|Pumpkin, raw
rote-bete|Rote Bete, roh|Gemüse|Beets, raw
lauch|Lauch, roh|Gemüse|Leeks, (bulb and lower leaf-portion), raw
sellerie|Sellerie, roh|Gemüse|Celery, raw
kohlrabi|Kohlrabi, roh|Gemüse|Kohlrabi, raw
rettich|Radieschen, roh|Gemüse|Radishes, raw
gruene-bohne|Grüne Bohne, roh|Gemüse|Beans, snap, green, raw
erbse|Erbse, grün, roh|Gemüse|Peas, green, raw
mais|Zuckermais, roh|Gemüse|Corn, sweet, yellow, raw
spargel|Spargel, roh|Gemüse|Asparagus, raw
champignon|Champignon, roh|Gemüse|Mushrooms, white, raw
gruener-kohl|Grünkohl, roh|Gemüse|Kale, raw
rosenkohl|Rosenkohl, roh|Gemüse|Brussels sprouts, raw
suesskartoffel|Süßkartoffel, roh|Gemüse|Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)
ruebe|Speiserübe, roh|Gemüse|Turnips, raw
rotkohl|Rotkohl, roh|Gemüse|Cabbage, red, raw
paprika-gruen|Paprika, grün, roh|Gemüse|Peppers, sweet, green, raw
mangold|Mangold, roh|Gemüse|Chard, swiss, raw
endivie|Endivie, roh|Gemüse|Endive, raw
artischocke|Artischocke, roh|Gemüse|Artichokes, (globe or french), raw
apfel|Apfel, mit Schale, roh|Obst|Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)
apfel-ohne-schale|Apfel, ohne Schale, roh|Obst|Apples, raw, without skin
banane|Banane, roh|Obst|Bananas, raw
orange|Orange, roh|Obst|Oranges, raw, all commercial varieties
zitrone|Zitrone, ohne Schale, roh|Obst|Lemons, raw, without peel
birne|Birne, roh|Obst|Pears, raw
erdbeere|Erdbeere, roh|Obst|Strawberries, raw
heidelbeere|Heidelbeere, roh|Obst|Blueberries, raw
himbeere|Himbeere, roh|Obst|Raspberries, raw
traube|Traube, roh|Obst|Grapes, red or green (European type, such as Thompson seedless), raw
kirsche|Süßkirsche, roh|Obst|Cherries, sweet, raw
pfirsich|Pfirsich, roh|Obst|Peaches, yellow, raw
pflaume|Pflaume, roh|Obst|Plums, raw
aprikose|Aprikose, roh|Obst|Apricots, raw
kiwi|Kiwi, roh|Obst|Kiwifruit, green, raw
wassermelone|Wassermelone, roh|Obst|Watermelon, raw
zuckermelone|Zuckermelone, roh|Obst|Melons, cantaloupe, raw
ananas|Ananas, roh|Obst|Pineapple, raw, all varieties
mango|Mango, roh|Obst|Mangos, raw
feige|Feige, roh|Obst|Figs, raw
granatapfel|Granatapfel, roh|Obst|Pomegranates, raw
avocado|Avocado, roh|Obst|Avocados, raw, all commercial varieties
hafer|Hafer|Getreide|Oats (Includes foods for USDA's Food Distribution Program)
weizenvollkornmehl|Weizenvollkornmehl|Getreide|Wheat flour, whole-grain (Includes foods for USDA's Food Distribution Program)
roggen|Roggenkorn|Getreide|Rye grain
reis-weiss-roh|Reis, weiß, lang, roh, unangereichert|Getreide|Rice, white, long-grain, regular, raw, unenriched
reis-natur|Naturreis, lang, roh|Getreide|Rice, brown, long-grain, raw (Includes foods for USDA's Food Distribution Program)
gerste|Gerste, entspelzt|Getreide|Barley, hulled
buchweizen|Buchweizen|Getreide|Buckwheat
pasta|Teigware, trocken, unangereichert|Getreide|Pasta, dry, unenriched
vollkornbrot-weizen|Weizenvollkornbrot, handelsüblich|Getreide|Bread, whole-wheat, commercially prepared
quinoa|Quinoa, roh|Getreide|Quinoa, uncooked
hirse|Hirse, roh|Getreide|Millet, raw
roggenbrot|Roggenbrot|Getreide|Bread, rye
walnuss|Walnuss|Nüsse und Samen|Nuts, walnuts, english
mandel|Mandel|Nüsse und Samen|Nuts, almonds
haselnuss|Haselnuss|Nüsse und Samen|Nuts, hazelnuts or filberts
sonnenblumenkern|Sonnenblumenkern, getrocknet|Nüsse und Samen|Seeds, sunflower seed kernels, dried
kuerbiskern|Kürbiskern, getrocknet|Nüsse und Samen|Seeds, pumpkin and squash seed kernels, dried
leinsamen|Leinsamen|Nüsse und Samen|Seeds, flaxseed
erdnuss|Erdnuss, roh|Nüsse und Samen|Peanuts, all types, raw
linse-roh|Linse, roh|Hülsenfrüchte|Lentils, raw
kichererbse|Kichererbse, roh|Hülsenfrüchte|Chickpeas (garbanzo beans, bengal gram), mature seeds, raw
kidneybohne|Kidneybohne, roh|Hülsenfrüchte|Beans, kidney, all types, mature seeds, raw
weisse-bohne|Weiße Bohne, roh|Hülsenfrüchte|Beans, white, mature seeds, raw
tofu|Tofu, roh, mit Calciumsulfat|Hülsenfrüchte|Tofu, raw, regular, prepared with calcium sulfate
milch-voll-325|Vollmilch, 3,25 % Fett, mit Vitamin D|Milch|Milk, whole, 3.25% milkfat, with added vitamin D
joghurt|Joghurt, natur, Vollmilch|Milch|Yogurt, plain, whole milk
cheddar|Cheddar|Milch|Cheese, cheddar (Includes foods for USDA's Food Distribution Program)
butter|Butter, ungesalzen|Milch|Butter, without salt
huettenkaese|Hüttenkäse, 2 % Fett|Milch|Cheese, cottage, lowfat, 2% milkfat
ei|Hühnerei, ganz, roh|Eier|Egg, whole, raw, fresh
rinderhack|Rinderhack, 90 % mager, roh|Rind|Beef, ground, 90% lean meat / 10% fat, raw
schweinefilet|Schweinelende, mager, roh|Schwein|Pork, fresh, loin, tenderloin, separable lean only, raw
haehnchenbrust|Hähnchenbrust, mit Haut, roh|Geflügel|Chicken, broilers or fryers, breast, meat and skin, raw
pute|Pute, nur Fleisch, roh|Geflügel|Turkey, whole, meat only, raw
lammhack|Lammhack, roh|Lamm|Lamb, ground, raw
lachs-atlantik-wild|Lachs, Atlantik, wild, roh|Fisch|Fish, salmon, Atlantic, wild, raw
thunfisch|Thunfisch, Roter Thun, roh|Fisch|Fish, tuna, fresh, bluefin, raw
hering|Hering, Atlantik, roh|Fisch|Fish, herring, Atlantic, raw
forelle|Regenbogenforelle, wild, roh|Fisch|Fish, trout, rainbow, wild, raw
kabeljau|Kabeljau, Atlantik, roh|Fisch|Fish, cod, Atlantic, raw
sardine|Sardine, Atlantik, in Öl, abgetropft|Fisch|Fish, sardine, Atlantic, canned in oil, drained solids with bone
garnele|Garnele, roh|Fisch|Crustaceans, shrimp, mixed species, raw (may contain additives to retain moisture)
rinderleber|Rinderleber, roh|Rind|Beef, variety meats and by-products, liver, raw
olivenoel|Olivenöl|Öle|Oil, olive, salad or cooking
rapssoel|Rapsöl|Öle|Oil, canola
sonnenblumenoel|Sonnenblumenöl|Öle|Oil, sunflower, linoleic, (approx. 65%)
honig|Honig|Sonstiges|Honey
leitungswasser|Leitungswasser|Getränke|Beverages, water, tap, drinking
petersilie|Petersilie, frisch|Kräuter|Parsley, fresh
basilikum|Basilikum, frisch|Kräuter|Basil, fresh
karotte-gekocht|Karotte, gekocht, ohne Salz|Gemüse|Carrots, cooked, boiled, drained, without salt
kartoffel-gekocht|Kartoffel, in der Schale gekocht, ohne Salz|Gemüse|Potatoes, boiled, cooked in skin, flesh, without salt
spinat-gekocht|Spinat, gekocht, ohne Salz|Gemüse|Spinach, cooked, boiled, drained, without salt
linse-gekocht|Linse, gekocht, ohne Salz|Hülsenfrüchte|Lentils, mature seeds, cooked, boiled, without salt
ei-hartgekocht|Hühnerei, hartgekocht|Eier|Egg, whole, cooked, hard-boiled
brokkoli-gekocht|Brokkoli, gekocht, ohne Salz|Gemüse|Broccoli, cooked, boiled, drained, without salt
""".strip().splitlines()

by_number = {
    "203": "protein",
    "204": "fett",
    "205": "kohlenhydrate",
    "255": "wasser",
    "291": "ballaststoffe",
    "269": "zucker",
    "209": "staerke",
    "301": "calcium",
    "303": "eisen",
    "304": "magnesium",
    "305": "phosphor",
    "306": "kalium",
    "307": "natrium",
    "309": "zink",
    "312": "kupfer",
    "315": "mangan",
    "317": "selen",
    "313": "fluorid",
    "401": "vitamin-c",
    "404": "vitamin-b1",
    "405": "vitamin-b2",
    "406": "vitamin-b3",
    "410": "vitamin-b5",
    "415": "vitamin-b6",
    "418": "vitamin-b12",
    "417": "folat",
    "320": "vitamin-a",
    "323": "vitamin-e",
    "328": "vitamin-d",
    "430": "vitamin-k",
    "601": "cholesterin",
    "606": "gesaettigte-fettsaeuren",
    "645": "einfach-ungesaettigt",
    "605": "transfettsaeuren",
    "501": "tryptophan",
    "502": "threonin",
    "503": "isoleucin",
    "504": "leucin",
    "505": "lysin",
    "506": "methionin",
    "508": "phenylalanin",
    "510": "valin",
    "512": "histidin",
}
units = {"G": "g", "MG": "mg", "UG": "µg"}


def read(name):
    with (base / name).open(newline="") as handle:
        return list(csv.DictReader(handle))


food_rows = {row["description"]: row for row in read("food.csv")}
nutrients = {row["id"]: row for row in read("nutrient.csv")}
derivations = {row["id"]: row["code"] for row in read("food_nutrient_derivation.csv")}
wanted = []
missed = []
for line in lines:
    slug, name, group, description = line.split("|")
    row = food_rows.get(description)
    if row is None:
        missed.append(description)
    else:
        wanted.append((slug, name, group, description, row["fdc_id"]))

ids = {item[4] for item in wanted}
compositions_by_food = {item[4]: [] for item in wanted}
for row in read("food_nutrient.csv"):
    if row["fdc_id"] not in ids or row["amount"] == "":
        continue
    nutrient = nutrients[row["nutrient_id"]]
    slug = by_number.get(nutrient["nutrient_nbr"])
    unit = units.get(nutrient["unit_name"])
    if not slug or not unit:
        continue
    compositions_by_food[row["fdc_id"]].append(
        {
            "nutrientSlug": slug,
            "amountPer100g": float(row["amount"]),
            "unit": unit,
            "measurement": derivations.get(row["derivation_id"]),
        }
    )

portions_by_food = {item[4]: [] for item in wanted}
for row in read("food_portion.csv"):
    if row["fdc_id"] not in ids or row["gram_weight"] == "":
        continue
    bucket = portions_by_food[row["fdc_id"]]
    if len(bucket) >= 4:
        continue
    label = " ".join(part for part in [row["amount"], row["portion_description"] or row["modifier"]] if part)
    bucket.append({"label": label, "grams": float(row["gram_weight"])})

source_id = "usda-fdc-sr-legacy"


def preparation_of(description):
    text = description.lower()
    if "boiled" in text or "cooked" in text:
        return "cooked"
    if "raw" in text or "uncooked" in text or "fresh" in text:
        return "raw"
    return "as-sold"


catalog_foods = []
compositions = []
portions = []
for slug, name, group, description, fdc_id in wanted:
    preparation = preparation_of(description)
    slugs = []
    for item in compositions_by_food[fdc_id]:
        compositions.append(
            {
                "foodSlug": slug,
                "nutrientSlug": item["nutrientSlug"],
                "amountPer100g": item["amountPer100g"],
                "unit": item["unit"],
                "preparation": preparation,
                "ediblePercent": None,
                "sourceId": source_id,
                "measurement": item["measurement"],
            }
        )
        slugs.append(item["nutrientSlug"])
    catalog_foods.append(
        {
            "slug": slug,
            "name": name,
            "group": group,
            "summary": f"Nährwerte je 100 g. USDA-Bezeichnung: {description}. FDC {fdc_id}.",
            "europeNote": "Die USDA-Tabelle nennt keine europäische Etablierung.",
            "austriaNote": "Produktion in Österreich ist in dieser Quelle nicht angegeben.",
            "austriaEmphasis": False,
            "nutrientSlugs": sorted(set(slugs)),
            "preparation": preparation,
        }
    )
    for portion in portions_by_food[fdc_id]:
        portions.append({**portion, "foodSlug": slug, "sourceId": source_id})

output = {
    "source": {
        "id": source_id,
        "title": "FoodData Central, SR Legacy, April 2018",
        "publisher": "U.S. Department of Agriculture, Agricultural Research Service",
        "url": "https://fdc.nal.usda.gov/",
        "license": "Public domain (U.S. government work)",
        "attribution": "U.S. Department of Agriculture, Agricultural Research Service. FoodData Central, SR Legacy, April 2018. fdc.nal.usda.gov.",
        "accessedOn": "2026-12-06",
    },
    "foods": catalog_foods,
    "compositions": compositions,
    "portions": portions,
    "missed": missed,
}
Path("/workspace/src/data/usda-foods.json").write_text(json.dumps(output, ensure_ascii=False))
carrot = next(item for item in compositions if item["foodSlug"] == "karotte" and item["nutrientSlug"] == "vitamin-c")
print(len(catalog_foods), len(compositions), len(portions), missed, carrot["amountPer100g"])
