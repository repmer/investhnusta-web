/* ============================================================
   DÁTA OBJEKTOV – tu sa pridávajú / upravujú objekty.
   Každý objekt: id, typ (hall | multi | land), foto (súbor v img/),
   názvy a popisy v 5 jazykoch [sk, en, de, pl, hu], parametre.
   Zdroj údajov: investhnusta.sk/foto_areal.php (stav 12/2026).
   youtube: ID videa z YouTube (napr. "dQw4w9WgXcQ"), ak existuje.
   ============================================================ */
window.SITE_DATA = {
  park: {
    areaM2: 63685,
    powerMVA: 13.5,
    permitDays: 30
  },

  objects: [
    {
      id: "941",
      type: "multi",
      photo: "img/foto_areal_941.jpg",
      ref: "941",
      name: ["Výrobná budova 941", "Production building 941", "Produktionsgebäude 941", "Budynek produkcyjny 941", "941-es termelőépület"],
      desc: [
        "Najväčší objekt areálu. Štvorpodlažná budova s nákladnými výťahmi s nosnosťou 5 t, vhodná na výrobu, montáž aj skladovanie.",
        "The largest building on the site. A four-storey building with 5-tonne freight lifts, suited to production, assembly and storage.",
        "Das größte Gebäude des Areals. Viergeschossig, mit Lastenaufzügen für 5 t, geeignet für Produktion, Montage und Lager.",
        "Największy budynek na terenie. Czterokondygnacyjny, z windami towarowymi o udźwigu 5 t, odpowiedni do produkcji, montażu i magazynowania.",
        "A terület legnagyobb épülete. Négyszintes, 5 tonnás teherliftekkel, gyártásra, összeszerelésre és raktározásra alkalmas."
      ],
      specs: { area: 6694, floors: 4, lifts: 2, liftLoad: 5000, heating: true }
    },
    {
      id: "943",
      type: "multi",
      photo: "img/foto_areal_943.jpg",
      ref: "943",
      name: ["Administratívna budova 943", "Office building 943", "Verwaltungsgebäude 943", "Budynek administracyjny 943", "943-as irodaépület"],
      desc: [
        "Samostatne stojaca štvorpodlažná budova pre administratívu, vývoj alebo ľahkú výrobu. Výška podlažia 3,6 m.",
        "A free-standing four-storey building for offices, R&D or light production. Floor height 3.6 m.",
        "Freistehendes viergeschossiges Gebäude für Verwaltung, Entwicklung oder leichte Fertigung. Geschosshöhe 3,6 m.",
        "Wolnostojący czterokondygnacyjny budynek na biura, dział rozwoju lub lekką produkcję. Wysokość kondygnacji 3,6 m.",
        "Különálló négyszintes épület irodának, fejlesztésnek vagy könnyűiparnak. Szintmagasság 3,6 m."
      ],
      specs: { area: 1120, floors: 4, floorHeight: 3.6, lifts: 2, liftLoad: 500, heating: true }
    },
    {
      id: "udhm",
      type: "hall",
      photo: "img/foto_areal_UDHM.jpg",
      ref: "133",
      name: ["Výrobná hala – dielne", "Production hall – workshops", "Produktionshalle – Werkstätten", "Hala produkcyjna – warsztaty", "Termelőcsarnok – műhelyek"],
      desc: [
        "Jednopodlažná hala bývalých ústredných dielní s plochou 3 367 m² a výškou 7,5 m. Vhodná na strojársku či kovovýrobu.",
        "A single-storey hall, formerly the central workshops, 3,367 m² with a height of 7.5 m. Suited to engineering or metalworking.",
        "Eingeschossige Halle der ehemaligen Zentralwerkstätten, 3.367 m², Höhe 7,5 m. Geeignet für Maschinenbau oder Metallverarbeitung.",
        "Jednokondygnacyjna hala dawnych warsztatów centralnych, 3 367 m², wysokość 7,5 m. Odpowiednia dla przemysłu maszynowego lub metalowego.",
        "Egyszintes csarnok, a korábbi központi műhelyek épülete, 3367 m², 7,5 m magas. Gépipari vagy fémipari termelésre alkalmas."
      ],
      specs: { area: 3367, floors: 1, height: 7.5 }
    },
    {
      id: "chuv",
      type: "hall",
      photo: "img/foto_areal_CHUV.jpg",
      ref: "133",
      name: ["Výrobná hala – bývalá úpravňa vody", "Production hall – former water treatment", "Produktionshalle – ehem. Wasseraufbereitung", "Hala produkcyjna – dawna stacja uzdatniania wody", "Termelőcsarnok – egykori víztisztító"],
      desc: [
        "Samostatne stojaca hala s plochou 1 219 m² a výškou takmer 9 m. Priestor pre výrobu s vysokými technológiami alebo regálovým skladom.",
        "A free-standing hall of 1,219 m² with a height of almost 9 m. Room for tall equipment or high-bay storage.",
        "Freistehende Halle mit 1.219 m² und fast 9 m Höhe. Platz für hohe Anlagen oder ein Hochregallager.",
        "Wolnostojąca hala o powierzchni 1 219 m² i wysokości prawie 9 m. Miejsce na wysokie urządzenia lub magazyn wysokiego składowania.",
        "Különálló, 1219 m²-es, közel 9 m magas csarnok. Hely magas berendezéseknek vagy magasraktárnak."
      ],
      specs: { area: 1219, floors: 1, height: 8.92 }
    },
    {
      id: "938",
      type: "hall",
      photo: "img/foto_areal_938.jpg",
      ref: "938",
      name: ["Výrobná hala 938", "Production hall 938", "Produktionshalle 938", "Hala produkcyjna 938", "938-as termelőcsarnok"],
      desc: [
        "Samostatná hala bývalej kompresorovne s výškou 9,2 m a možnosťou osadiť žeriavovú dráhu.",
        "A free-standing hall, formerly the compressor house, 9.2 m high with the option to install a crane runway.",
        "Freistehende Halle des ehemaligen Kompressorhauses, 9,2 m hoch, Kranbahn nachrüstbar.",
        "Wolnostojąca hala dawnej sprężarkowni o wysokości 9,2 m z możliwością montażu toru suwnicy.",
        "Különálló csarnok, az egykori kompresszorház, 9,2 m magas, darupálya kiépíthető."
      ],
      specs: { area: 465, floors: 1, height: 9.2, crane: true }
    },
    {
      id: "937",
      type: "hall",
      photo: "img/foto_areal_937.jpg",
      ref: "937",
      name: ["Výrobná hala 937", "Production hall 937", "Produktionshalle 937", "Hala produkcyjna 937", "937-es termelőcsarnok"],
      desc: [
        "Menší samostatná hala s výškou 7,6 m. Vhodná pre dielňu, sklad alebo servis.",
        "A smaller free-standing hall, 7.6 m high. Suited to a workshop, storage or a service operation.",
        "Kleinere freistehende Halle, 7,6 m hoch. Geeignet für Werkstatt, Lager oder Service.",
        "Mniejsza wolnostojąca hala o wysokości 7,6 m. Odpowiednia na warsztat, magazyn lub serwis.",
        "Kisebb különálló csarnok, 7,6 m magas. Műhelynek, raktárnak vagy szerviznek alkalmas."
      ],
      specs: { area: 125, floors: 1, height: 7.6 }
    },
    {
      id: "plocha",
      type: "land",
      photo: "img/foto_areal_VP.jpg",
      ref: "",
      name: ["Voľná plocha na výstavbu", "Development plot", "Freie Baufläche", "Wolna działka pod zabudowę", "Szabad beépíthető telek"],
      desc: [
        "Rovinatý pozemok v areáli s napojením na siete parku. Územný plán tu umožňuje priemyselnú a logistickú výstavbu.",
        "A level plot within the park with access to its utilities. The zoning plan allows industrial and logistics construction.",
        "Ebenes Grundstück im Park mit Zugang zu den Netzen. Der Flächennutzungsplan erlaubt Industrie- und Logistikbau.",
        "Płaska działka na terenie parku z dostępem do mediów. Plan zagospodarowania dopuszcza zabudowę przemysłową i logistyczną.",
        "Sík telek a parkban, közműcsatlakozási lehetőséggel. A rendezési terv ipari és logisztikai beépítést enged."
      ],
      specs: { land: 8491, parcels: "1144/147, 1144/149" }
    }
  ],

  /* Video: kým nie je na YouTube, prehrá sa lokálny súbor. */
  video: {
    file: "video/priemyselny_park_2020_web.mp4",
    poster: "img/video-nahlad.jpg",
    youtube: ""
  }
};
