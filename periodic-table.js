const rawElements = `
H|Hidrogen|1.008
He|Heliu|4.0026
Li|Litiu|6.94
Be|Beriliu|9.0122
B|Bor|10.81
C|Carbon|12.011
N|Azot|14.007
O|Oxigen|15.999
F|Fluor|18.998
Ne|Neon|20.180
Na|Sodiu|22.990
Mg|Magneziu|24.305
Al|Aluminiu|26.982
Si|Siliciu|28.085
P|Fosfor|30.974
S|Sulf|32.06
Cl|Clor|35.45
Ar|Argon|39.948
K|Potasiu|39.098
Ca|Calciu|40.078
Sc|Scandiu|44.956
Ti|Titan|47.867
V|Vanadiu|50.942
Cr|Crom|51.996
Mn|Mangan|54.938
Fe|Fier|55.845
Co|Cobalt|58.933
Ni|Nichel|58.693
Cu|Cupru|63.546
Zn|Zinc|65.38
Ga|Galiu|69.723
Ge|Germaniu|72.630
As|Arsen|74.922
Se|Seleniu|78.971
Br|Brom|79.904
Kr|Kripton|83.798
Rb|Rubidiu|85.468
Sr|Stronțiu|87.62
Y|Ytriu|88.906
Zr|Zirconiu|91.224
Nb|Niobiu|92.906
Mo|Molibden|95.95
Tc|Tehnețiu|[98]
Ru|Ruteniu|101.07
Rh|Rodiu|102.91
Pd|Paladiu|106.42
Ag|Argint|107.87
Cd|Cadmiu|112.41
In|Indiu|114.82
Sn|Staniu|118.71
Sb|Antimoniu|121.76
Te|Telur|127.60
I|Iod|126.90
Xe|Xenon|131.29
Cs|Cesiu|132.91
Ba|Bariu|137.33
La|Lantan|138.91
Ce|Ceriu|140.12
Pr|Praseodim|140.91
Nd|Neodim|144.24
Pm|Prometiu|[145]
Sm|Samariu|150.36
Eu|Europiu|151.96
Gd|Gadoliniu|157.25
Tb|Terbiu|158.93
Dy|Disprosiu|162.50
Ho|Holmiu|164.93
Er|Erbiu|167.26
Tm|Tuliu|168.93
Yb|Yterbiu|173.05
Lu|Lutețiu|174.97
Hf|Hafniu|178.49
Ta|Tantal|180.95
W|Wolfram|183.84
Re|Renium|186.21
Os|Osmiu|190.23
Ir|Iridiu|192.22
Pt|Platină|195.08
Au|Aur|196.97
Hg|Mercur|200.59
Tl|Taliu|204.38
Pb|Plumb|207.2
Bi|Bismut|208.98
Po|Poloniu|[209]
At|Astatin|[210]
Rn|Radon|[222]
Fr|Franciu|[223]
Ra|Radiu|[226]
Ac|Actiniu|[227]
Th|Toriu|232.04
Pa|Protactiniu|231.04
U|Uraniu|238.03
Np|Neptuniu|[237]
Pu|Plutoniu|[244]
Am|Americiu|[243]
Cm|Curiu|[247]
Bk|Berkeliu|[247]
Cf|Californiu|[251]
Es|Einsteiniu|[252]
Fm|Fermiu|[257]
Md|Mendeleviu|[258]
No|Nobeliu|[259]
Lr|Lawrenciu|[266]
Rf|Rutherfordiu|[267]
Db|Dubniu|[268]
Sg|Seaborgiu|[269]
Bh|Bohriu|[270]
Hs|Hassiu|[277]
Mt|Meitneriu|[278]
Ds|Darmstadtiu|[281]
Rg|Roentgeniu|[282]
Cn|Coperniciu|[285]
Nh|Nihoniu|[286]
Fl|Fleroviu|[289]
Mc|Moscoviu|[290]
Lv|Livermoriu|[293]
Ts|Tennessin|[294]
Og|Oganeson|[294]
`.trim().split("\n").map((line, index) => {
    const [symbol, name, mass] = line.split("|");
    return { number: index + 1, symbol, name, mass };
});

const categories = [
    { id: "alkali", name: "Metale alcaline", color: "#fb7185", elements: [3, 11, 19, 37, 55, 87] },
    { id: "alkaline-earth", name: "Metale alcalino-pământoase", color: "#fb923c", elements: [4, 12, 20, 38, 56, 88] },
    { id: "transition", name: "Metale de tranziție", color: "#fbbf24", elements: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 72, 73, 74, 75, 76, 77, 78, 79, 80, 104, 105, 106, 107, 108, 109, 110, 111, 112] },
    { id: "post-transition", name: "Alte metale", color: "#a3e635", elements: [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116] },
    { id: "metalloid", name: "Metaloizi", color: "#34d399", elements: [5, 14, 32, 33, 51, 52] },
    { id: "nonmetal", name: "Alte nemetale", color: "#2dd4bf", elements: [1, 6, 7, 8, 15, 16, 34] },
    { id: "halogen", name: "Halogeni", color: "#38bdf8", elements: [9, 17, 35, 53, 85, 117] },
    { id: "noble-gas", name: "Gaze nobile", color: "#818cf8", elements: [2, 10, 18, 36, 54, 86, 118] },
    { id: "lanthanoid", name: "Lantanide", color: "#c084fc", elements: Array.from({ length: 15 }, (_, index) => index + 57) },
    { id: "actinoid", name: "Actinide", color: "#e879f9", elements: Array.from({ length: 15 }, (_, index) => index + 89) }
];

const categoryByNumber = new Map();
categories.forEach(category => category.elements.forEach(number => categoryByNumber.set(number, category)));

const table = document.querySelector("#periodic-table");
const search = document.querySelector("#search");
const categoryFilter = document.querySelector("#category");
const details = document.querySelector("#details");
const elementButtons = [];

categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    categoryFilter.append(option);

    const legendItem = document.createElement("span");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `<span class="swatch" style="--element-color:${category.color}"></span>${category.name}`;
    document.querySelector("#legend").append(legendItem);
});

table.insertAdjacentHTML("beforeend", `
    <span class="series-label" style="grid-row:9">Lantanide</span>
    <span class="series-label" style="grid-row:10">Actinide</span>
`);

rawElements.forEach(element => {
    const category = categoryByNumber.get(element.number);
    const period = element.number <= 2 ? 1
        : element.number <= 10 ? 2
            : element.number <= 18 ? 3
                : element.number <= 36 ? 4
                    : element.number <= 54 ? 5
                        : element.number <= 86 ? 6 : 7;
    const isFBlock = (element.number >= 57 && element.number <= 71) || (element.number >= 89 && element.number <= 103);
    const row = isFBlock ? (element.number <= 71 ? 9 : 10) : period;
    let group;
    if (period === 1) group = element.number === 1 ? 1 : 18;
    else if (period === 2 || period === 3) group = element.number <= (period === 2 ? 4 : 12) ? element.number - (period === 2 ? 2 : 10) : element.number + 8;
    else if (period === 4) group = element.number - 18;
    else if (period === 5) group = element.number - 36;
    else if (period === 6) group = element.number >= 72 ? element.number - 68 : element.number - 54;
    else group = element.number >= 104 ? element.number - 100 : element.number - 86;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "element";
    button.style.setProperty("--element-color", category.color);
    button.style.gridRow = String(row);
    button.style.gridColumn = String(isFBlock ? element.number - (element.number <= 71 ? 53 : 85) : group);
    button.dataset.number = String(element.number);
    button.dataset.category = category.id;
    button.dataset.search = `${element.name} ${element.symbol} ${element.number}`.toLocaleLowerCase("ro");
    button.setAttribute("aria-label", `${element.name}, ${element.symbol}, număr atomic ${element.number}`);
    button.innerHTML = `<span class="number">${element.number}</span><span class="symbol">${element.symbol}</span><span class="name">${element.name}</span><span class="mass">${element.mass}</span>`;
    button.addEventListener("click", () => {
        document.querySelector(".element.selected")?.classList.remove("selected");
        button.classList.add("selected");
        details.innerHTML = `<h2 class="details-title">${element.name} <span style="color:${category.color}">(${element.symbol})</span></h2><p class="details-copy">Număr atomic: ${element.number} · Masă atomică: ${element.mass} · ${category.name}</p>`;
    });
    table.append(button);
    elementButtons.push(button);
});

function filterElements() {
    const query = search.value.trim().toLocaleLowerCase("ro");
    const selectedCategory = categoryFilter.value;
    elementButtons.forEach(button => {
        const matches = button.dataset.search.includes(query)
            && (selectedCategory === "all" || button.dataset.category === selectedCategory);
        button.classList.toggle("dimmed", !matches);
    });
}

search.addEventListener("input", filterElements);
categoryFilter.addEventListener("change", filterElements);
